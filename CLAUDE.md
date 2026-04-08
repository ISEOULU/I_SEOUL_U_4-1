# CLAUDE.md

이 파일은 이 저장소에서 Claude Code(claude.ai/code)가 작업할 때 참고하는 가이드입니다.

## 프로젝트 개요

e-커머스 쇼핑 애플리케이션에 Server-Side Rendering(SSR)과 Static Site Generation(SSG)을 구현하는 과제입니다. 프로젝트는 pnpm 워크스페이스를 사용하는 모노레포 구조로 3개의 주요 패키지로 구성됩니다:

- **@hanghae-plus/lib**: 공유되는 상태관리 유틸리티 (createStore, createObserver, Router)
- **@hanghae-plus/shopping-vanilla**: Vanilla JavaScript로 구현한 SSR/SSG
- **@hanghae-plus/shopping-react**: React + TypeScript로 구현한 SSR/SSG

## 아키텍처

### 모노레포 구조

```
packages/
  ├── lib/              # 공유 유틸리티 및 상태관리
  ├── vanilla/          # Vanilla JS 앱 (기본과제)
  └── react/            # React 앱 with TypeScript (심화과제)
```

### SSR/SSG 데이터 흐름

1. **서버 사이드 렌더링**:
   - 서버가 요청을 받음 → 라우트 매칭 → 데이터 조회 → HTML 생성
   - 초기 상태를 `window.__INITIAL_DATA__` 스크립트 태그로 직렬화
   - 콘텐츠가 포함된 완전한 HTML을 클라이언트로 전송

2. **클라이언트 Hydration**:
   - 클라이언트가 `window.__INITIAL_DATA__` 로드 → 상태 복원
   - 기존 DOM과 함께 React 컴포넌트나 Vanilla JS 마운트/hydrate
   - 상호 작용 재개

3. **정적 사이트 생성**:
   - 배포 전에 빌드 타임에 실행되는 프로세스
   - 모든 상품 ID를 순회 → 각 페이지 렌더링 → HTML 파일 저장
   - 배포된 SSG 콘텐츠는 서버 없이 순수 정적 파일로 제공

### 과제별 핵심 파일

**Vanilla 패키지 (기본과제)**:
- `src/main-server.js` - `export const render(url, query)` 함수 구현 필요
- `server.js` - main-server.js를 호출하는 Express 서버
- `static-site-generate.js` - SSG 빌드 스크립트 (정적 상품 페이지 생성)
- `src/main.js` - Hydration을 위한 클라이언트 진입점
- `vite.config.js` - Vite 빌드 설정 (SSR 출력: dist/vanilla-ssr/)

**React 패키지 (심화과제)**:
- `src/main-server.tsx` - renderToString + 유니버설 Router를 사용한 서버 렌더링
- `server.js` - main-server.tsx를 임포트하고 사용하는 Express 서버
- `static-site-generate.js` - SSG 스크립트 (vanilla와 유사)
- `src/main.tsx` - hydrateRoot를 사용한 클라이언트 hydration 진입점
- `vite.config.ts` - Vite SSR 빌드 설정

### 빌드 출력

```
dist/
  ├── vanilla/           # 클라이언트 빌드 (CSR + SSG용)
  ├── vanilla-ssr/       # 서버 번들 (Node.js용)
  ├── react/             # React 클라이언트 빌드
  └── react-ssr/         # React 서버 번들
```

## 개발 명령어

### 설치 & 셋업
```bash
pnpm install              # 모든 의존성 설치
pnpm run tsc              # 모든 패키지 타입 체크
```

### 개발 모드

모든 모드는 `pnpm run serve:test`로 동시에 실행 가능:

```bash
# Vanilla 패키지
pnpm -F @hanghae-plus/shopping-vanilla dev           # CSR 개발 모드 (포트 5173)
pnpm -F @hanghae-plus/shopping-vanilla dev:ssr       # SSR 개발 모드 (포트 5174)

# React 패키지  
pnpm -F @hanghae-plus/shopping-react dev             # CSR 개발 모드 (포트 5175)
pnpm -F @hanghae-plus/shopping-react dev:ssr         # SSR 개발 모드 (포트 5176)

# 통합 명령어 (모든 모드 동시 실행)
pnpm run serve:test
```

### 빌드

```bash
# 모든 패키지 빌드
pnpm run build

# Vanilla만 빌드
pnpm -F @hanghae-plus/shopping-vanilla build

# 빌드 단계별 (Vanilla, React는 명령어 변경)
pnpm -F @hanghae-plus/shopping-vanilla build:client          # 클라이언트 CSR 빌드
pnpm -F @hanghae-plus/shopping-vanilla build:server          # 서버 번들
pnpm -F @hanghae-plus/shopping-vanilla build:ssg             # 정적 사이트 생성
```

### 코드 품질

```bash
pnpm run lint:fix         # 모든 패키지 린팅 수정
pnpm run prettier:write   # 코드 포맷팅
pnpm run tsc              # TypeScript 타입 체크
```

### 테스트

```bash
pnpm test:unit            # lib 패키지 테스트 실행
pnpm test:e2e             # 모든 E2E 테스트 실행
pnpm test:e2e:basic       # 기본과제 테스트만 실행
pnpm test:e2e:advanced    # 심화과제 테스트만 실행
```

## 상태관리 (@hanghae-plus/lib)

lib 패키지는 반응형 상태관리 유틸리티를 제공합니다:

### 주요 API
- **createStore(initialState, reducer)**: dispatch 기능이 있는 옵저버블 스토어 생성
- **createObserver()**: 상태 변경에 대한 구독 시스템 생성
- **createStorage(key)**: 동기화를 지원하는 영속 저장소 래퍼
- **Router**: 패턴 매칭과 매개변수 추출을 지원하는 클라이언트 사이드 라우터

### 사용 패턴
```javascript
import { createStore } from '@hanghae-plus/lib';

const store = createStore(initialState, reducer);
store.subscribe(callback);        // 변경 감시
store.dispatch({ type, payload }); // 상태 업데이트
store.getState();                 // 현재 상태 조회
```

## API & 데이터 구조

### 상품 API (MSW 목업 사용)
- 상품 데이터는 `packages/vanilla/src/mocks/items.json`에서 제공 (React도 동일)
- GET `/api/products` - 상품 목록 반환
- GET `/api/products/:id` - 상품 상세정보 반환

### 초기 데이터 직렬화
서버가 HTML에 전역 객체를 주입:
```html
<script>
  window.__INITIAL_DATA__ = {
    products: [...],
    currentProduct: {...},
    cart: [...]
  };
</script>
```

## 중요 패턴

### 서버 사이드 라우팅
라우트는 서버와 클라이언트 모두에서 매칭 가능해야 합니다. Router 유틸리티를 사용하거나 수동으로 매개변수 추출:
```javascript
// 예: /products/:id에서 ID 추출
const match = /^\/products\/(\d+)$/.exec(url);
const productId = match ? parseInt(match[1]) : null;
```

### Hydration 검증
서버와 클라이언트가 동일한 HTML을 렌더링하도록 보장:
- Math.random()이나 Date를 서버 사이드 주입 없이 사용하지 않기
- 서버에서 window 객체 접근 피하기 (typeof 체크로 보호)
- 모든 동적 상태를 __INITIAL_DATA__로 직렬화

### 정적 사이트 생성
SSG 스크립트는 다음을 수행해야 합니다:
1. 모든 가능한 라우트 알기 (상품 ID 목록)
2. 각 라우트를 HTML 문자열로 렌더링
3. dist 디렉토리에 .html 확장자로 파일 저장
4. `/products/1`, `/products/2` 등의 동적 라우트 처리

## Git 워크플로우

- 메인 브랜치: `main`
- 커밋 메시지: 한글 사용 (이 저장소 관례: `빈커밋`, `init: 4-1 과제 추가`)
- PR 템플릿: `.github/pull_request_template.md` - 모든 항목 작성 필수
- 배포: `pnpm run gh-pages`로 GitHub Pages에 배포

## 테스트 관련

- E2E 테스트는 Playwright 사용 (playwright.config.js에 설정)
- 기본과제 테스트: Vanilla SSR/SSG 기능 검사
- 심화과제 테스트: React SSR/SSG with TypeScript 검사
- 테스트는 npm 스크립트로 시작된 실제 서버에 대해 실행

## 일반적인 문제 & 해결책

**Hydration 불일치**: 클라이언트가 서버와 다른 HTML 렌더링
- 해결책: 모든 데이터가 __INITIAL_DATA__에서 오도록 보장, hydration 중 클라이언트 사이드 API 호출 금지

**라우트 매칭 안 됨**: 서버가 클라이언트가 찾을 수 있는 라우트를 찾지 못함
- 해결책: 서버와 클라이언트에서 동일한 라우트 패턴 매칭 로직 사용

**SSG 페이지 누락**: 모든 상품 페이지가 생성되지 않음
- 해결책: static-site-generate.js가 렌더링 전에 모든 상품 ID를 조회하는지 확인

**포트 충돌**: dev:ssr 시작할 수 없음 (포트 이미 사용 중)
- 해결책: 기존 프로세스 종료 또는 PORT 환경변수 변경: `PORT=5200 pnpm -F @hanghae-plus/shopping-vanilla dev:ssr`

## 패키지 매니저

이 프로젝트는 **pnpm** 사용 (필수: ≥10, Node ≥22):
- `pnpm install` - 의존성 설치
- `pnpm run [script]` - 루트에서 스크립트 실행
- `pnpm -F [package-name] [script]` - 특정 워크스페이스에서 스크립트 실행
- `pnpm run -r [script]` - 모든 워크스페이스에서 스크립트 실행

워크스페이스 패키지 이름:
- `@hanghae-plus/lib`
- `@hanghae-plus/shopping-vanilla`
- `@hanghae-plus/shopping-react`
