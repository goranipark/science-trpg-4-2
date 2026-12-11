# design.md — 화면·시각 설계

> 애셋 최소화 원칙: **배경 6장 + 작은 그림 9장(보스 4·퐁·크리스털 4, `assets/img/`) + 이모지**. 나머지는 모두 CSS로 처리. 그림을 못 불러오면 이모지로 대신 나온다.

---

## 1. 화면 기준

- 크롬북 가로 1366×768 기준, 최소 1024×600까지 깨지지 않게
- 스크롤 없는 한 화면 구성
- 본문 글자 20px 이상, 선택지 버튼 22px · 높이 56px 이상 (4학년 가독성)
- 폰트: Pretendard 또는 Noto Sans KR (CDN), 제목·이름·결과 문구는 명조 Hahmlet(구글 폰트, 600·700). 본문은 Pretendard

---

## 2. 장면 화면 레이아웃

```
┌──────────────────────────────────────────────┐
│ ❤️❤️❤️❤️❤️   🌱 42%   📒×3   💎💎○○   [≡]   │ ← 상단 HUD (반투명 띠)
│                                              │
│            (장별 배경 이미지, 전체 화면)          │
│                                              │
│   ┌──────────────────────────────────────┐   │
│   │ 💧 퐁                                 │   │ ← 대화창 (하단 40%)
│   │ 오늘 저녁 오른쪽이 반만 밝은 반달이…      │   │    반투명 흰 배경, 둥근 모서리
│   └──────────────────────────────────────┘   │
│   [ 보름달 ]   [ 그믐달 ]   [ 초승달 ]  [📒힌트] │ ← 선택지 버튼
└──────────────────────────────────────────────┘
```
- 텍스트는 타자 효과(글자당 30ms), 화면 클릭 시 즉시 전체 표시
- 판정 결과: 정답 → 초록 테두리 + ✨, 오답 → 빨간 테두리 + 해설 카드 → 🎲 버튼

### 주사위 연출
- 화면 중앙에 큰 🎲 → 0.8초 동안 숫자 1~6 빠르게 변경 → 결과 숫자 크게 표시
- 4 이상 "아슬아슬 성공!" (노랑), 3 이하 "실패… ❤️ −1" (회색)

### 보스전
- 배경 위 중앙에 보스 이모지 크게(160px) + 위에 HP 바
- 정답 시 보스가 흔들리는 애니메이션 + 🎲 데미지 숫자 튀어나옴

---

## 3. 허브 맵

```
        🌙 밤하늘 언덕          ⭐ 크리스털 획득 시 지역에 체크 + 빛남
              \
   🌿 생태 숲 — 💧 {마을} 연못 — 💨 기체 연구소
              |
        🌊 바닷가 마을 🔒      ← 3개 모으기 전엔 잠금 + 회색
```
- 배경 이미지(지도) 위에 지역 버튼을 절대 위치로 배치
- 지역 버튼: 이모지 + 이름, 클리어 시 💎 표시

---

## 4. 색상

| 용도 | 색 |
|---|---|
| 기본 대화창 | `rgba(255,255,255,0.92)`, 글자 `#1f2937` |
| 정답 | `#22c55e` |
| 오답 | `#ef4444` |
| 주사위 성공 | `#facc15` |
| HUD 띠 | `rgba(15,23,42,0.6)`, 글자 흰색 |
| 장별 포인트색 | 1장 `#6366f1` · 2장 `#16a34a` · 3장 `#0ea5e9` · 4장 `#0891b2` |

---

## 5. 배경 6장 (이미지 생성 AI용 프롬프트)

공통 꼬리말 (모든 프롬프트 끝에 붙임):
> `children's storybook illustration, soft watercolor style, warm and friendly, full-bleed scene that fills the entire frame edge to edge, no border, no frame, no blank paper or empty areas, the lower third shows calm simple ground with little detail, no text, no letters, no labels, no characters, 16:9`

> 처음 꼬리말의 `empty lower third for dialogue box`는 쓰지 않는다. 이미지 AI가 아래 1/3에 **빈 종이 띠**를 그려 넣는다. (2026-12 Gemini Nano Banana Pro로 제작하며 확인)
> 마음에 드는 시안에 빈 띠만 있으면: 그 시안을 참고 이미지로 넣고 "구도·색·화풍은 그대로, 아래 빈 띠만 장면이 이어지게 다시 그려 줘"라고 하면 된다 (3장·4장·엔딩을 이렇게 만듦).

| 파일명 | 장면 | 프롬프트 |
|---|---|---|
| `bg_hub.webp` | 허브 지도 | `top-down fantasy village map, small pond in the center, a hill with an observatory to the north, a dense forest to the west, a small science lab building to the east, a seaside village to the south` |
| `bg_ch1.webp` | 밤하늘 언덕 | `a grassy hilltop at night with a small domed observatory, large bright moon, starry sky, northern constellations faintly visible` |
| `bg_ch2.webp` | 생태 숲 | `a lush forest path with tall oak trees, mushrooms on a fallen log, a small pond with reeds, sunlight through leaves` |
| `bg_ch3.webp` | 기체 연구소 | `inside a cozy science lab, glass jars and beakers on shelves, colorful balloons tied near the ceiling, gas cylinders in the corner` |
| `bg_ch4.webp` | 바닷가 마을 | `a low seaside village with water reaching the streets, a wide mudflat with small crabs on one side, kelp forest visible under clear water, gray hazy sky, dramatic but not scary` |
| `bg_end.webp` | 엔딩 | `the same village pond from close up, clear blue water, green trees, migrating birds returning, bright hopeful morning` |

- 엔딩 3종은 `bg_end.webp` 하나에 CSS 필터로 구분
  - 80% 이상: 원본
  - 50~79%: `saturate(0.7) brightness(0.95)`
  - 50% 미만: `saturate(0.35) brightness(0.85)` + 빗방울 CSS 애니메이션
- 용량: 각 300KB 이하 webp (크롬북 동시 접속 고려)

---

## 6. 이모지 배정

| 대상 | 이모지 |
|---|---|
| 퐁 (안내 정령) | 💧 |
| 문지기 부엉이 | 🦉 |
| 먹구름 괴물 | 👾 (또는 ☁️ + 어두운 필터) |
| 쓰레기 골렘 | 🗑️ |
| 기계 골렘 | 🤖 |
| 기후 위기 드래곤 | 🐉 |
| 촌장 | 👴 |
| 직업 | 🔭 🌿 🧪 🌍 |
