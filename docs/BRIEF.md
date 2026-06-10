# Va Bene Trattoria — Project Brief

## 프로젝트 개요

수원 행궁동 이탈리안 피자 레스토랑 **Va Bene Trattoria**의 awwwwards급 브랜드 웹사이트 제작.  
사장님과의 친분을 기반으로 진행하는 첫 번째 실제 클라이언트 프로젝트.

## 브랜드 DNA

### 공간 무드
- 고풍스러운 우드 톤 (dark brown + warm cream)
- 선인장 / 초록색 식물로 포인트
- 에클레틱한 이탈리안 트라토리아 × 한국 인디 감성
- 수원 행궁동 — 한옥마을 인근, 골목 문화권

### 브랜드 시각 요소
- **손그림 일러스트** (빨간 선, 스케치 스타일) — 브랜드 가장 핵심 요소
- 타이포그래피: 따뜻한 세리프 or 핸드레터링
- 컬러 팔레트 후보:
  - `#3B1F14` (deep espresso brown)
  - `#F5ECD7` (warm cream parchment)
  - `#C0392B` (red — 일러스트 선 색)
  - `#4A7C59` (cactus green — 포인트)

### 브랜드 카피
- "Let the food speak" (기존 인스타 태그라인)
- 이탈리아어 혼용 가능 (trattoria, prego, buongiorno 등)

## 디자인 레퍼런스

### Primary Reference
**Tab Kitchen** — tabkitchenbakery.com (awwwwards HM, Feb 2026)
- 소규모 로컬 식당 × 일러스트레이션 중심 웹 정체성
- 오래된 동네 감성, hand-drawn 처리 방식
- Three.js + Illustration + After Effects

### Secondary Reference
**Thessaloniki Sto Piato** — thessalonikistopiato.gr (awwwwards HM, Mar 2026)
- 색상표 `#2D1711` + `#E5E1DC` — Va Bene 색상과 거의 동일
- GSAP + 스토리텔링 중심 인터랙션
- hover 애니메이션, culinary identity 섹션 구조

### Animation Reference
- **GSAP DrawSVG** — Va Bene 손그림 일러스트를 SVG로 변환 후 draw-on 애니메이션
- **Lenis** — smooth scroll로 전체 서사를 연결

## 페이지 구성 (초안)

### 1. Hero
- 배경: 레스토랑 공간 full-bleed 또는 따뜻한 텍스처
- Va Bene 일러스트 SVG DrawSVG 애니메이션 (로딩 시 선이 그려지는 효과)
- 타이틀 + 태그라인 GSAP SplitText reveal

### 2. About / Story
- "Va Bene는 이탈리아어로 '잘 된다, 괜찮다'는 뜻"
- 행궁동 입지, 트라토리아 컨셉 설명
- 패럴랙스 또는 pin-scroll로 공간 사진 전개

### 3. Menu
- 카테고리별 (Pizza, Pasta, Appetizer, Drinks)
- 일러스트 장식 + 타이포그래피 중심
- Supabase에서 데이터 fetch — 관리자가 업데이트 가능

### 4. 공간 / Gallery
- 인테리어 사진 + 무드샷
- 마우스 follow / hover 확대 효과

### 5. Contact / Reservation
- 주소: 수원 행궁동
- 운영시간, 예약 문의 (카카오 연동 or 전화)
- 지도 embed

### 6. Admin Panel (비공개)
- 메뉴 CRUD (Supabase 연동)
- Supabase Auth로 보호

## 목표

1. **포트폴리오 목적**: awwwwards 제출 가능 수준의 디자인 퀄리티
2. **실용 목적**: 사장님이 실제로 사용할 수 있는 메뉴 관리 시스템
3. **크몽 목적**: 이 사이트를 포트폴리오로 올려 "디자인성 강한 레스토랑 웹사이트" 패키지 판매

## 클라이언트

- 관계: 사장님과 개인 친분 있음
- 커뮤니케이션: 시안 3개 제시 후 선택 → 개발 진행 예정
- 범위: 확정 필요 (사장님과 미팅 전 내부 시안 먼저 완성)

## 미결 사항

- [ ] 사장님과 실제 요구사항 미팅 (운영시간, 예약 방식, 메뉴 데이터)
- [ ] Va Bene 공식 로고 파일 수령
- [ ] 손그림 일러스트 원본 파일 수령 (SVG 변환용)
- [ ] 도메인 보유 여부 확인
