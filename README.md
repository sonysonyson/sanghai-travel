# 상하이 맛집 BEST 10

상하이 여행용 맛집 리스트 웹페이지입니다. React + TypeScript + Vite + TailwindCSS로 구성되어 있으며,
백엔드/DB 없이 정적 데이터로 동작하는 정적 페이지입니다.

## 폴더 구조

```
src/
  types/restaurant.ts      # 맛집 데이터 타입 정의
  data/restaurants.ts      # 맛집 원본 데이터 + 비동기 로더 (기능/데이터)
  components/
    Header.tsx             # 상단 소개 영역 (화면)
    RestaurantCard.tsx      # 맛집 카드 (화면 + 기능)
    InfoModal.tsx           # 영업시간/꿀팁 공용 팝업 (화면)
    MapLinkButton.tsx       # 고덕지도 링크 버튼, 새 창 열림 (기능)
  App.tsx                   # 페이지 조립
  index.css                 # Tailwind 및 전역 스타일 (디자인)
```

화면(components) · 데이터(data/types) · 스타일(index.css, tailwind.config.js)이
각각 분리되어 있어 유지보수가 쉽습니다.

## 실행 방법

```bash
npm install
npm run dev       # 로컬 개발 서버 (http://localhost:5173)
npm run build     # 정적 빌드 (dist/ 생성)
npm run preview   # 빌드 결과 미리보기
```

`vite.config.ts`의 `base: './'` 설정 덕분에 `npm run build`로 생성된 `dist/` 폴더는
GitHub Pages 등 어떤 경로에 올려도 상대 경로로 정상 동작합니다.

### GitHub Pages 배포 예시

1. `npm run build` 실행 → `dist/` 폴더 생성
2. `dist/` 내용을 `gh-pages` 브랜치(또는 GitHub Actions)로 배포
3. 저장소 Settings → Pages에서 배포 브랜치를 지정하면 완료

## 데이터 수정 방법

맛집 정보(상호명/설명/영업시간/지도 링크/꿀팁)는 모두 `src/data/restaurants.ts` 한 파일에서 관리합니다.
새 맛집을 추가하려면 이 배열에 `Restaurant` 타입에 맞춰 객체를 하나 추가하면 됩니다.
