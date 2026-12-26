# 프롬프트바다

생성형 AI를 처음 쓰는 한국어 사용자를 위한 무료 프롬프트 모음 사이트입니다.

## 글 쓰기
1. `사이트주소/admin/` 을 열고 **Sign In Using Access Token**을 누릅니다.
2. GitHub 토큰을 붙여 넣습니다. 만드는 곳: GitHub > Settings > Developer settings > Fine-grained tokens. 저장소는 이 저장소 하나만, 권한은 Contents: Read and write 만 고릅니다.
3. 저장하면 GitHub에 기록되고 Cloudflare가 사이트를 다시 만듭니다.

토큰은 비밀번호와 같습니다. 다른 사람에게 보내거나 저장소에 올리지 마세요. 공용 컴퓨터에서는 쓰고 나서 로그아웃하세요.

## 폴더
- `content/` 프롬프트, 블로그, 가이드, 용어, FAQ, 추천 순서, AI 순위
- `src/` 화면 코드와 디자인, `public/` 이미지와 관리 화면
- `build.mjs` 글을 읽어 `dist/`에 페이지를 만드는 프로그램

## 내 컴퓨터에서 확인
Node.js 24에서 `npm ci`, `npm run build`, `npx serve dist`

## Cloudflare 설정
- Build command: `npm run build`
- Workers로 만들 때 Deploy command: `npx wrangler deploy` (설정은 `wrangler.jsonc`)
- Pages로 만들 때 Build output directory: `dist`

사이트 대표 주소는 `package.json`의 `homepage`에 적습니다. 도메인을 바꾸면 이 값도 바꾸세요.
검색 등록 확인 코드는 빌드 환경 변수 `GOOGLE_SITE_VERIFICATION`, `NAVER_SITE_VERIFICATION`에 넣습니다.
