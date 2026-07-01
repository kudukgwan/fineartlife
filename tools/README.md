# 파인아트 그룹상품 메인 이미지 생성기

네이버 스마트스토어 '그룹상품' 정사각(1000×1000) 메인 이미지를 **HTML/CSS → Playwright(헤드리스 Chromium)** 로 렌더링합니다. PIL/Pillow를 쓰지 않고 웹 조판으로 타이포·정렬 품질을 확보합니다.

## 컨셉 — 갤러리 라벨 (프리미엄 · 미니멀)
- 요소는 2개뿐: ① 은은한 스튜디오 배경(아이보리 `#F4F1EA` + 극소프트 그라데이션 + 미세 그레인) ② 사이즈 텍스트.
- 로고 없음 / 제품컷 없음 / 외곽선·라운드박스·드롭섀도 없음.
- 위계: `태그(규격 맥락)` → **큰 사이즈 숫자(주인공)** → `단위/세트명`. 얇은 헤어라인 1개만 디테일로.
- 서체: Pretendard(자체 호스팅, 한글+라틴). 저채도 아이보리/차콜 모노톤.

## 실행
```bash
cd tools
npm install                 # playwright, pretendard, noto-serif-kr
node render.js              # 11종 전체 렌더 → ../메인이미지_액자/
node render.js A2          # 단일 프리뷰
node render.js --montage   # 컨택트시트(_montage.png) 포함
```
> 렌더 환경에 사전설치된 Chromium 경로(`executablePath`)를 사용합니다. 다른 환경이면 `render.js`의 경로만 바꾸거나 `npx playwright install chromium` 후 제거하세요.

## 사이즈 11종
A4·A3·A2·A1(표준규격) / 500×500 · 600×600(정사각) / 550×800 · 500×700(세로형) / 포토테이블 SET A·B·C(탁상 세트).

## 새 사이즈 추가 / 문구 수정
`render.js`의 `ITEMS` 배열만 수정하면 됩니다. `{ id, tag, a, b, unit }`(치수형) 또는 `{ id, tag, word, unit }`(세트형).

## 출력
`../메인이미지_액자/<id>.png` — 2000×2000px(1000×1000 @2x, 스마트스토어 업로드용 고해상 마스터).
