// =============================================================
// scenario.js — 「○○ 마을을 구하라」 장면·문항 데이터
// -------------------------------------------------------------
// ※ 이 파일에는 데이터만 둔다. 문항을 바꾸려면 이 파일만 고치면 된다.
// ※ 원본 원고: docs/scenario.md (v2, 교사용 지도서 대조 완료)
//
// [글자 치환]
//   {별명}  → 학생 자동 별명 (예: 용감한 수달)
//   {마을}  → config.js 의 townName (예: 샘골). 반 링크(?s=)로 바뀐다
//   {약한장} → 엔딩에서 정답 비율이 가장 낮은 장 이름
//   **글자** → 굵은 글씨로 표시
//
// [장면 종류 kind]
//   narration : 대사만 보여 주고 다음으로
//   job       : 직업 선택 (프롤로그)
//   check     : 판정 문항 1개 (10점)
//   branch    : 갈림길 (A/B 루트)
//   decision  : 정답 없는 결정 (record 문구가 엔딩에 들어감)
//   boss      : 관문 보스전 (questions 배열, 문항마다 10점)
//
// [문항 type]
//   choice : 보기 중 하나. answer = 정답 보기 번호(0부터)
//   multi  : 모두 고르기. answer = 정답 보기 번호 배열, 전부 맞아야 정답
//   order  : 순서 맞추기. options 를 정답 순서대로 적고 answer = [0,1,2,...]
//   ※ choice·multi 보기 순서는 게임에서 섞는다. 그래서 정답을 맨 앞에 적어 둔다.
//
// [next 특수값]
//   "@hub"    → 허브 맵으로
//   "@clear"  → 장 클리어 (크리스털 획득 화면)
//   "@ending" → 엔딩
// =============================================================

const SCENARIO = {

  // ---------- 말하는 인물 (이모지) ----------
  speakers: {
    "퐁": "💧",
    "문지기 부엉이": "🦉",
    "촌장": "👴"
  },
  // 대화창 왼쪽 위에 띄우는 초상화 (없으면 이모지만)
  portraits: {
    "퐁": "assets/img/pong.webp"
  },

  // ---------- 직업 (프롤로그 선택) ----------
  // bonusChapter: 그 장에 들어갈 때 탐사 노트 +1
  jobs: [
    { id: "astro", emoji: "🔭", name: "천문 탐험가", bonusChapter: 1 },
    { id: "eco",   emoji: "🌿", name: "생태 탐험가", bonusChapter: 2 },
    { id: "gas",   emoji: "🧪", name: "기체 탐험가", bonusChapter: 3 },
    { id: "climate", emoji: "🌍", name: "기후 탐험가", bonusChapter: 4 }
  ],

  // ---------- 장 정보 ----------
  // start: 허브에서 들어갈 때 첫 장면
  // jobLine: 직업이 이 장과 맞으면 첫 장면 앞에 퐁이 하는 한 줄
  // hubPos: 허브 지도 위 버튼 위치 (% 단위)
  chapters: {
    1: {
      title: "밤하늘 언덕", emoji: "🌙", crystal: "달의 크리스털", gem: "assets/img/gem1.webp",
      color: "#3e4a8f", bg: "assets/bg/bg_ch1.webp",
      start: "1-1", hubPos: { x: 50, y: 18 },
      jobLine: "천문 탐험가인 너라면 이 정도는 쉽지!",
      clearText: "🎉 달의 크리스털 획득!"
    },
    2: {
      title: "생태 숲", emoji: "🌿", crystal: "숲의 크리스털", gem: "assets/img/gem2.webp",
      color: "#3b7d45", bg: "assets/bg/bg_ch2.webp",
      start: "2-1", hubPos: { x: 18, y: 50 },
      jobLine: "생태 탐험가인 너라면 이 정도는 쉽지!",
      clearText: "🎉 숲의 크리스털 획득!"
    },
    3: {
      title: "기체 연구소", emoji: "💨", crystal: "바람의 크리스털", gem: "assets/img/gem3.webp",
      color: "#2f6aa8", bg: "assets/bg/bg_ch3.webp",
      start: "3-1", hubPos: { x: 82, y: 50 },
      jobLine: "기체 탐험가인 너라면 이 정도는 쉽지!",
      clearText: "🎉 바람의 크리스털 획득!"
    },
    4: {
      title: "바닷가 마을", emoji: "🌊", crystal: "기후의 크리스털", gem: "assets/img/gem4.webp",
      color: "#2c6e7a", bg: "assets/bg/bg_ch4.webp",
      start: "4-0", hubPos: { x: 50, y: 82 },
      jobLine: "기후 탐험가인 너라면 이 정도는 쉽지!",
      clearText: "🎉 기후의 크리스털 획득!",
      finale: true   // 1~3장을 모두 클리어해야 열림
    }
  },

  // ---------- 허브 (연못) ----------
  // lines: 허브에서 퐁이 하는 안내 (크리스털 개수에 따라). {n} = 모은 개수
  hub: {
    title: "{마을} 연못", emoji: "💧", bg: "assets/bg/bg_hub.webp",
    pos: { x: 50, y: 50 },
    lines: {
      start:   "지도에서 가고 싶은 곳을 골라! 세 곳의 크리스털을 모으면 바닷가 마을로 가는 길이 열릴 거야.",
      some:    "크리스털 {n}개를 모았어! 아직 가 보지 않은 곳으로 떠나 보자.",
      unlock:  "크리스털 세 개가 모였어! 🌊 바닷가 마을로 가는 길이 열렸어!",
      locked:  "바닷가 마을은 크리스털 세 개를 모아야 갈 수 있어.",
      cleared: "그곳의 크리스털은 이미 찾았어! 다른 곳으로 가 보자."
    }
  },

  // ---------- 보스전 안내 (화면 문구) ----------
  // {보스:이} = 보스 이름 + 이/가, {보스:을} = 보스 이름 + 을/를 (받침에 맞게 자동)
  bossLines: {
    explore:    "{보스:와} 맞서기 전에, 안 가 본 길도 둘러보자! 맞히면 ❤️를 1개 얻을 수 있어. (점수는 없어)",
    exploreEnd: "다른 길까지 다 둘러봤어! 이제 {보스:와} 맞서자.",
    bonus:      "{보스:이} 아직 버티고 있어! 보너스 문제를 맞히면 ❤️를 1개 되찾을 수 있어. (점수는 없어)",
    bonusOk:    "✨ 정답! ❤️ +1",
    bonusFull:  "✨ 정답! 체력이 이미 가득해!",
    bonusBad:   "아쉬워! 해설을 읽어 보자",
    finalBlow:  "⚔️ 최후의 일격!",
    counter:    "{보스:이} 반격했어! ❤️ −1",
    combo:      "🔥 {n}연속 정답! 콤보 보너스 📒 +1",
    comboFull:  "🔥 {n}연속 정답! (탐사 노트가 가득해)",
    revive:     "앗, 체력이 다 떨어졌어! 💧 부활 퀴즈 기회! 앞에서 틀렸던 문제를 맞히면 ❤️ 1개로 여기서 다시 일어날 수 있어. (점수 −30)",
    reviveOk:   "💧 부활 성공! ❤️ 1개로 다시 출발! (점수 −30)",
    reviveBad:  "아쉽다! 부활하지 못했어",
    fallChapter:   "앗, 체력이 다 떨어졌어! 💧 {장} 입구로 돌아가서 다시 해 보자. 이 장에서 얻은 점수는 사라지지만, 다른 크리스털은 그대로야.",
    fallChallenge: "앗, 체력이 다 떨어졌어! ⭐ 도전 모드는 처음부터 다시 시작해야 해. 이번엔 더 멀리 가 보자!",
    defeat:     "{보스:을} 물리쳤어!"
  },

  // ---------- 장면 ----------
  scenes: {

    // ===================== 프롤로그 =====================
    "P-1": {
      chapter: 0, kind: "narration", speaker: "퐁",
      text: "안녕! 나는 {마을} 연못을 지키는 물방울 정령 퐁이야. 요즘 연못이 자꾸 말라 가고, 여름엔 폭염이, 겨울엔 갑작스러운 한파가 찾아와. 마을을 되살리려면 네 개의 과학 크리스털이 필요해. 같이 찾아 줄래?",
      next: "P-2"
    },
    "P-2": {
      chapter: 0, kind: "job", speaker: "퐁",
      text: "어떤 탐험가가 될래?",
      next: "P-3"
    },
    "P-3": {
      chapter: 0, kind: "narration", speaker: "퐁",
      text: "좋아, {별명} 탐험가! 지도에서 가고 싶은 곳을 골라. 세 곳의 크리스털을 모으면 바닷가 마을로 가는 길이 열릴 거야.",
      next: "@hub"
    },

    // ===================== 1장 밤하늘 언덕 =====================
    "1-1": {
      chapter: 1, kind: "check", speaker: "퐁", place: "천문대 문 앞",
      text: "언덕 꼭대기 천문대에 도착했어. 망원경으로 달을 보니 어둡게 보이는 넓은 곳이 있어. 문지기 부엉이가 묻는다. \"저 어두운 곳의 이름은?\"",
      question: {
        type: "choice",
        options: ["달의 바다", "물이 가득한 호수", "구름의 그림자"],
        answer: 0,
        explain: "달의 표면에서 어둡게 보이는 곳을 달의 바다라고 해. 이름만 바다이고 물은 없어."
      },
      basis: "4과13-01",
      next: "1-2"
    },
    "1-2": {
      chapter: 1, kind: "branch", speaker: "퐁",
      text: "천문대 안에 길이 두 갈래야.",
      options: [
        { label: "🔭 망원경 방 (달 탐사)", route: "A", next: "1-A1" },
        { label: "⭐ 옥상 별빛 길 (북쪽 하늘)", route: "B", next: "1-B1" }
      ]
    },

    // --- 1장 A 루트: 망원경 방 ---
    "1-A1": {
      chapter: 1, kind: "check", speaker: "퐁", place: "망원경 방",
      text: "망원경을 더 확대하니 달 표면에 크고 작은 구덩이가 잔뜩 있어서 울퉁불퉁해.",
      question: {
        type: "choice",
        options: ["충돌 구덩이", "개미굴", "강물이 파 놓은 웅덩이"],
        answer: 0,
        explain: "달의 표면에는 크고 작은 충돌 구덩이가 많아서 울퉁불퉁해."
      },
      basis: "4과13-01",
      next: "1-A2"
    },
    "1-A2": {
      chapter: 1, kind: "check", speaker: "퐁", place: "망원경 방",
      text: "음력 7일~8일 무렵, 오른쪽이 반만 밝은 상현달이 떴어. 음력 15일 무렵에는 어떤 달이 보일까?",
      question: {
        type: "choice",
        options: ["보름달", "그믐달", "초승달"],
        answer: 0,
        explain: "상현달 다음에는 둥근 보름달이 보여."
      },
      basis: "4과13-01",
      next: "1-A3"
    },
    "1-A3": {
      chapter: 1, kind: "check", speaker: "퐁", place: "잠긴 금고",
      text: "금고에 달 그림 카드 다섯 장이 붙어 있어. 여러 날 동안 달의 모양이 바뀌는 순서대로 누르면 열린대!",
      question: {
        type: "order",
        options: ["초승달", "상현달", "보름달", "하현달", "그믐달"],
        answer: [0, 1, 2, 3, 4],
        explain: "달의 모양은 초승달 → 상현달 → 보름달 → 하현달 → 그믐달 순서로 바뀌고, 약 30일 주기로 반복돼."
      },
      basis: "4과13-01",
      next: "1-X"
    },

    // --- 1장 B 루트: 옥상 별빛 길 ---
    "1-B1": {
      chapter: 1, kind: "check", speaker: "퐁", place: "옥상 별빛 길",
      text: "북쪽 하늘에 국자 모양으로 늘어선 별 일곱 개가 보여.",
      question: {
        type: "choice",
        options: ["북두칠성", "카시오페이아자리", "작은곰자리"],
        answer: 0,
        explain: "큰곰자리의 꼬리 쪽에 있는 국자 모양의 별 일곱 개를 북두칠성이라고 해."
      },
      basis: "4과13-03",
      next: "1-B2"
    },
    "1-B2": {
      chapter: 1, kind: "check", speaker: "퐁", place: "옥상 별빛 길",
      text: "북두칠성 국자 끝 두 별 사이 거리를 5배 이어 가면 북극성이 있어. 옛날 사람들은 북극성을 보고 무엇을 알아냈을까?",
      question: {
        type: "choice",
        options: ["북쪽 방향", "내일 날씨", "지금 시각"],
        answer: 0,
        explain: "북극성은 북쪽 하늘에 있어서, 옛날 사람들은 북극성을 보고 북쪽을 알아냈어."
      },
      basis: "4과13-03",
      next: "1-B3"
    },
    "1-B3": {
      chapter: 1, kind: "check", speaker: "퐁", place: "옥상 별빛 길",
      text: "북극성 근처에 알파벳 엠(M) 자 또는 더블유(W) 자 모양의 별자리가 있어.",
      question: {
        type: "choice",
        options: ["카시오페이아자리", "북두칠성", "큰곰자리"],
        answer: 0,
        explain: "카시오페이아자리는 M 자나 W 자 모양처럼 보여. 이 별자리로도 북극성을 찾을 수 있어."
      },
      basis: "4과13-03",
      next: "1-X"
    },

    // --- 1장 관문: 먹구름 괴물 ---
    "1-X": {
      chapter: 1, kind: "boss", speaker: "퐁", place: "관문",
      boss: { name: "먹구름 괴물", emoji: "👾", img: "assets/img/boss1.webp", hp: 100 },
      text: "먹구름 괴물이 밤하늘을 가리고 있어! 문제를 맞힐 때마다 공격할 수 있어.",
      questions: [
        {
          id: "1-X1",
          text: "태양계에서 유일하게 스스로 빛을 내는 천체는?",
          type: "choice",
          options: ["태양", "지구", "달"],
          answer: 0,
          explain: "태양은 태양계의 중심에 있고, 태양계에서 유일하게 스스로 빛을 내. 별은 태양처럼 스스로 빛을 내는 천체야.",
          basis: "4과13-02, 4과13-03"
        },
        {
          id: "1-X2",
          text: "표면이 단단한 땅으로 이루어진 행성은?",
          type: "choice",
          options: ["화성", "목성", "토성"],
          answer: 0,
          explain: "수성, 금성, 지구, 화성은 표면이 단단한 땅으로 이루어져 있어. 목성, 토성 같은 행성은 그렇지 않아.",
          basis: "4과13-02"
        },
        {
          id: "1-X3",
          text: "달의 모양 변화가 반복되는 주기는 약?",
          type: "choice",
          options: ["30일", "15일", "1년"],
          answer: 0,
          explain: "달의 모양 변화는 약 30일 주기로 반복돼.",
          basis: "4과13-01"
        }
      ],
      next: "@clear"
    },

    // ===================== 2장 생태 숲 =====================
    "2-1": {
      chapter: 2, kind: "check", speaker: "퐁", place: "숲 입구 표지판",
      text: "\"이 숲 생태계의 **생물 요소**를 모두 고르시오.\"",
      question: {
        type: "multi",
        options: ["다람쥐", "버섯", "상수리나무", "햇빛", "공기", "흙"],
        answer: [0, 1, 2],
        explain: "동물, 식물처럼 살아 있는 것은 생물 요소, 햇빛·물·흙·공기는 비생물 요소야."
      },
      basis: "4과14-01",
      next: "2-2"
    },
    "2-2": {
      chapter: 2, kind: "branch", speaker: "퐁",
      text: "어느 길로 갈까?",   // 원고에 대사가 없어 넣은 안내 문구
      options: [
        { label: "🍄 숲속 오솔길", route: "A", next: "2-A1" },
        { label: "🏞️ 강가 길", route: "B", next: "2-B1" }
      ]
    },

    // --- 2장 A 루트: 숲속 오솔길 ---
    "2-A1": {
      chapter: 2, kind: "check", speaker: "퐁", place: "숲속 오솔길",
      text: "쓰러진 나무에 버섯이 잔뜩 자라 나무를 조금씩 분해하고 있어. 버섯 같은 생물을 뭐라고 할까?",
      question: {
        type: "choice",
        options: ["분해자", "생산자", "소비자"],
        answer: 0,
        explain: "버섯, 곰팡이, 일부 세균 같은 분해자는 주로 죽은 생물체나 배출물을 분해해 양분을 얻어."
      },
      basis: "4과14-01",
      next: "2-A2"
    },
    "2-A2": {
      chapter: 2, kind: "check", speaker: "퐁", place: "숲속 오솔길",
      text: "동료를 한 명 데려갈 수 있어. 햇빛 등을 이용해 **스스로 양분을 만드는** 동료는?",
      question: {
        type: "choice",
        options: ["상수리나무", "토끼", "곰팡이"],
        answer: 0,
        explain: "식물과 같은 생산자는 햇빛 등을 이용해 스스로 양분을 만들어."
      },
      basis: "4과14-01",
      next: "2-A3"
    },
    "2-A3": {
      chapter: 2, kind: "check", speaker: "퐁", place: "숲속 오솔길",
      text: "다리 위 수수께끼 판: 풀 → 메뚜기 → 개구리 → ( ? ) → 매",
      question: {
        type: "choice",
        options: ["뱀", "토끼", "메뚜기"],
        answer: 0,
        explain: "개구리를 먹고 매에게 먹히는 동물은 뱀이야. 생물의 먹고 먹히는 관계가 사슬처럼 이어진 것을 먹이사슬이라고 해."
      },
      basis: "4과14-02",
      next: "2-X"
    },

    // --- 2장 B 루트: 강가 길 ---
    "2-B1": {
      chapter: 2, kind: "check", speaker: "퐁", place: "강가 길",
      text: "강 생태계에 도착했어. 다음 중 **비생물 요소**는?",
      question: {
        type: "choice",
        options: ["물", "붕어", "다슬기"],
        answer: 0,
        explain: "물은 살아 있지 않은 비생물 요소야. 붕어와 다슬기는 생물 요소야."
      },
      basis: "4과14-01",
      next: "2-B2"
    },
    "2-B2": {
      chapter: 2, kind: "check", speaker: "퐁", place: "강가 길",
      text: "강가 생물들의 먹이사슬 여러 개가 그물처럼 복잡하게 얽혀 있어. 이것을 뭐라고 할까?",
      question: {
        type: "choice",
        options: ["먹이그물", "먹이사슬", "생태통로"],
        answer: 0,
        explain: "여러 먹이사슬이 그물처럼 얽힌 것을 먹이그물이라고 해."
      },
      basis: "4과14-02",
      next: "2-B3"
    },
    "2-B3": {
      chapter: 2, kind: "check", speaker: "퐁", place: "강가 길",
      text: "강을 건너는 큰 도로 때문에 동물들이 반대편으로 갈 수 없대. 동물이 이동할 수 있게 만드는 길은?",
      question: {
        type: "choice",
        options: ["생태통로", "자전거 도로", "지하철"],
        answer: 0,
        explain: "생태계 보전을 위해 국가나 사회에서는 동물이 이동할 수 있도록 생태통로를 만들기도 해."
      },
      basis: "4과14-03",
      next: "2-X"
    },

    // --- 2장 관문: 쓰레기 골렘 ---
    "2-X": {
      chapter: 2, kind: "boss", speaker: "퐁", place: "관문",
      boss: { name: "쓰레기 골렘", emoji: "🗑️", img: "assets/img/boss2.webp", hp: 100 },
      text: "숲 끝에 쓰레기로 뭉친 골렘이 길을 막고 있어!",
      questions: [
        {
          id: "2-X1",
          text: "생물 요소를 생산자·소비자·분해자로 나누는 기준은?",
          type: "choice",
          options: ["양분을 얻는 방법", "몸의 크기", "사는 장소"],
          answer: 0,
          explain: "스스로 양분을 만드는지(생산자), 다른 생물을 먹는지(소비자), 죽은 생물체나 배출물을 분해하는지(분해자)에 따라 나눠.",
          basis: "4과14-01"
        },
        {
          id: "2-X2",
          text: "공장 폐수가 강으로 흘러들면 생기는 오염은?",
          type: "choice",
          options: ["수질오염", "대기오염", "토양오염"],
          answer: 0,
          explain: "물이 오염되는 것을 수질오염이라고 해. 물속 생물이 살기 어려워져.",
          basis: "4과14-03"
        },
        {
          id: "2-X3",
          text: "생태계를 보전하는 행동이 **아닌** 것은?",
          type: "choice",
          options: ["일회용품을 많이 쓴다", "쓰레기를 분리해서 버린다", "가까운 거리는 걸어간다"],
          answer: 0,
          explain: "일회용품을 많이 쓰면 쓰레기가 늘어 생태계가 오염돼.",
          basis: "4과14-03"
        }
      ],
      next: "@clear"
    },

    // ===================== 3장 기체 연구소 =====================
    "3-1": {
      chapter: 3, kind: "check", speaker: "퐁", place: "연구소 입구 저울",
      text: "입구의 저울 문제: 바람 빠진 농구공에 공기를 팽팽하게 더 넣으면 농구공의 무게는?",
      question: {
        type: "choice",
        options: ["늘어난다", "변화가 없다", "줄어든다"],
        answer: 0,
        explain: "보이지 않는 기체도 무게가 있어. 공기를 더 넣으면 그만큼 무게가 늘어나."
      },
      basis: "4과15-01",
      next: "3-2"
    },
    "3-2": {
      chapter: 3, kind: "branch", speaker: "퐁",
      text: "어느 길로 갈까?",   // 원고에 대사가 없어 넣은 안내 문구
      options: [
        { label: "🔥 실험실", route: "A", next: "3-A1" },
        { label: "🎈 기체 창고", route: "B", next: "3-B1" }
      ]
    },

    // --- 3장 A 루트: 실험실 ---
    "3-A1": {
      chapter: 3, kind: "check", speaker: "퐁", place: "실험실",
      text: "실험실 난로의 불이 약해지고 있어. 불이 잘 타도록 돕는 성질이 있는 기체는?",
      question: {
        type: "choice",
        options: ["산소", "이산화 탄소", "헬륨"],
        answer: 0,
        explain: "산소는 다른 물질이 타는 것을 돕는 성질이 있어. 우리가 숨을 쉬는 데도 필요해."
      },
      basis: "4과15-03",
      next: "3-A2"
    },
    "3-A2": {
      chapter: 3, kind: "check", speaker: "퐁", place: "실험실",
      text: "앗, 실험대에 불이 붙었어! 공기를 차단해 불을 끄는 소화기에 이용되는 기체는?",
      question: {
        type: "choice",
        options: ["이산화 탄소", "산소", "헬륨"],
        answer: 0,
        explain: "이산화 탄소는 불이 났을 때 공기를 차단해 불을 끄는 소화기에 이용돼."
      },
      basis: "4과15-03",
      next: "3-A3"
    },
    "3-A3": {
      chapter: 3, kind: "check", speaker: "퐁", place: "실험실",
      text: "불을 끄고 나서 마신 탄산음료가 톡 쏘아! 탄산음료 속에 녹아 있는 기체는?",
      question: {
        type: "choice",
        options: ["이산화 탄소", "질소", "수소"],
        answer: 0,
        explain: "이산화 탄소는 탄산음료 속에 녹아 있어 톡 쏘는 느낌을 내."
      },
      basis: "4과15-03",
      next: "3-X"
    },

    // --- 3장 B 루트: 기체 창고 ---
    "3-B1": {
      chapter: 3, kind: "check", speaker: "퐁", place: "기체 창고",
      text: "창고 천장 구멍으로 쪽지를 날려 보내야 해. 공기보다 위로 뜨는 성질이 있어 풍선에 넣는 기체는?",
      question: {
        type: "choice",
        options: ["헬륨", "이산화 탄소", "산소"],
        answer: 0,
        explain: "헬륨은 공기보다 위로 뜨는 성질이 있어 풍선이나 비행선을 띄우는 데 이용돼."
      },
      basis: "4과15-03",
      next: "3-B2"
    },
    "3-B2": {
      chapter: 3, kind: "check", speaker: "퐁", place: "기체 창고",
      text: "창고에 과자 봉지가 빵빵하게 쌓여 있어. 과자를 보존하려고 봉지에 넣는 기체는?",
      question: {
        type: "choice",
        options: ["질소", "산소", "수소"],
        answer: 0,
        explain: "질소는 식품을 포장할 때 함께 넣어 식품을 보존하고 신선하게 유지해."
      },
      basis: "4과15-03",
      next: "3-B3"
    },
    "3-B3": {
      chapter: 3, kind: "check", speaker: "퐁", place: "기체 창고",
      text: "창고 밖에 미래형 자동차가 서 있어. 친환경 연료로 이용되는 기체는?",
      question: {
        type: "choice",
        options: ["수소", "질소", "헬륨"],
        answer: 0,
        explain: "수소는 친환경 연료로 이용돼. 수소 자동차, 수소 연료 전지 드론 등에 쓰여."
      },
      basis: "4과15-03",
      next: "3-X"
    },

    // --- 3장 관문: 찌그러진 기계 골렘 ---
    "3-X": {
      chapter: 3, kind: "boss", speaker: "퐁", place: "관문",
      boss: { name: "찌그러진 기계 골렘", emoji: "🤖", img: "assets/img/boss3.webp", hp: 100 },
      text: "온도와 압력으로 움직이는 기계 골렘이 나타났어!",
      questions: [
        {
          id: "3-X1",
          text: "찌그러진 탁구공을 뜨거운 물에 넣으면?",
          type: "choice",
          options: ["펴진다", "더 찌그러진다", "그대로다"],
          answer: 0,
          explain: "온도가 높아지면 탁구공 속 기체의 부피가 커져서 찌그러진 부분이 펴져.",
          basis: "4과15-02"
        },
        {
          id: "3-X2",
          text: "높은 산 정상에 올라가면 과자 봉지는?",
          type: "choice",
          options: ["부풀어 오른다", "쪼그라든다", "그대로다"],
          answer: 0,
          explain: "높은 산 정상은 산 아래보다 압력이 낮아서 과자 봉지 속 기체의 부피가 커져.",
          basis: "4과15-02"
        },
        {
          id: "3-X3",
          text: "공기를 넣고 마개로 막은 주사기의 피스톤을 누르면 주사기 속 공기의 부피는?",
          type: "choice",
          options: ["작아진다", "커진다", "그대로다"],
          answer: 0,
          explain: "압력을 가하면 기체의 부피가 작아져.",
          basis: "4과15-02"
        }
      ],
      next: "@clear"
    },

    // ===================== 4장 바닷가 마을 (최종장) =====================
    "4-0": {
      chapter: 4, kind: "narration", speaker: "퐁",
      text: "크리스털 세 개가 빛나며 바닷가 마을로 가는 길이 열렸어. 그런데 바닷물이 마을 앞까지 차올라 있어…",
      next: "4-1"
    },
    "4-1": {
      chapter: 4, kind: "check", speaker: "촌장", place: "바닷가 마을",
      text: "마을 촌장님: \"요즘 기온이 평년보다 매우 높은 날이 계속돼서 큰일이야.\" 이 기후변화 현상은?",
      question: {
        type: "choice",
        options: ["폭염", "한파", "폭설"],
        answer: 0,
        explain: "기온이 평년보다 매우 높은 것을 폭염이라고 해. 폭염, 한파, 홍수, 가뭄, 폭설이 잦아지는 것이 기후변화 현상의 예야."
      },
      basis: "4과16-01",
      next: "4-2"
    },
    "4-2": {
      chapter: 4, kind: "check", speaker: "촌장", place: "바닷가 마을",
      text: "촌장님: \"옛날에 비해 마을 생활이 많이 달라졌어.\" 기후변화와 관련 있는 인간의 활동은?",
      question: {
        type: "choice",
        options: ["공장에서 물건을 많이 만들고 자동차를 많이 탄다", "나무를 많이 심는다", "전기를 아껴 쓴다"],
        answer: 0,
        explain: "공장이 많아지고 물건을 많이 생산·소비하고, 숲을 훼손하는 등 인간의 활동이 기후변화와 관련되어 있어."
      },
      basis: "4과16-01",
      next: "4-3"
    },
    "4-3": {
      chapter: 4, kind: "branch", speaker: "퐁",
      text: "어느 길로 갈까?",   // 원고에 대사가 없어 넣은 안내 문구
      options: [
        { label: "🏝️ 해안 마을 실험실", route: "A", next: "4-A1" },
        { label: "🦀 갯벌과 바다 숲", route: "B", next: "4-B1" }
      ]
    },

    // --- 4장 A 루트: 해안 마을 실험실 ---
    "4-A1": {
      chapter: 4, kind: "check", speaker: "퐁", place: "해안 마을 실험실",
      text: "수조 속에 섬·집·나무 모형이 있어. 물을 한 컵, 두 컵 더 부을수록 모형은 어떻게 될까?",
      question: {
        type: "choice",
        options: ["더 많이 물에 잠긴다", "물 위로 떠오른다", "아무 변화가 없다"],
        answer: 0,
        explain: "해수면이 높아질수록 섬과 집, 나무가 더 많이 물에 잠겨. 사람과 동식물이 살 수 있는 땅이 줄어들어."
      },
      basis: "4과16-02",
      next: "4-A2"
    },
    "4-A2": {
      chapter: 4, kind: "check", speaker: "퐁", place: "해안 마을 실험실",
      text: "실제로 해수면이 높아지고 있는 까닭은 뭘까?",
      question: {
        type: "choice",
        options: ["육지의 빙하와 언 땅이 녹아서", "바닷물이 증발해서", "비가 오지 않아서"],
        answer: 0,
        explain: "기후변화로 육지의 빙하, 언 땅이 녹으면서 해수면이 상승하고 있어."
      },
      basis: "4과16-02",
      next: "4-A3"
    },
    "4-A3": {
      chapter: 4, kind: "decision", speaker: "퐁", place: "해안 마을 회의",
      text: "마을 사람들이 의견을 물어.",
      options: [
        { label: "🧱 바닷가에 둑을 더 높이 쌓자", record: "바닷가에 둑을 쌓고" },
        { label: "🚲 가까운 거리는 걷거나 자전거를 타자", record: "가까운 거리는 걷거나 자전거를 타고" }
      ],
      after: "좋은 생각이야! 기후변화에 대응하는 방법은 여러 가지가 있어.",
      next: "4-A4"
    },
    "4-A4": {
      chapter: 4, kind: "check", speaker: "퐁", place: "해안 마을 실험실",
      text: "생활 속에서 기후변화에 대응하는 행동을 골라 볼래?",
      question: {
        type: "choice",
        options: ["전기를 아껴 쓰고 일회용품을 적게 쓴다", "빈 방에 불을 켜 둔다", "가까운 곳도 자동차로 간다"],
        answer: 0,
        explain: "가까운 거리는 걷거나 자전거를 이용하고, 전기를 아껴 쓰며, 일회용품을 적게 쓰는 것이 기후변화에 대응하는 방법이야."
      },
      basis: "4과16-03",
      next: "4-5"
    },

    // --- 4장 B 루트: 갯벌과 바다 숲 ---
    "4-B1": {
      chapter: 4, kind: "check", speaker: "퐁", place: "갯벌과 바다 숲",
      text: "갯벌에 갔더니 바닷물이 예전보다 높이 차올라 있어. 갯벌의 식물에게 생길 일은?",
      question: {
        type: "choice",
        options: ["살아갈 공간이 줄어든다", "살아갈 공간이 넓어진다", "아무 변화가 없다"],
        answer: 0,
        explain: "해수면이 상승하면 갯벌의 식물이 살아갈 공간이 줄어들고, 급격한 변화에 적응하지 못한 생물은 멸종할 수도 있어."
      },
      basis: "4과16-02",
      next: "4-B2"
    },
    "4-B2": {
      chapter: 4, kind: "check", speaker: "퐁", place: "갯벌과 바다 숲",
      text: "바닷속에 미역, 다시마, 잘피가 숲처럼 모여 살고 있어. 이곳의 이름은?",
      question: {
        type: "choice",
        options: ["바다 숲", "갯벌", "사막"],
        answer: 0,
        explain: "미역, 다시마, 잘피 등이 모여 사는 곳을 바다 숲이라고 해. 다양한 바다 생물이 살아가는 터전이야."
      },
      basis: "4과16-03",
      next: "4-B3"
    },
    "4-B3": {
      chapter: 4, kind: "decision", speaker: "퐁", place: "갯벌 마을 회의",
      text: "마을 사람들이 의견을 물어.",   // 원고에 대사가 없어 4-A3 문구를 같이 씀
      options: [
        { label: "🌱 바다 숲에 해조류를 심자", record: "바다 숲을 가꾸고" },
        { label: "🏖️ 갯벌과 바닷가 쓰레기를 치우자", record: "갯벌 쓰레기를 치우고" }
      ],
      after: "좋은 생각이야! 기후변화에 대응하는 방법은 여러 가지가 있어.",
      next: "4-B4"
    },
    "4-B4": {
      chapter: 4, kind: "check", speaker: "퐁", place: "갯벌과 바다 숲",
      text: "바닷물의 온도가 계속 높아지면 바다 생물에게 생길 수 있는 일은?",
      question: {
        type: "choice",
        options: ["변화에 적응하지 못해 멸종 위기에 처한다", "모든 생물이 더 많아진다", "아무 영향이 없다"],
        answer: 0,
        explain: "바닷물의 온도가 높아지면 변화에 적응하지 못한 생물이 멸종 위기에 처하고 바다 생태계가 파괴될 수 있어."
      },
      basis: "4과16-02",
      next: "4-5"
    },

    // --- 4장 공통 결정 ---
    "4-5": {
      chapter: 4, kind: "decision", speaker: "퐁", place: "마을 대회의",
      text: "드래곤과 싸우기 전, 마을 전체가 마지막으로 하나를 정하기로 했어.",
      options: [
        { label: "🌳 마을 뒷산에 숲을 가꾸자", record: "숲을 가꾸었어" },
        { label: "💡 마을 전체가 전기 아끼기를 실천하자", record: "전기 아끼기를 실천했어" }
      ],
      next: "4-X"
    },

    // --- 4장 최종 보스: 기후 위기 드래곤 ---
    "4-X": {
      chapter: 4, kind: "boss", speaker: "퐁", place: "최종 보스",
      boss: { name: "기후 위기 드래곤", emoji: "🐉", img: "assets/img/boss4.webp", hp: 100 },
      text: "하늘을 뒤덮은 기후 위기 드래곤! 지금까지 모은 크리스털의 힘으로 맞서자!",
      questions: [
        {
          id: "4-X1",
          text: "북극의 빙하가 녹아 쉴 곳을 잃고 먹잇감을 찾기 어려워진 동물은?",
          type: "choice",
          options: ["북극곰", "낙타", "다람쥐"],
          answer: 0,
          explain: "북극의 빙하가 녹으면서 북극곰이 쉴 곳을 잃고 먹잇감을 찾기 어려워졌어.",
          basis: "4과16-01"
        },
        {
          id: "4-X2",
          text: "남태평양의 섬나라 투발루가 겪고 있는 어려움은?",
          type: "choice",
          options: ["해수면 상승으로 땅이 물에 잠기고 있다", "사막이 넓어지고 있다", "눈이 너무 많이 온다"],
          answer: 0,
          explain: "투발루는 섬의 높이가 낮아서 해수면이 상승하며 육지 면적이 줄어들고 있어.",
          basis: "4과16-02"
        },
        {
          id: "4-X3",
          tag: "🌿 2장 연결",
          text: "해수면 상승으로 갯벌의 풀이 줄어들면, 그 풀을 먹고 사는 게는?",
          type: "choice",
          options: ["먹이가 줄어 살기 어려워진다", "더 많아진다", "아무 영향이 없다"],
          answer: 0,
          explain: "먹이사슬로 이어진 생물은 서로 영향을 주고받아. 먹이가 줄면 그 생물을 먹는 동물도 살기 어려워져.",
          basis: "4과14-02, 4과16-02"
        },
        {
          id: "4-X4",
          tag: "💨 3장 연결",
          text: "숲을 보존해야 하는 까닭 — 숲의 나무가 흡수하는 기체는?",
          type: "choice",
          options: ["이산화 탄소", "헬륨", "질소"],
          answer: 0,
          explain: "숲은 이산화 탄소를 흡수하고 산소를 내보내서, 지구의 평균 기온이 높아지는 것을 막아 줘.",
          basis: "4과16-03"
        }
      ],
      next: "@ending"
    }
  },

  // ---------- 엔딩 ----------
  // min: 회복도(%)가 이 값 이상이면 해당 엔딩 (위에서부터 검사)
  // filter: 배경(bg_end.webp)에 씌울 CSS 필터, rain: 빗방울 연출
  endings: [
    {
      id: "green", min: 80, emoji: "🌳", title: "다시 푸르러진 마을",
      text: "연못에 맑은 물이 가득 차오르고, 떠났던 철새들이 돌아왔어. 퐁: \"{별명} 탐험가 덕분이야! 넌 진짜 과학 탐험가야!\"",
      filter: "none", rain: false
    },
    {
      id: "recover", min: 50, emoji: "🌱", title: "회복 중인 마을",
      text: "연못 바닥에 물이 조금씩 고이기 시작했어. 퐁: \"잘했어! 조금만 더 공부하면 마을이 완전히 살아날 거야.\"",
      filter: "saturate(0.7) brightness(0.95)", rain: false
    },
    {
      id: "far", min: 0, emoji: "🌧️", title: "아직 갈 길이 먼 마을",
      text: "연못에 아직 물이 부족해. 퐁: \"괜찮아, 다시 도전해 보자! {약한장} 쪽을 다시 탐험해 보면 좋겠어.\"",
      filter: "saturate(0.35) brightness(0.85)", rain: true
    }
  ],
  endingBg: "assets/bg/bg_end.webp",
  endingCommon: "크리스털 4개가 연못 위로 모여 빛나!",

  // 4장 결정 2개의 record 를 이어 붙이는 틀. {1}=루트 결정, {2}=공통 결정
  decisionLine: "마을은 {1}, {2}."
};
