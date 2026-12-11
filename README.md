# 황지 마을을 구하라 — 4-2 과학 복습 TRPG

초등 4학년 2학기 과학 전 단원(밤하늘·생태계·기체·기후 변화)을 복습하는 텍스트 모험 게임입니다.
학생이 크롬북에서 각자 플레이하고, 결과는 반별 리더보드에 올라갑니다.

**학생 접속 주소:** https://goranipark.github.io/science-trpg-4-2/

## 선생님이 고치는 곳
| 하고 싶은 일 | 파일 |
|---|---|
| 문항·해설·대사 고치기 | `scenario.js` (데이터만 있음, 원고는 `docs/scenario.md`) |
| 마을 이름, 반 코드, 번호 범위, 별명 목록 | `config.js` |
| 리더보드 연결 | `docs/GAS-설정안내.md`를 따라 배포한 뒤 `config.js`의 `gasUrl`에 주소 넣기 |
| 배경 그림 바꾸기 | `assets/bg/` (1920×1080 webp, 300KB 이하, 프롬프트는 `docs/design.md` 5장) |

- 고쳐서 올렸는데 학생 화면이 그대로면: 최대 10분 기다리거나, `index.html`의 `config.js?v=1`·`scenario.js?v=1` 숫자를 하나 올려 다시 올립니다.
- 반 코드나 장별 문항 수를 바꾸면 이미 나눠 준 이어하기 코드는 쓸 수 없게 됩니다. 수업 사이에 고치세요.

## 테스트 모드
주소 끝에 `?debug=교사단어`를 붙이면 정답 ★ 표시, 장면 이동, 주사위 고정, 엔딩 미리 보기가 열립니다. 이 모드의 기록은 리더보드에 올라가지 않습니다.
교사 단어를 바꾸려면 `config.js`의 `debugHash` 설명을 보세요.

## 문서
- `docs/concept.md` 게임 규칙 · `docs/scenario.md` 장면·문항 원고 · `docs/design.md` 화면 · `docs/decisions.md` 검토 결정 (다른 문서와 다르면 이 문서가 우선)

순수 HTML/CSS/JS로 만들었고, 빌드 없이 GitHub Pages로 바로 배포됩니다.
