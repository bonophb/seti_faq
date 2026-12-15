# SETI 보드게임 FAQ & 동반 도구 (SETI Board Game FAQ & Companion Tools)

보드게임 **SETI: 외계 지성체 탐사(SETI: Search for Extraterrestrial Intelligence)** 및 확장(**우주 기관 / Space Agencies**) 플레이 중 규칙·에라타·카드 효과를 빠르게 찾아보고, 외계종 발견 추첨과 태양계 원판 회전 시뮬레이션을 지원하는 한/영 웹 앱입니다.

- **배포 주소**: https://bonophb.github.io/seti_faq/
- **지원 언어**: 한국어 (`KO`) / English (`EN`)
- **테마**: 일반모드(Light) / 다크모드(Dark) — 최초 접속 시 브라우저·모바일 OS 설정 자동 추종
- **오프라인 지원**: PWA (`manifest.json` + Service Worker)

---

## 주요 기능

### 1. SETI FAQ (`index.html`, `faq.js`)
- **본판·확장 및 카테고리 필터**: 전체 / 본판 / 확장 구분 탭과 세부 카테고리별 실시간 항목 수 표시
- **고속 검색 및 카드 번호 정확 검색**:
  - 일반 키워드 검색(제목 일치 우선순위 정렬, `/` 단축키 지원)
  - 카드 번호 정확 검색: `15` / `#15` (일반 카드), `ET.1` / `#ET.1` (외계종 카드), `S.15` (솔로 모드 카드)
  - 다중 카드 제목 파싱: `#ET.34 / #ET.38`, `#ET.34 / 38` 같은 묶음 항목의 개별 카드 배지 분리 및 양쪽 번호 검색 지원
- **영어 원문 대조 및 딥링크 공유**:
  - 한국어 화면에서 각 항목별 영어 원문 질문·답변 토글 확인
  - 영구 ID(`#seti-0001`) 및 기존 레거시 슬러그(`#card-15`, `#et-1`, `#org-1`, `#promo-se-en-01` 등) 하위 호환 링크 복사
  - 표시 중인 항목 일괄 펼치기 / 접기
- **공식 자료 바로가기**: CGE 공식 룰북·외계종·요약표 PDF(한/영 자동 전환), CGE 태양계 랜더마이저, BGG 본판·확장 공식 FAQ 스레드

### 2. 외계종 발견 랜더마이저 (`randomizer.html`, `randomizer.js`)
- **3단계 진행**: 게임 모드 선택(본판 5종 / 본판+확장 8종) → 제외(밴) 설정(최소 2종 유지) → 좌/우 외계종 슬롯 추첨
- **돌림판 추첨 모달**: HTML5 Canvas 기반 회전·감속 애니메이션, 키보드 포커스 트랩 및 `Esc` 닫기 지원
- **상태 유지 및 복구**: 진행 상태를 `localStorage`에 저장하며 손상된 저장 데이터 자동 복구

### 3. 태양계 시뮬레이터 (`solar-system.html`, `solar-system.js`)
- **4중 원판 회전 시뮬레이션**: 1번 / 1·2번 / 1·2·3번 원판의 45° 정방향(반시계) 및 역방향(시계) 누적 회전
- **시인성 최적화**: `wheel4-cutout.png` 외곽 여백(184px)을 뷰포트 기준으로 크롭해 데스크톱·모바일 모두에서 원판을 크게 표시
- **실시간 각도 표시 및 초기화**: 원판별 현재 각도(`0°`~`315°`) 표시, 원클릭 각도 초기화, `prefers-reduced-motion` 대응
- 공정 플레이 안내 문구 포함 (`noindex, nofollow` 적용)

---

## 데이터 파이프라인 (Google Sheets → `data/faq.json`)

FAQ 데이터는 Google Sheets를 편집용 CMS로 유지하되, 브라우저 런타임에 외부 CSV를 직접 파싱하지 않고 **GitHub Actions**가 사전 검증·빌드한 정적 `data/faq.json`을 서빙합니다.

- **자동 동기화**: `.github/workflows/sync-faq.yml`이 매일 **04:00 KST (19:00 UTC)** 자동 실행
- **수동 즉시 반영**: GitHub `Actions` → `Sync SETI FAQ Data` → `Run workflow` 실행
- **검증 스크립트 (`scripts/sync_faq.py`)**:
  - Python 3.12 표준 라이브러리만 사용(외부 패키지 의존 없음)
  - Published CSV 실패 시 GViz CSV로 자동 폴백
  - HTML 에러 페이지 차단, 최소 행 수 보호, `seti-XXXX` ID 형식 및 중복 ID 검사, 구분(`본판`/`확장`) 검증
  - 다중 카드 코드 사전 추출 및 선택적 컬럼(`card_codes`, `aliases`) 지원
  - 항목 내용 변경이 없으면 불필요한 커밋 생략 (`force_update` 입력으로 강제 갱신 가능)

---

## 프로젝트 구조

```text
seti_faq/
├── index.html                    # FAQ 메인 페이지
├── faq.js                        # FAQ 검색, 필터, 딥링크, 렌더링 로직
├── randomizer.html               # 외계종 발견 랜더마이저 페이지
├── randomizer.js                 # 외계종 풀·제외·돌림판 Canvas 로직
├── solar-system.html             # 태양계 시뮬레이터 페이지
├── solar-system.js               # 원판 회전·각도 제어 로직
├── shared.js                     # 공통 GA4 트래킹, 언어·테마 동기화, SW 등록, 새니타이저
├── sw.js                         # PWA Service Worker (Network-First 오프라인 캐시)
├── manifest.json                 # PWA 매니페스트
├── icon-192.png                  # 앱 아이콘 (192x192)
├── icon-512.png                  # 앱 아이콘 (512x512)
├── data/
│   └── faq.json                  # GitHub Actions로 자동 생성되는 정적 FAQ 데이터
├── assets/
│   └── solar/                    # 태양계 원판 컷아웃 이미지 (sun, wheel1~4)
├── scripts/
│   └── sync_faq.py               # Google Sheets CSV 수집·검증·JSON 빌드 스크립트
├── .github/
│   └── workflows/
│       └── sync-faq.yml          # 정기/수동 FAQ 동기화 워크플로우
├── ANALYTICS.md                  # GA4 맞춤 이벤트 설계 문서
└── README.md
```

---

## 로컬 실행 및 데이터 동기화 테스트

정적 HTML/JS 프로젝트로 별도 빌드 도구 없이 로컬 웹 서버로 바로 확인할 수 있습니다. (`fetch('./data/faq.json')` 동작을 위해 `file://` 대신 HTTP 서버 사용 권장)

```bash
# 로컬 서버 실행
python3 -m http.server 8000
# 접속: http://localhost:8000
```

Google Sheets에서 `data/faq.json`을 수동으로 로컬 빌드하려면 아래 명령을 실행합니다.

```bash
python3 scripts/sync_faq.py --output data/faq.json
```

---

## PWA 및 분석(GA4)

- **오프라인 캐시 (`sw.js`)**: 앱 셸, `data/faq.json`, 태양계 컷아웃 이미지를 Network-First 전략으로 캐싱하며, 오프라인 시 마지막 정상 캐시 및 `localStorage` 백업으로 폴백합니다. FAQ 좌측 상단 `새로고침` 버튼으로 캐시를 비우고 최신 JSON을 다시 불러올 수 있습니다.
- **트래킹 (`shared.js`)**: GA4 페이지뷰 및 FAQ 검색·열람·공유·필터·언어 전환, 랜더마이저 단계별 맞춤 이벤트를 기록합니다. 검색어 전송 시 알려진 공개 FAQ 용어·카드 번호 외 임의 입력 문자열은 `[unclassified]`로 마스킹합니다. 세부 스펙은 [`ANALYTICS.md`](./ANALYTICS.md)를 참고하세요.

---

## 저작권 및 안내

- 본 사이트는 **비공식 팬 제작 유틸리티**입니다.
- **SETI: Search for Extraterrestrial Intelligence** 및 **Space Agencies**의 규칙, 카드 내용, 태양계 아트워크 저작권은 **Czech Games Edition (CGE)**에 있습니다.
