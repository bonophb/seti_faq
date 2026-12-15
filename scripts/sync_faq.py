#!/usr/bin/env python3
"""Fetch SETI FAQ CSV from Google Sheets, validate schema, and build data/faq.json."""

from __future__ import annotations

import argparse
import csv
import io
import json
import os
import re
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

SHEET_ID = "1H8VjQ4cSiOKzghHHUsna8KWBzVYm-YB-GPgj_haSr88"
PUBLISHED_URL = (
    "https://docs.google.com/spreadsheets/d/e/"
    "2PACX-1vQYjGO3WyNoP4Pg3AJ8neCz4GYD1o9wVOjWnxvyIGpmImV3KnERKDG3Q_1_TdtQxWGwC22E8CbM6SWf"
    "/pub?output=csv"
)
GVIZ_URL = f"https://docs.google.com/spreadsheets/d/{SHEET_ID}/gviz/tq?tqx=out:csv"

CATEGORY_MAP = {
    "행동": "Actions",
    "착륙": "Land",
    "스캔": "Scan",
    "데이터 분석": "Analyze Data",
    "탐사선/궤도선/착륙선": "Probes / Orbiters / Landers",
    "기술": "Techs",
    "미션": "Missions",
    "마일스톤": "Milestones",
    "점수 타일": "Gold Scoring Tiles",
    "외계종": "Alien Species",
    "솔로 모드": "Solo Game",
    "카드": "Cards",
    "외계종 카드": "Alien Cards",
    "기관": "Organizations",
    "확장 규칙": "Expansion Rules",
    "프로모": "Promo",
}

STABLE_ID_RE = re.compile(r"^seti-\d{4,}$")
SINGLE_CARD_TOKEN_RE = re.compile(
    r"#\s*(?:(SE\s*EN)\s*0*(\d+)|(ET)\s*\.?\s*0*(\d+)|(S)\s*\.\s*0*(\d+)|0*(\d+))(?!\d)",
    re.IGNORECASE,
)
FIRST_CARD_RE = re.compile(
    r"^#\s*(?:(SE\s*EN)\s*0*(\d+)|(ET)\s*\.?\s*0*(\d+)|(S)\s*\.\s*0*(\d+)|0*(\d+))(?!\d)",
    re.IGNORECASE,
)
NEXT_CARD_RE = re.compile(
    r"^\s*(?:/|&|,|\+|·)\s*(?:#\s*(?:(SE\s*EN)\s*0*(\d+)|(ET)\s*\.?\s*0*(\d+)|(S)\s*\.\s*0*(\d+)|0*(\d+))"
    r"|(?:(ET)\s*\.?\s*0*(\d+)|(S)\s*\.\s*0*(\d+)|0*(\d+)))(?!\d)",
    re.IGNORECASE,
)


def canonicalize_card_parts(
    se_en: str | None,
    se_num: str | None,
    et: str | None,
    et_num: str | None,
    solo: str | None,
    solo_num: str | None,
    plain_num: str | None,
) -> str:
    if se_en and se_num:
        return f"#SE EN {int(se_num):02d}"
    if et and et_num:
        return f"#ET.{int(et_num)}"
    if solo and solo_num:
        return f"#S.{int(solo_num)}"
    if plain_num:
        return f"#{int(plain_num)}"
    return ""


def get_card_prefix(code: str) -> str:
    if re.match(r"^#SE EN ", code, re.IGNORECASE):
        return "#SE EN "
    if re.match(r"^#ET\.", code, re.IGNORECASE):
        return "#ET."
    if re.match(r"^#S\.", code, re.IGNORECASE):
        return "#S."
    return "#"


def extract_card_codes(question_text: str) -> list[str]:
    raw = (question_text or "").strip()
    codes: list[str] = []

    if raw.startswith("#"):
        first_match = FIRST_CARD_RE.match(raw)
        if first_match:
            code = canonicalize_card_parts(*first_match.groups())
            if code:
                codes.append(code)
                last_prefix = get_card_prefix(code)
                cursor = first_match.end()
                while cursor < len(raw):
                    next_match = NEXT_CARD_RE.match(raw[cursor:])
                    if not next_match:
                        break
                    g = next_match.groups()
                    next_code = ""
                    if g[0] or g[2] or g[4] or g[6]:
                        next_code = canonicalize_card_parts(*g[:7])
                        last_prefix = get_card_prefix(next_code)
                    elif g[7] and g[8]:
                        next_code = f"#ET.{int(g[8])}"
                        last_prefix = "#ET."
                    elif g[9] and g[10]:
                        next_code = f"#S.{int(g[10])}"
                        last_prefix = "#S."
                    elif g[11]:
                        num = int(g[11])
                        next_code = (
                            f"#SE EN {num:02d}"
                            if last_prefix == "#SE EN "
                            else f"{last_prefix}{num}"
                        )
                    if next_code and next_code not in codes:
                        codes.append(next_code)
                    cursor += next_match.end()

    for m in SINGLE_CARD_TOKEN_RE.finditer(raw):
        c = canonicalize_card_parts(*m.groups())
        if c and c not in codes:
            codes.append(c)

    return codes


def parse_explicit_card_codes(raw_value: str) -> list[str]:
    if not raw_value:
        return []
    codes: list[str] = []
    for part in re.split(r"[,;/]+", raw_value):
        token = part.strip()
        if not token:
            continue
        if not token.startswith("#"):
            token = "#" + token
        m = FIRST_CARD_RE.match(token)
        if m:
            c = canonicalize_card_parts(*m.groups())
            if c and c not in codes:
                codes.append(c)
    return codes


def fetch_csv(urls: list[str], timeout: int = 20) -> tuple[str, str]:
    errors: list[str] = []
    for source_name, url in urls:
        req = urllib.request.Request(
            url,
            headers={"User-Agent": "seti-faq-sync-bot/1.0"},
        )
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                if resp.status != 200:
                    errors.append(f"{source_name}: HTTP {resp.status}")
                    continue
                raw_bytes = resp.read()
                text = raw_bytes.decode("utf-8-sig")
                # Guard against Google login / HTML error pages
                sample = text.lstrip()[:200].lower()
                if sample.startswith("<!doctype html") or sample.startswith("<html"):
                    errors.append(f"{source_name}: received HTML instead of CSV")
                    continue
                return source_name, text
        except (urllib.error.URLError, TimeoutError, OSError) as exc:
            errors.append(f"{source_name}: {exc}")
    raise RuntimeError("Failed to fetch CSV from all sources: " + "; ".join(errors))


def get_cell(row: dict[str, str], *keys: str) -> str:
    for key in keys:
        val = row.get(key)
        if val is not None and val.strip():
            return val.strip()
    return ""


def parse_and_validate(csv_text: str, min_rows: int = 10) -> list[dict]:
    reader = csv.DictReader(io.StringIO(csv_text))
    if not reader.fieldnames:
        raise ValueError("CSV header row is missing.")

    items: list[dict] = []
    seen_faq_ids: dict[str, int] = {}
    errors: list[str] = []

    for row_num, row in enumerate(reader, start=2):
        q_ko = get_cell(row, "질문 (KO)", "질문")
        q_en = get_cell(row, "질문 (EN)") or q_ko
        if not q_ko and not q_en:
            continue

        a_ko = get_cell(row, "답변 (KO)", "답변")
        a_en = get_cell(row, "답변 (EN)") or a_ko
        cat_ko = get_cell(row, "카테고리 (KO)", "카테고리") or "기타"
        cat_en = get_cell(row, "카테고리 (EN)") or CATEGORY_MAP.get(cat_ko, cat_ko)

        edition = get_cell(row, "구분")
        if not edition:
            edition = (
                "확장"
                if any(k in cat_ko for k in ("확장", "기관", "프로모"))
                else "본판"
            )
        if edition not in ("본판", "확장"):
            errors.append(f"Row {row_num}: invalid edition '{edition}' (expected '본판' or '확장')")

        faq_id = get_cell(row, "ID").lower()
        if faq_id:
            if not STABLE_ID_RE.match(faq_id):
                errors.append(f"Row {row_num}: invalid ID format '{faq_id}' (expected seti-0001)")
            elif faq_id in seen_faq_ids:
                errors.append(
                    f"Row {row_num}: duplicate ID '{faq_id}' (first seen at row {seen_faq_ids[faq_id]})"
                )
            else:
                seen_faq_ids[faq_id] = row_num

        # Optional future columns (Step 1 ready): card_codes, aliases
        explicit_codes = parse_explicit_card_codes(get_cell(row, "card_codes", "카드 코드"))
        card_codes = explicit_codes if explicit_codes else []
        for code in extract_card_codes(q_ko) + extract_card_codes(q_en):
            if code not in card_codes:
                card_codes.append(code)

        raw_aliases = get_cell(row, "aliases", "검색어", "별칭")
        aliases = [a.strip() for a in re.split(r"[,;]+", raw_aliases) if a.strip()] if raw_aliases else []

        item = {
            "id": len(items),
            "faqId": faq_id,
            "edition": edition,
            "cat_ko": cat_ko,
            "cat_en": cat_en,
            "q_ko": q_ko,
            "a_ko": a_ko,
            "q_en": q_en,
            "a_en": a_en,
            "cardCodes": card_codes,
        }
        if aliases:
            item["aliases"] = aliases

        items.append(item)

    if errors:
        raise ValueError("Validation failed:\n  - " + "\n  - ".join(errors))

    if len(items) < min_rows:
        raise ValueError(
            f"Too few FAQ rows parsed ({len(items)} < {min_rows}). Aborting to protect existing data."
        )

    return items


def write_output(output_path: Path, items: list[dict], source_name: str, force_update: bool = False) -> bool:
    output_path.parent.mkdir(parents=True, exist_ok=True)

    # Keep commit history clean: skip rewriting if items are identical (unless force_update)
    if output_path.exists() and not force_update:
        try:
            existing = json.loads(output_path.read_text(encoding="utf-8"))
            if existing.get("items") == items and existing.get("schema_version") == 1:
                print(f"No content changes ({len(items)} items). Keeping existing {output_path}.")
                return False
        except (OSError, json.JSONDecodeError):
            pass

    payload = {
        "schema_version": 1,
        "generated_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "source": source_name,
        "count": len(items),
        "items": items,
    }
    output_path.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Wrote {len(items)} FAQ items to {output_path} (source={source_name}).")
    return True


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync SETI FAQ data from Google Sheets to JSON.")
    parser.add_argument("--output", default="data/faq.json", help="Output JSON file path")
    parser.add_argument("--input-csv", default="", help="Optional local CSV file for offline testing")
    parser.add_argument("--min-rows", type=int, default=10, help="Minimum valid rows required")
    args = parser.parse_args()

    force_update = os.environ.get("FORCE_UPDATE", "false").lower() == "true"

    if args.input_csv:
        source_name = "local_csv"
        csv_text = Path(args.input_csv).read_text(encoding="utf-8-sig")
    else:
        source_name, csv_text = fetch_csv([("published", PUBLISHED_URL), ("gviz", GVIZ_URL)])

    items = parse_and_validate(csv_text, min_rows=args.min_rows)
    write_output(Path(args.output), items, source_name, force_update=force_update)
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        raise SystemExit(1)
