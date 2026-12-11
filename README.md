# ○○ 마을을 구하라 — 4학년 2학기 과학 복습 모험

초등 4학년 2학기 과학 전 단원(밤하늘 관찰 · 생물과 환경 · 여러 가지 기체 · 기후변화와 우리 생활)을 문제로 복습하는 텍스트 모험 게임입니다. 학생이 크롬북에서 각자 플레이합니다. 반별 리더보드는 선택 기능입니다.

- **게임:** https://goranipark.github.io/science-trpg-4-2/
- **선생님 안내 · 반 링크 만들기:** https://goranipark.github.io/science-trpg-4-2/guide.html

선생님은 코드를 고치지 않고, 안내 페이지에서 마을 이름·반·번호·(선택) 리더보드 주소를 넣어 **우리 반 링크**를 만들어 쓰면 됩니다.

## 고쳐서 쓰고 싶을 때 (저장소 복사)
| 하고 싶은 일 | 파일 |
|---|---|
| 문항·해설·대사 고치기 | `scenario.js` (데이터만 있음, 원고는 `docs/scenario.md`) |
| 기본 마을 이름·반·번호·별명 목록 | `config.js` (반 링크 `?s=`가 있으면 링크 값이 우선) |
| 리더보드 서버 | `gas/Code.gs` (설치는 `guide.html` 리더보드 항목) |
| 배경 그림 | `assets/bg/` (1920×1080 webp, 프롬프트는 `docs/design.md` 5장) |

- 고쳐서 올렸는데 학생 화면이 그대로면 `index.html`의 `config.js?v=`·`scenario.js?v=` 숫자를 하나 올립니다.
- 장별 문항 수를 바꾸면 이미 나눠 준 이어하기 코드는 쓸 수 없게 됩니다. 수업 사이에 고치세요.

## 테스트 모드
반 링크를 만들 때 테스트 단어를 넣으면 **선생님 미리보기 링크**(`…&debug=단어`)가 함께 나옵니다. 정답 ★ 표시, 장면 이동, 주사위 고정, 엔딩 미리 보기가 열리고 기록은 저장되지 않습니다.

## 사용 범위
비영리 교육용으로 자유롭게 쓰고 고칠 수 있습니다 — [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ko). 그림은 AI(Google Gemini)로 생성했습니다. 만든 사람: 고라니쌤

## 문서
- `docs/concept.md` 게임 규칙 · `docs/scenario.md` 장면·문항 원고 · `docs/design.md` 화면 · `docs/decisions.md` 검토 결정 (다른 문서와 다르면 이 문서가 우선)

순수 HTML/CSS/JS로 만들었고, 빌드 없이 GitHub Pages로 바로 배포됩니다.
