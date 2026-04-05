하# SSR/SSG 과제 워크플로우

PR 템플릿의 요구사항을 기반으로 SSR/SSG 과제를 완수하기 위한 단계별 워크플로우입니다.

## 사전 준비
- [ ] 배포 링크 설정 및 준비 완료
- [ ] 모든 의존성 설치: `pnpm install`

## Phase 1: 기본과제 (Vanilla SSR & SSG)

### 1.1 Express SSR 서버 구현
- [ ] Express 미들웨어 기반 서버 구현 (`packages/vanilla/server.js`)
  - [ ] 개발/프로덕션 환경 분기 처리
  - [ ] 라우팅 기본 경로 설정 (개발: `/`, 프로덕션: `/front-7th-chapter4-1/vanilla/`)
  - [ ] 포트 처리 (기본값 5173, PORT 환경변수로 변경 가능)
- [ ] 플레이스홀더가 있는 HTML 템플릿 생성
  - [ ] `<!--app-html-->` 플레이스홀더 (메인 콘텐츠)
  - [ ] `<!--app-head-->` 플레이스홀더 (메타 태그/헤드 내용)
- [ ] 압축을 포함한 정적 파일 서빙

### 1.2 서버 사이드 라우팅 & 데이터 프리페칭
- [ ] main-server.js에서 서버 사이드 Router 구현
  - [ ] 라우트 매개변수 추출 (예: `/products/:id`)
  - [ ] 서버 사이드 라우트 매칭 로직
- [ ] 데이터 프리페칭 함수 구현
  - [ ] 홈페이지에서 상품 목록 API 호출
  - [ ] 상품 상세 페이지에서 상품 정보 API 호출
- [ ] 서버 사이드 상태관리 초기화
  - [ ] 가져온 데이터를 기반으로 초기 스토어 상태 생성
  - [ ] 클라이언트로 전달할 상태 준비

### 1.3 클라이언트 Hydration
- [ ] `window.__INITIAL_DATA__` 스크립트를 통해 초기 데이터 주입
- [ ] 클라이언트 사이드 상태 복원 구현
  - [ ] 서버 데이터로 클라이언트 스토어 초기화
  - [ ] 서버와 클라이언트 데이터 일치 확인
- [ ] Hydration 검증
  - [ ] 데이터 중복이나 불일치 없이 정상 동작 확인

### 1.4 Static Site Generation (SSG)
- [ ] `static-site-generate.js` 스크립트 구현
  - [ ] API에서 모든 상품 ID 목록 조회
  - [ ] 각 상품 상세 페이지를 정적 HTML로 생성
  - [ ] 생성된 파일을 `dist/vanilla/` 디렉토리에 저장
- [ ] package.json에 SSG 빌드 단계 추가: `build:ssg`
  - [ ] 클라이언트 빌드 후 실행
  - [ ] 빌드 타임에 모든 동적 라우트 생성
- [ ] 정적 파일 배포 테스트
  - [ ] SPA 라우트를 위한 404.html 폴백 확인

### 1.5 테스트 & 검증
- [ ] `pnpm run serve:test`로 모든 렌더링 모드 확인
  - [ ] DevCSR - 개발 클라이언트 사이드 렌더링 (포트 5173)
  - [ ] DevSSR - 개발 서버 사이드 렌더링 (포트 5174)
  - [ ] ProdCSR - 프로덕션 CSR (포트 4174)
  - [ ] ProdSSR - 프로덕션 SSR (포트 4175)
  - [ ] SSG - 정적 사이트 미리보기 (포트 4178)
- [ ] 콘솔에서 hydration 불일치 없음 확인
- [ ] 모든 모드에서 상품 데이터가 올바르게 로드되는지 확인

## Phase 2: 심화과제 (React SSR & SSG)

### 2.1 React SSR with TypeScript 구현
- [ ] `packages/react/src/main-server.tsx` 생성
  - [ ] react-dom/server의 `renderToString()` 사용
  - [ ] 서버 사이드 Router 구현 (유니버설 라우팅)
  - [ ] React 컴포넌트를 문자열로 렌더링
- [ ] TypeScript SSR 모듈 빌드
  - [ ] Vite SSR 빌드 설정: `build:server`
  - [ ] Node.js 실행용 서버 번들 생성

### 2.2 React Hydration
- [ ] `packages/react/src/main.tsx`에서 hydration 설정
  - [ ] `window.__INITIAL_DATA__`에서 초기 상태 복원
  - [ ] hydrateRoot를 사용하여 재렌더링 없이 React 마운트
- [ ] Hydration 경계 검사 구현
  - [ ] React 컴포넌트 트리가 서버 출력과 일치하는지 확인
  - [ ] 서버/클라이언트에서 다른 동적 콘텐츠 처리

### 2.3 유니버설 React Router
- [ ] 서버와 클라이언트 모두에서 작동하는 router 생성
  - [ ] 환경에 독립적인 라우트 매칭
  - [ ] 매개변수 및 쿼리 문자열 파싱
- [ ] 서버용 context/provider 패턴 구현
  - [ ] 서버 사이드 렌더링용 스토어 컨텍스트
  - [ ] 컨텍스트 상태를 클라이언트로 직렬화

### 2.4 서버 사이드 상태관리
- [ ] 서버에서 스토어 초기화
  - [ ] @hanghae-plus/lib을 통해 상품 및 상세정보 조회
  - [ ] 렌더링 전에 스토어 채우기
- [ ] 스토어 상태를 HTML로 직렬화
  - [ ] `window.__INITIAL_DATA__`에 주입
  - [ ] 클라이언트 사이드에서 복원

### 2.5 Static Site Generation (React)
- [ ] `packages/react/static-site-generate.js` 구현
  - [ ] 모든 상품 ID 조회
  - [ ] 각 상품 상세 페이지를 HTML로 렌더링
  - [ ] 빌드 디렉토리에 정적 파일 저장
- [ ] 빌드 파이프라인에 SSG 추가
  - [ ] 클라이언트 빌드 후 실행
  - [ ] 모든 상품 라우트 생성

### 2.6 테스트 & 검증
- [ ] React SSR 모드 테스트: `pnpm run serve:test`
  - [ ] DevCSR, DevSSR, ProdCSR, ProdSSR, SSG
- [ ] Vanilla 구현과 비교
  - [ ] 동일한 콘텐츠가 렌더링되는지 확인
  - [ ] Hydration 성능 확인
- [ ] 타입 체크: `pnpm run tsc` 통과 확인

## Phase 3: 배포 & 최종 검증

- [ ] PR 템플릿에 배포 링크 설정
- [ ] 전체 빌드 실행: `pnpm run build`
  - [ ] 모든 3개 패키지 빌드 성공
  - [ ] TypeScript 에러 없음
  - [ ] ESLint 위반 없음
- [ ] GitHub Pages 배포: `pnpm run gh-pages`
- [ ] PR 체크리스트에서 배포 링크 검증
  - [ ] CSR 모드 동작 확인
  - [ ] SSR 모드 동작 확인 (Node.js 호스팅 지원 시)
  - [ ] SSG 모드 동작 확인

## Phase 4: 문서 작성 & 코드 리뷰 준비

- [ ] PR 템플릿 완전히 작성
  - [ ] 배포 링크 포함
  - [ ] "아하!" 모먼트 기록
  - [ ] 자유로운 회고 작성
  - [ ] 구체적인 리뷰 요청 추가
- [ ] 다음 항목에 대한 피드백 요청 고려:
  - [ ] 복잡한 URL에 대한 Router 정규식 패턴 검토
  - [ ] 상태 직렬화 방식 검토
  - [ ] 대량 상품 카탈로그에서 SSG 성능
  - [ ] SSR 모듈의 TypeScript 타입 안전성
  - [ ] 메모리/성능 문제 가능성 확인

## 명령어 빠른 참조

```bash
# 개발
pnpm run dev                    # 모든 CSR 앱을 개발 모드로 실행
pnpm -F @hanghae-plus/shopping-vanilla dev:ssr    # Vanilla SSR 개발
pnpm -F @hanghae-plus/shopping-react dev:ssr      # React SSR 개발

# 빌드
pnpm run build                  # 모든 패키지 빌드
pnpm -F @hanghae-plus/shopping-vanilla build      # Vanilla만 빌드
pnpm -F @hanghae-plus/shopping-react build        # React만 빌드

# 모든 모드 동시 실행
pnpm run serve:test            # 모든 렌더링 모드 동시 실행

# 코드 품질
pnpm run lint:fix              # 린팅 에러 수정
pnpm run prettier:write        # 코드 포맷팅
pnpm run tsc                   # TypeScript 타입 체크

# 테스트
pnpm test:e2e                  # 모든 E2E 테스트 실행
pnpm test:e2e:basic           # 기본과제 테스트만 실행
pnpm test:e2e:advanced        # 심화과제 테스트만 실행
```

## 참고사항

- `@hanghae-plus/lib` 패키지는 공유 상태관리 유틸리티 제공 (createStore, createObserver, Router 등)
- Vanilla와 React 패키지는 MSW 목업을 통해 동일한 API와 데이터 구조 공유
- 상품 데이터는 mocks 디렉토리의 `items.json`에서 제공
- 서버에서 클라이언트로 데이터 전달할 때 `window.__INITIAL_DATA__` 사용
- SSG 배포 시 404 라우트 처리를 잊지 말기
