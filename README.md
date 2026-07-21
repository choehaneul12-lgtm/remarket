# ReMarket 랜딩페이지

순수 HTML/CSS/JS로 제작된 중고거래 서비스 소개 랜딩페이지입니다.
프레임워크나 빌드 과정 없이 정적 파일만으로 동작하며, GitHub Pages에 바로 배포할 수 있습니다.

## 파일 구성

```
├── index.html   # 페이지 마크업 전체
├── style.css    # 스타일 (CSS 변수 기반 디자인 토큰)
├── script.js    # 후기 렌더링, 폼 처리, 스크롤 인터랙션
└── README.md
```

## 로컬에서 미리보기

별도 서버 없이 `index.html`을 브라우저로 열어도 되지만,
폰트 로딩·상대경로가 완전히 동작하려면 간단한 로컬 서버를 권장합니다.

```bash
# Python 3
python3 -m http.server 8000
# 이후 http://localhost:8000 접속
```

## GitHub Pages 배포 방법

1. GitHub에 새 저장소를 만듭니다 (예: `remarket-site`).
2. 이 폴더의 파일(`index.html`, `style.css`, `script.js`)을 저장소 루트에 커밋 & 푸시합니다.

   ```bash
   git init
   git add .
   git commit -m "Initial commit: ReMarket landing page"
   git branch -M main
   git remote add origin https://github.com/<사용자명>/<저장소명>.git
   git push -u origin main
   ```

3. GitHub 저장소 페이지에서 **Settings → Pages**로 이동합니다.
4. **Build and deployment → Source**를 `Deploy from a branch`로 설정합니다.
5. **Branch**를 `main` / `/(root)`로 선택하고 **Save**를 클릭합니다.
6. 몇 분 후 `https://<사용자명>.github.io/<저장소명>/` 주소에서 사이트를 확인할 수 있습니다.

> 저장소 이름을 `<사용자명>.github.io`로 만들면 루트 도메인(`https://<사용자명>.github.io/`)으로 바로 배포됩니다.

## 커스터마이징 포인트

- **색상 / 타이포그래피**: `style.css` 상단 `:root` 변수(`--purple-500`, `--yellow` 등)만 바꾸면 전체 톤이 함께 바뀝니다.
- **후기 데이터**: `script.js`의 `REVIEWS` 배열을 실제 후기로 교체하세요.
- **다운로드 버튼 링크**: `script.js`의 `initDownloadButton` 함수 내 `alert(...)` 부분을 실제 앱스토어/플레이스토어 링크로 교체하세요.
- **문의 폼**: 현재는 클라이언트 측 검증만 수행합니다. 실제 이메일 수집이 필요하면 `initSubscribeForm` 함수에서 백엔드 API 또는 Formspree 같은 폼 서비스 호출로 교체하세요.
