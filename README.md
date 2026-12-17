# 바람상점

## 소개

바람상점은 교육용 쇼핑몰입니다. 상품 목록을 보고, 상품을 검색하고, 장바구니를 사용할 수 있습니다. 실제 결제는 하지 않으며 개인정보도 저장하지 않습니다.

## 파일 역할

| 파일 | 역할 |
| --- | --- |
| `README.md` | 프로젝트 소개와 준비, 실행, 테스트, 배포 방법을 안내합니다. |
| `.env.example` | 환경 변수 예시를 보여 줍니다. |
| `.github/copilot-instructions.md` | Copilot이 이 프로젝트에서 따를 작업 규칙을 안내합니다. |
| `.github/workflows/ci.yml` | GitHub Actions에서 테스트를 실행하고 GitHub Pages에 배포합니다. |
| `.gitignore` | `node_modules`와 `.env`를 Git에서 제외합니다. |
| `app.js` | 상품 목록, 검색, 장바구니 화면을 동작시킵니다. |
| `cart.js` | 장바구니 수량과 금액을 계산하고 검사합니다. |
| `docs/비밀값_점검표.md` | 저장소의 비밀값 점검 결과를 기록합니다. |
| `docs/장애보고서_v2.md` | v2 수량 입력 장애 사례와 조치를 기록합니다. |
| `images/ecobag.png` | 에코백 상품 이미지입니다. |
| `images/mug.png` | 머그컵 상품 이미지입니다. |
| `images/notebook.png` | 노트 상품 이미지입니다. |
| `index.html` | 쇼핑몰 페이지의 기본 구조를 담습니다. |
| `package.json` | 프로젝트 정보와 `start`, `test` 명령을 담습니다. |
| `products.json` | 상품 이름, 가격, 이미지 경로를 담습니다. |
| `search.js` | 상품명 검색을 처리합니다. |
| `storage.js` | 브라우저에 장바구니를 저장하고 다시 불러옵니다. |
| `style.css` | 쇼핑몰 화면의 모양을 정합니다. |
| `tests/cart.test.mjs` | 장바구니와 금액 계산을 검사합니다. |
| `tests/search.test.mjs` | 상품 검색을 검사합니다. |
| `tests/storage.test.mjs` | 장바구니 저장과 복원을 검사합니다. |

## 준비

- Windows
- VS Code
- Node.js 22 이상
- Git

## 실행

VS Code Copilot에게 다음과 같이 요청할 수 있습니다.

> 이 쇼핑몰을 내 컴퓨터에서 볼 수 있게 띄워 줘

또는 VS Code 터미널에서 다음 명령을 실행하고, 터미널에 표시된 로컬 서버 주소를 브라우저에서 여세요.

```powershell
npm start
```

`index.html`을 더블클릭해서 열지 마세요.

## 테스트

터미널에서 다음 명령을 실행합니다.

```powershell
npm test
```

PowerShell에서 실행이 막히면 다음 명령을 사용하세요.

```powershell
npm.cmd test
```

현재 테스트는 20개입니다.

## 배포

현재 저장소의 `.github/workflows/ci.yml`은 테스트가 성공하면 GitHub Pages에 배포합니다. `.github/workflows`에서 Azure Static Web Apps 배포 파일은 확인되지 않았습니다. 따라서 Azure 설정값은 다음과 같이 확인이 필요합니다.

- `app_location`: 확인 필요
- `output_location`: 확인 필요
- `skip_app_build`: 확인 필요

배포 주소: [https://rlawlgns0715.github.io/shop/](https://rlawlgns0715.github.io/shop/)

## 장애 사례

[장애보고서 v2](docs/장애보고서_v2.md)를 참고하세요.

## 한계

실제 결제, 회원 기능, 주문 접수 기능은 없습니다. 브라우저에 표시되는 합계는 보여 주기용입니다. 실제 서비스에서는 서버에서 금액을 다시 계산해야 합니다.
