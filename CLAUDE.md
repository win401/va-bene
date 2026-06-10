# Va Bene Trattoria — CLAUDE.md

## 프로젝트 개요

수원 행궁동 이탈리안 피자 레스토랑 **Va Bene Trattoria** 의 브랜드 웹사이트.  
awwwwards 수준의 디자인 퀄리티 + 실제 메뉴 관리 시스템을 목표로 한다.

기획 문서: `docs/BRIEF.md`  
기술 문서: `docs/TECH.md`

## 핵심 컨셉

**Tab Kitchen** (tabkitchenbakery.com) 레퍼런스 기반.  
- 소규모 로컬 식당 × 손그림 일러스트 중심 정체성
- GSAP DrawSVG로 Va Bene 브랜드 일러스트를 draw-on 애니메이션으로 표현
- 따뜻한 색감 (espresso brown, warm cream, illustration red)

## 기술 스택

- **Framework**: Next.js 15 (App Router + TypeScript)
- **Animation**: GSAP (DrawSVG + SplitText + ScrollTrigger)
- **Scroll**: Lenis
- **Styling**: Tailwind CSS v4
- **DB/Auth**: Supabase
- **Deploy**: Vercel

## 컴포넌트 컨벤션

```
components/
├── ui/           # 범용 버튼, 카드, 인풋 등
├── sections/     # 페이지 섹션 (Hero, About, Menu, Gallery, Contact)
└── animations/   # useGSAP 훅, AnimatedText, DrawSVG 래퍼
```

- 섹션 컴포넌트는 `sections/` 하위에 폴더로 관리
- GSAP 로직은 반드시 `useGSAP` 훅 사용 (context cleanup 자동)
- `'use client'` 최소화 — 데이터 fetch는 Server Component에서

## Supabase 규칙

- client-side: `lib/supabase/client.ts`
- server-side (RSC, Route Handler): `lib/supabase/server.ts`
- Admin 페이지는 `app/admin/` 하위, layout에서 Auth guard 적용
- 환경변수: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 작업 우선순위

1. 프로젝트 초기화 (`create-next-app` + 의존성 설치)
2. Hero 섹션 — DrawSVG 일러스트 애니메이션
3. Menu 섹션 — Supabase 연동
4. About, Gallery, Contact 섹션
5. Admin Panel
6. 성능 최적화 + awwwwards 제출 준비

## 현재 상태

- 기획 완료: BRIEF.md, TECH.md 작성됨
- 개발 미시작: Next.js 프로젝트 init 전
- 클라이언트 미팅 전: 사장님과 요구사항 확인 필요

## 중요 메모

- 일러스트 SVG 원본 파일이 있어야 DrawSVG 작업 시작 가능
- 사장님에게 로고 + 일러스트 파일 요청 필요
- 이 프로젝트는 크몽 포트폴리오로도 활용 예정
