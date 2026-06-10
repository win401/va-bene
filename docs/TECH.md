# Va Bene — Tech Stack & Setup Plan

## 결정된 스택

| 레이어 | 기술 | 이유 |
|---|---|---|
| Framework | Next.js 15 (App Router + TypeScript) | 최신 RSC, SEO 대응, Vercel 최적화 |
| Animation | GSAP (ScrollTrigger + DrawSVG + SplitText) | 손그림 SVG draw-on, 텍스트 reveal, 스크롤 트리거 |
| Scroll | Lenis | smooth scroll + GSAP ScrollTrigger 연동 |
| Styling | Tailwind CSS v4 | 유틸리티 클래스, 빠른 반복 |
| Database | Supabase (PostgreSQL) | 메뉴 CRUD, Admin Auth |
| Deploy | Vercel | Next.js 네이티브, Edge runtime |

## GSAP 플러그인 계획

```
gsap
@gsap/react
gsap/DrawSVGPlugin     ← 손그림 일러스트 draw-on 핵심
gsap/SplitText         ← 타이틀 텍스트 reveal
gsap/ScrollTrigger     ← 스크롤 연동 전체
gsap/ScrollSmoother    ← Lenis 대신 또는 병행 검토
```

> GSAP Club 플러그인 (DrawSVG, SplitText)은 유료 라이선스 필요.
> 포트폴리오/비상업 목적으로 시작, 사장님 납품 시 적절한 라이선스 취득.

## Lenis 설정 방향

```ts
// app/providers.tsx
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
})

// GSAP ScrollTrigger 연동
gsap.ticker.add((time) => {
  lenis.raf(time * 1000)
})
gsap.ticker.lagSmoothing(0)
```

## Supabase 스키마 (초안)

```sql
-- 메뉴 카테고리
CREATE TABLE menu_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name_ko text NOT NULL,        -- 한국어 카테고리명
  name_it text,                 -- 이탈리아어 (선택)
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- 메뉴 아이템
CREATE TABLE menu_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES menu_categories(id),
  name text NOT NULL,
  description text,
  price int NOT NULL,           -- 원화 (정수)
  is_available boolean DEFAULT true,
  image_url text,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 공지/이벤트 (선택)
CREATE TABLE announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content text NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);
```

## 디렉토리 구조 (Next.js App Router)

```
va-bene/
├── app/
│   ├── (site)/                 # 공개 사이트
│   │   ├── page.tsx            # Hero
│   │   ├── about/page.tsx
│   │   ├── menu/page.tsx
│   │   ├── gallery/page.tsx
│   │   └── contact/page.tsx
│   ├── admin/                  # 관리자 (보호)
│   │   ├── layout.tsx          # Auth guard
│   │   ├── page.tsx            # 대시보드
│   │   └── menu/page.tsx       # 메뉴 CRUD
│   └── api/
│       └── menu/route.ts
├── components/
│   ├── ui/                     # 재사용 컴포넌트
│   ├── sections/               # 페이지 섹션 단위
│   └── animations/             # GSAP 훅 & 컴포넌트
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   └── server.ts
│   └── gsap/
│       └── plugins.ts          # GSAP plugin 등록
├── public/
│   └── assets/
│       ├── fonts/
│       ├── images/
│       └── svg/                ← 일러스트 SVG 파일 위치
├── docs/                       ← 기획 문서 (이 폴더)
└── CLAUDE.md
```

## 초기 셋업 순서

1. `npx create-next-app@latest va-bene-web --typescript --tailwind --app`
2. GSAP 설치 + 플러그인 등록
3. Lenis 설치 + Provider 세팅
4. Supabase 프로젝트 연결 (MCP로 스키마 적용)
5. Vercel 프로젝트 생성 + 환경변수 설정
6. 첫 Hero 섹션부터 빌드 시작

## 성능 고려사항

- GSAP context cleanup (`useGSAP` hook 사용)
- SVG DrawSVG는 `will-change: auto` 주의 (과도하면 메모리 이슈)
- 이미지: Next.js `<Image>` + WebP/AVIF
- 폰트: `next/font` local 로딩 (Google Fonts 지연 방지)

## 폰트 후보

| 역할 | 후보 | 비고 |
|---|---|---|
| 디스플레이 / 타이틀 | Canela, Cormorant Garamond | 따뜻한 세리프 |
| 본문 | DM Sans, Plus Jakarta Sans | 가독성 |
| 강조 / 이탈리아어 | 핸드레터링 SVG or Caveat | 손글씨 느낌 |
