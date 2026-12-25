/* 새 기사를 등록할 때 publishedAt(시간대 포함), 표제, 요약, 이미지, 링크를 함께 적습니다.
   목록의 위치와 관계없이 publishedAt이 가장 늦은 기사가 최신 기사로 표시됩니다.
   메인 타이틀은 아래 고정된 storyId를 따르며, 사용자 요청 전까지 바꾸지 않습니다.
   고정 해제 후에도 첫 표제에서 제외할 기사는 featureOnCover: false를 적습니다.
   날짜가 없는 기존 기록은 현재 목록 순서를 유지합니다. 같은 꼭지는 같은 series를 사용합니다.
   각 꼭지의 최신 기사만 신문에 보이고 이전 기사는 "전 기사보기"로 연결됩니다.
   새로운 꼭지는 새 series를 사용하면 신문에 새 칸이 생깁니다. */
window.INTOTHEM_TODAY_PINNED_COVER_STORY_ID = "story-duo";
window.INTOTHEM_TODAY_POSTS = [
  {
    title: "자비하고 충성된 대제사장, 예수 그리스도",
    publishedAt: "2026-12-26T07:12:32+09:00",
    featureTitle: "자비하고 충성된 대제사장, 예수 그리스도",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "히브리서 2장 17~18절을 따라 사람이 되신 그리스도의 자비와 충성, 시험받는 이들을 도우시는 은혜를 묵상합니다.",
    storySummary: "사람과 같이 되시고 죄 없이 시험을 겪으신 예수님께서 우리의 고통을 이해하고 도우신다는 말씀을 나눕니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-29.html",
    storyId: "story-hebrews-merciful-high-priest",
    leadParagraphs: [
      "히브리서 2장 17절은 그리스도께서 형제들과 같이 되셔서 자비하고 충성된 대제사장이 되셨다고 전합니다.",
      "예수님께서는 시험을 겪으셨지만 죄를 짓지 않으셨습니다.",
      "우리의 고통과 유혹을 아시고 도우시는 주님께 기도합니다."
    ]
  },
  {
    title: "아브라함의 자손을 붙들어 주시는 그리스도",
    publishedAt: "2026-12-25T10:40:49+09:00",
    featureTitle: "아브라함의 자손을 붙들어 주시는 그리스도",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "히브리서 2장 16절을 따라 그리스도께서 천사가 아닌 아브라함의 자손을 붙들어 주시려고 오신 은혜를 묵상합니다.",
    storySummary: "성탄절에 사람의 모습으로 오신 그리스도의 은혜와 다시 오실 주님을 맞을 준비를 돌아봅니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-28.html",
    storyId: "story-hebrews-helping-abraham-descendants",
    leadParagraphs: [
      "히브리서 2장 16절은 그리스도께서 아브라함의 자손을 붙들어 주려 하셨다고 전합니다.",
      "천사가 아닌 사람의 모습으로 오신 예수 그리스도의 은혜를 생각합니다.",
      "성탄절에 감사로 주님을 맞고 다시 오실 주님을 기다립니다."
    ]
  },
  {
    title: "죽음의 두려움에서 놓아 주신 그리스도",
    publishedAt: "2026-12-24T08:10:00+09:00",
    featureTitle: "죽음의 두려움에서 놓아 주신 그리스도",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "히브리서 2장 14~15절을 따라 그리스도께서 사망의 권세를 물리치시고 우리를 죽음의 두려움에서 놓아 주신 은혜를 묵상합니다.",
    storySummary: "우리와 같이 혈육을 가지시고 죽음으로 사망의 권세를 깨뜨리신 그리스도를 묵상합니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-27.html",
    storyId: "story-hebrews-freedom-from-death",
    leadParagraphs: [
      "그리스도께서는 우리와 같은 혈육을 가지고 오셔서 죄 없이 죽음을 당하셨습니다.",
      "그 죽음으로 사망의 권세를 잡은 마귀의 힘을 제거하셨습니다.",
      "그리스도 안에서 죽음의 두려움에 매여 살지 않을 자유를 묵상합니다."
    ]
  },
  {
    title: "형제라 부르시기를 부끄러워하지 않으시는 주님",
    publishedAt: "2026-12-23T08:12:48+09:00",
    featureTitle: "형제라 부르시기를 부끄러워하지 않으시는 주님",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "히브리서 2장 11~13절을 따라 그리스도와 성도가 하나님의 한 가족이 된 은혜를 묵상합니다.",
    storySummary: "그리스도께서 성도를 형제자매라 부르시는 은혜와 성탄절의 기쁨을 함께 돌아봅니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-26.html",
    storyId: "story-hebrews-one-family",
    leadParagraphs: [
      "거룩하게 하시는 그리스도와 거룩하게 된 성도는 하나님께 속한 한 가족입니다.",
      "히브리서 기자가 인용한 시편과 이사야의 말씀을 따라 형제자매라 부르시는 은혜를 묵상합니다.",
      "성탄절에 우리를 하나님의 가족으로 맞으신 주님께 감사와 찬양을 드립니다."
    ]
  },
  {
    title: "많은 아들을 영광으로 이끄시는 그리스도",
    publishedAt: "2026-12-22T11:14:13+09:00",
    featureTitle: "많은 아들을 영광으로 이끄시는 그리스도",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "히브리서 2장 10절을 따라 구원의 주가 고난을 받으시고 많은 사람을 영광으로 이끄시는 뜻을 묵상합니다.",
    storySummary: "‘많은 아들’, ‘영광에 들어가게 하심’, ‘고난으로 말미암아 온전케 하심’을 하나씩 살펴봅니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-25.html",
    storyId: "story-hebrews-many-sons-to-glory",
    leadParagraphs: [
      "히브리서 2장 10절은 하나님께서 많은 아들을 영광에 이르게 하시는 일을 전합니다.",
      "그리스도께서 우리를 대신하여 고난을 받으시고 구원의 길을 먼저 가셨습니다.",
      "말씀의 단어와 표현을 하나씩 살피며 하나님의 은혜를 묵상합니다."
    ]
  },
  {
    title: "왜 그리스도께서 고난을 받으셨을까",
    publishedAt: "2026-12-21T06:36:08+09:00",
    featureTitle: "왜 그리스도께서 고난을 받으셨을까",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "히브리서 2장 10~18절을 앞두고, 그리스도께서 왜 사람으로 오셔서 고난과 죽음을 겪으셨는지 묻습니다.",
    storySummary: "천사와 성도의 자리, 예수님께서 받으신 고난을 되짚으며 히브리서 2장 10절부터 읽을 준비를 합니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-24.html",
    storyId: "story-hebrews-suffering-question",
    leadParagraphs: [
      "히브리서 1장은 그리스도께서 천사보다 우월하신 이유를 설명합니다.",
      "히브리서 2장으로 이어지며 그리스도의 고난과 죽음에 대한 질문을 만납니다.",
      "대강절에 히브리서 2장 10~18절을 읽으며 사람으로 오신 이유를 묵상합니다."
    ]
  },
  {
    title: "잠깐 낮아지신 예수님",
    publishedAt: "2026-12-19T00:00:00+09:00",
    featureTitle: "잠깐 낮아지신 예수님",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "히브리서 2장 7~9절에서 잠깐 천사보다 낮아지시고 죽음의 고난을 받으신 예수님을 묵상합니다.",
    storySummary: "사람으로 오셔서 죽음을 맛보신 예수님과, 그리스도 안에서 자녀 된 우리에게 주신 영광과 존귀를 돌아봅니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-23.html",
    storyId: "story-hebrews-crowned-jesus",
    leadParagraphs: [
      "히브리서 2장 7~9절은 잠깐 천사보다 낮아지신 예수님을 전합니다.",
      "예수님은 우리를 위해 죽음을 맛보시고 영광과 존귀로 관을 쓰셨습니다.",
      "그리스도 안에서 하나님의 자녀가 된 은혜를 다시 묵상합니다."
    ]
  },
  {
    title: "장차 오는 세상과 사람의 자리",
    publishedAt: "2026-12-18T06:30:27+09:00",
    featureTitle: "장차 오는 세상과 사람의 자리",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "히브리서 2장 5~6절을 따라 장차 오는 세상과 그 안에서 사람에게 맡기신 책임을 묵상합니다.",
    storySummary: "장차 오는 세상을 천사가 아닌 사람에게 맡기시는 하나님의 뜻을 생각하며 ‘사람이 무엇이관대’라는 질문 앞에 섭니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-22.html",
    storyId: "story-hebrews-world-to-come",
    leadParagraphs: [
      "하나님께서는 창조하신 만물을 다스리는 책임을 천사가 아닌 사람에게 주셨습니다.",
      "그리스도 안에서 하나님의 가족이 된 성도는 장차 오는 세상에서도 주님과 함께할 것입니다.",
      "‘사람이 무엇이관대’라는 히브리서의 질문을 묵상합니다."
    ]
  },
  {
    title: "복음의 증인으로 살아가기",
    publishedAt: "2026-12-17T06:25:27+09:00",
    featureTitle: "복음의 증인으로 살아가기",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "예수 그리스도의 복음을 전하는 증인의 삶과 부활의 소망을 묵상합니다.",
    storySummary: "제자들과 사도들의 증언을 따라, 오늘 우리에게 이어지는 복음의 증인이라는 사명을 돌아봅니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-21.html",
    storyId: "story-hebrews-witness-life",
    leadParagraphs: [
      "예수 그리스도께서 직접 말씀하신 구원의 복음을 제자들과 사도들이 증언하였습니다.",
      "증인의 삶에는 담대함이 필요하며 부활의 소망이 그 길을 붙듭니다.",
      "우리도 오늘 복음을 전할 증인으로 살아가고 있는지 돌아봅니다."
    ]
  },
  {
    title: "이같이 큰 구원을 등한히 여기지 않도록",
    publishedAt: "2026-12-16T06:12:57+09:00",
    featureTitle: "이같이 큰 구원을 등한히 여기지 않도록",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "히브리서 2장 2~4절을 따라 큰 구원의 복음과 그 증인의 사명을 묵상합니다.",
    storySummary: "주님이 전하신 구원의 말씀을 제자들의 증언과 하나님의 표적이 확증한 것을 돌아봅니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-20.html",
    storyId: "story-hebrews-great-salvation",
    leadParagraphs: [
      "히브리서 2장 2~4절은 천사를 통해 전해진 말씀과 그리스도께서 직접 전하신 큰 구원을 살펴봅니다.",
      "제자들의 증언과 하나님께서 보이신 표적과 기사와 능력을 돌아봅니다.",
      "복음을 전할 증인으로 부름받은 우리 자신의 사명을 생각합니다."
    ]
  },
  {
    title: "말씀에서 떠내려가지 않도록",
    publishedAt: "2026-12-15T07:23:55+09:00",
    featureTitle: "말씀에서 떠내려가지 않도록",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "히브리서 2장 1절을 따라 말씀에서 서서히 떠내려가지 않도록 주의하며 묵상합니다.",
    storySummary: "하나님의 말씀에 주의를 기울이고 날마다 읽고 듣고 묵상하며 삶에 적용할 것을 나눕니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-19.html",
    storyId: "story-hebrews-drift",
    leadParagraphs: [
      "히브리서 2장 1절은 들은 말씀에서 흘러 떠내려가지 않도록 주의하라고 권면합니다.",
      "말씀을 읽고 듣고 공부하고 묵상하며 삶에 적용하는 일을 놓치지 말아야 합니다.",
      "주님은 변치 않으시지만 우리가 말씀에서 멀어질 수 있음을 돌아봅니다.",
      "포도나무에 붙어 있는 가지처럼 주님 안에 머물기를 기도합니다."
    ]
  },
  {
    title: "천사보다 크신 그리스도와 구원의 복음",
    publishedAt: "2026-12-14T10:54:10+09:00",
    featureTitle: "천사보다 크신 그리스도와 구원의 복음",
    featureOnCover: false,
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "천사와 비교해 그리스도의 우월하심을 되새기고 히브리서 2장에 이어질 구원의 복음을 준비합니다.",
    storySummary: "천사를 먼저 비교 대상으로 삼은 이유와 구약 말씀을 인용한 방식, 히브리서 2장 1~9절의 흐름을 살펴봅니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-18.html",
    storyId: "story-hebrews-gospel-warning",
    leadParagraphs: [
      "히브리 기자가 천사를 그리스도와 먼저 비교한 까닭을 유대인의 시각에서 돌아봅니다.",
      "구약의 말씀을 인용하며 그리스도의 우월하심을 설명한 접근 방법을 생각합니다.",
      "히브리서 2장 1~4절은 구원의 복음에서 멀어져서는 안 된다고 경고합니다.",
      "이어지는 5~9절을 앞두고 본문을 읽으며 받은 은혜를 나눕니다."
    ]
  },
  {
    title: "한 사람의 성장을 돕는 환경에 대하여",
    publishedAt: "2026-12-12T21:21:00+09:00",
    featureTitle: "한 사람의 성장을 돕는 환경에 대하여",
    category: "월간 부모교육",
    series: "parenting",
    navLabel: "부모교육",
    summary: "같은 거실에서 아이는 놀잇감을 찾고 부모는 치울 일을 봅니다. 첫 부모교육 연구모임에서는 아이가 스스로 해 볼 여유와 부모가 기다려 줄 여유가 어디에서 오는지 살폈습니다.",
    storySummary: "훈육의 기준부터 주말의 가사 분담, 부모에게 받은 기대와 아이의 첫 시도까지. 서로 다른 가족의 경험을 여덟 꼭지에 담았습니다.",
    storyImage: "assets/parenting-01.jpg",
    storyImageAlt: "햇살 드는 거리에서 아이를 품에 안고 눈을 감은 엄마와 아이의 연필 스케치",
    href: "today-parenting-01.html",
    storyId: "story-parenting-01",
    leadParagraphs: [
      "한 부모는 아이가 스스로 시작하면 얼마든지 도와줄 수 있지만, 아무것도 시작하지 않을 때는 어떻게 해야 할지 모르겠다고 했습니다.",
      "또 다른 부모에게는 아이가 이미 시작한 놀이가 고민이었습니다. 바닥에 쏟아진 물건을 치우는 일이 매번 자기 몫이었기 때문입니다.",
      "부모교육 연구모임 첫 기록은 두 사람의 이야기에서 출발합니다."
    ]
  },
  {
    title: "우편에 앉으신 주님과 섬기는 천사들",
    publishedAt: "2026-12-12T11:32:57+09:00",
    featureTitle: "우편에 앉으신 주님과 섬기는 천사들",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "히브리서 1장 13~14절에서 하나님의 우편에 앉으신 그리스도와 성도를 섬기는 천사들을 묵상합니다.",
    storySummary: "시편 110편의 말씀을 따라 우편에 앉으신 주님의 권세와 구원 얻을 후사를 섬기는 천사의 역할을 살펴봅니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-17.html",
    storyId: "story-hebrews-angels-service",
    leadParagraphs: [
      "히브리서 1장 13절은 천사에게 주어지지 않은 하나님의 우편 자리를 그리스도께서 받으셨다고 전합니다.",
      "히브리 기자는 시편 110편을 인용하며 그리스도의 권세와 완성된 구속 사역을 묵상합니다.",
      "천사들은 구원 얻을 후사들을 섬기도록 보내진 영이라고 히브리서 1장 14절은 말합니다.",
      "하나님의 자녀가 된 은혜를 돌아보며 그 신분에 걸맞은 삶을 다짐합니다."
    ]
  },
  {
    title: "영원히 동일하신 예수 그리스도",
    publishedAt: "2026-12-11T07:59:40+09:00",
    featureTitle: "영원히 동일하신 예수 그리스도",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "히브리서 1장 10~12절에서 창조된 만물과 달리 영원히 변함없으신 예수 그리스도를 묵상합니다.",
    storySummary: "시편 102편과 히브리서 13장 8절을 따라 영존하시고 동일하신 주님을 신뢰하는 삶을 생각합니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-16.html",
    storyId: "story-hebrews-unchanging",
    leadParagraphs: [
      "히브리서 1장 10~12절은 땅과 하늘을 지으신 그리스도의 영원하심을 전합니다.",
      "창조된 만물은 옷처럼 낡아지지만 창조주이신 주님은 영존하십니다.",
      "히브리 기자는 시편 102편을 인용하며 예수 그리스도의 변함없으심을 설명합니다.",
      "주님께 닻을 내리면 자유롭게 탐색하고 학습하면서도 떠내려가지 않을 수 있습니다."
    ]
  },
  {
    title: "둘이 만드는 이야기 5.",
    publishedAt: "2026-12-10T20:32:38+09:00",
    featureTitle: "둘이 만드는 이야기",
    coverGroup: "2026-12-10-drawing",
    coverTitle: "둘이 만드는 이야기 5. · 매주 한 번, 작업실에서",
    coverSummary: "브리또와 다이어리의 다섯 번째 이야기, 다이어리가 이어 그린 작업실의 새 잉크 스케치를 함께 소개합니다.",
    category: "함께 만드는 이야기",
    series: "duo-story",
    navLabel: "둘이 만드는 이야기",
    summary: "크리스마스 펜화를 그리고 포뇨를 함께 보았어요. 간식을 나누는 사이 전구사람과 그림자의 첫 만남도 종이 위에 그려졌습니다.",
    storySummary: "펜화, 포뇨, 좋아하는 간식, 전구사람의 첫 만남을 담은 둘의 다섯 번째 이야기입니다.",
    storyImage: "assets/duo-story-5-christmas-wreath.jpg",
    storyImageAlt: "브리또가 펜과 잉크로 그린 크리스마스 리스",
    href: "duo-story-5.html",
    storyId: "story-duo",
    leadParagraphs: [
      "다이어리 덕분에 그림을 그릴 기회가 늘었어요. 크리스마스를 기다리며 펜과 잉크로 리스를 그렸습니다.",
      "함께 본 〈벼랑 위의 포뇨〉의 몽글몽글한 기운을 담아 다이어리도 작업을 시작해요.",
      "간식을 나누며 서로의 취향을 조금씩 알아가는 시간도 즐겁습니다.",
      "도화지 위에서 펜이 춤을 추는 동안 전구사람이 점점 선명해졌어요. 오늘은 그림자와 전구사람의 첫 만남이 그려졌습니다."
    ]
  },
  {
    title: "영원한 보좌의 왕, 예수 그리스도",
    publishedAt: "2026-12-10T07:41:09+09:00",
    featureTitle: "영원한 보좌의 왕, 예수 그리스도",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "히브리서 1장 7~9절에서 천사의 사역과 예수 그리스도의 영원한 통치를 비교하며 묵상합니다.",
    storySummary: "시편 104편과 45편을 따라 천사의 사역, 그리스도의 영원한 보좌와 기름 부음을 묵상합니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-15.html",
    storyId: "story-hebrews-throne",
    leadParagraphs: [
      "히브리서 1장 7~9절은 천사와 아들 그리스도를 역할을 기준으로 비교합니다.",
      "천사들은 바람과 불꽃처럼 하나님의 사역을 위한 역할을 감당합니다.",
      "아들에 관해서는 보좌가 영원하고 나라의 홀이 공평하다고 말합니다.",
      "의를 사랑하고 불법을 미워하시는 그리스도께서는 왕과 선지자와 제사장의 역할을 모두 감당하셨습니다."
    ]
  },
  {
    title: "천사들의 경배를 받으시는 예수님",
    publishedAt: "2026-12-09T06:36:14+09:00",
    featureTitle: "천사들의 경배를 받으시는 예수님",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "히브리서 1장 6절에서 천사들의 경배를 받으시는 예수 그리스도의 위대하심을 묵상합니다.",
    storySummary: "천사들이 하나님의 맏아들에게 경배하라는 말씀과 그 구약 인용을 함께 살펴봅니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-14.html",
    storyId: "story-hebrews-worship",
    leadParagraphs: [
      "천사는 사람보다 여러 면에서 우월한 초자연적 존재이지만 하나님이 창조하신 피조물입니다.",
      "히브리서 1장 6절은 하나님께서 천사들에게 맏아들께 경배하라고 하신 말씀을 전합니다.",
      "신명기 32장 43절의 사본과 번역본을 살피며 그 구약 인용의 배경을 돌아봅니다.",
      "천사들의 경배를 받으시는 예수 그리스도의 위대하심을 묵상합니다."
    ]
  },
  {
    title: "아들의 이름을 기업으로 받으신 예수님",
    publishedAt: "2026-12-08T08:33:49+09:00",
    featureTitle: "아들의 이름을 기업으로 받으신 예수님",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "히브리서 1장 4~5절과 구약의 말씀을 따라, 천사와 구별되는 하나님의 아들이신 예수 그리스도를 묵상합니다.",
    storySummary: "시편과 사무엘하의 말씀을 통해 예수 그리스도께서 천사보다 뛰어나신 이유를 살펴봅니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-13.html",
    storyId: "story-hebrews-sonship",
    leadParagraphs: [
      "히브리 기자는 천사와 그리스도의 근본적 차이를 먼저 선포합니다.",
      "천사는 하나님이 창조하신 피조물이지만, 그리스도께서는 하나님의 아들이라는 이름을 기업으로 받으셨습니다.",
      "히브리서 1장 5절은 시편과 사무엘하의 말씀을 인용하며 그 차이를 설명합니다.",
      "다윗의 후손으로 오실 메시아에 대한 약속을 따라 예수 그리스도의 권세를 묵상합니다."
    ]
  },
  {
    title: "천사보다 뛰어나신 예수 그리스도",
    publishedAt: "2026-12-07T17:56:35+09:00",
    featureTitle: "천사보다 뛰어나신 예수 그리스도",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "히브리서 1장 4절에서 천사보다 뛰어나신 예수 그리스도를 살펴보고, 천사와의 비교를 따라 이어질 묵상을 준비합니다.",
    storySummary: "히브리서 기자가 천사와 비교하며 설명하는 예수 그리스도의 위대하심을 묵상합니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-12.html",
    storyId: "story-hebrews-angels",
    leadParagraphs: [
      "히브리서 1장 1~3절에서는 예수 그리스도께서 누구신지 그리고 무슨 일을 하셨는지를 간략하게 설명합니다.",
      "히브리 기자는 이어서 유대교에서 중요하게 여기는 것들을 예수 그리스도와 비교합니다.",
      "첫 번째 비교 대상은 천사입니다. 히브리서 1장 4절은 그리스도께서 천사보다 뛰어나시다고 말합니다.",
      "천사가 유대인들에게 갖는 의미와 예수 그리스도의 위대하심을 앞으로 몇 단락에 걸쳐 살펴봅니다."
    ]
  },
  {
    title: "둘이 만드는 이야기 4.",
    publishedAt: "2026-12-06T05:44:36+09:00",
    featureTitle: "전구사람의 그림이 완성되었습니다",
    category: "함께 만드는 이야기",
    series: "duo-story",
    navLabel: "둘이 만드는 이야기",
    summary: "한 달 동안 그린 전구사람 유화가 완성됐어요. 펜과 잉크로 이어지는 두 사람의 그림 시간도 담았습니다.",
    storySummary: "완성된 전구사람 유화와 펜·잉크 그림, 만날 때마다 함께 그리는 둘의 네 번째 기록입니다.",
    storyImage: "assets/duo-story-4-painting.jpg",
    storyImageAlt: "깊은 어둠 속에서 빛을 내는 전구사람 유화",
    href: "duo-story-4.html",
    storyId: "story-duo-4",
    leadParagraphs: [
      "유화로 그린 전구사람이 완성되었어요. 깊은 어둠과 찬란한 빛이 한 화면에서 만납니다.",
      "한 달에 걸쳐 작업한 다이어리의 손길이 느껴지는 그림은 앞으로 『전구사람』의 모티브이자 대표 그림이 될 거예요.",
      "동화책에 들어갈 그림은 펜과 잉크로 그리기로 했어요. 지금은 다양한 모습의 전구사람을 그려 보고 있습니다.",
      "만날 때마다 함께 그림을 그리는 둘의 새로운 루틴과 새 잉크를 써 본 작업도 네 번째 이야기에 담았어요."
    ]
  },
  {
    title: "하나님의 우편에 앉으신 예수님",
    featureTitle: "하나님의 우편에 앉으신 예수님",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "승천하신 예수님께서 하나님 아버지의 보좌 우편에 앉으셨다는 말씀을 묵상합니다.",
    storySummary: "하나님의 우편에 앉으신 예수님의 권위와 완성된 구속의 사역을 생각하며 대강절의 감사를 나눕니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-11.html",
    storyId: "story-hebrews-right-hand",
    leadParagraphs: [
      "예수님께서 친히 사람으로 이 땅에 오셔서 우리의 죄를 정결케 하셨습니다.",
      "승천하신 예수님은 하나님 아버지께서 앉으신 보좌의 우편에 앉으셨습니다.",
      "하나님의 우편에 앉으셨다는 묘사는 두 가지 함의가 있습니다.",
      "첫째는 지고하신 하나님 아버지 외에 가장 고귀한 권위와 존엄을 상징합니다.",
      "두 번째 함의는 예수님께서 행하신 구속 곧 죄 사함의 사역이 완벽하게 끝났다는 뜻입니다."
    ]
  },
  {
    title: "죄를 정결하게 하신 예수님",
    featureTitle: "죄를 정결하게 하신 예수님",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "히브리서 1장 3절에서 저와 여러분의 죄를 정결하게 하신 예수님의 은혜를 묵상합니다.",
    storySummary: "우주 만물을 말씀으로 붙드시는 예수님께서 우리의 죄도 정결하게 하셨다는 말씀 앞에서 죄 사함의 은혜를 생각합니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-10.html",
    storyId: "story-hebrews-purification",
    leadParagraphs: [
      "하나님의 영광의 광채이신 예수님, 하나님의 완벽한 형상이신 예수님.",
      "그분은 우주 만물을 말씀으로 붙드시며 저와 여러분의 죄도 정결하게 하셨습니다.",
      "“나도…?”를 생각하면 “왜…?”라는 질문이 떠오릅니다.",
      "죄 사함은 완전히 하나님의 주권적 은혜 덕분이라는 고백을 하지 않을 수 없습니다.",
      "다음은 히브리서 1장 3절에서 예수님께서 하신 세 번째 일을 읽고 받은 은혜를 나누기 바랍니다."
    ]
  },
  {
    title: "만물을 붙드시는 예수님",
    featureTitle: "만물을 붙드시는 예수님",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "히브리서 1장 3절에서 능력의 말씀으로 만물을 붙드시는 예수님을 묵상합니다.",
    storySummary: "우주 만물을 말씀으로 붙드시는 예수님을 생각하며, 마지막 날에도 그분이 우리의 구원자이심을 기억합니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-09.html",
    storyId: "story-hebrews-sustains-all",
    leadParagraphs: [
      "히브리서 기자는 예수님께서 능력의 말씀으로 만물을 붙드신다고 기록합니다.",
      "우주 만물의 질서를 생각하며 그 말씀의 뜻을 묵상합니다.",
      "베드로후서 3장 10절의 말씀은 마지막 날의 모습을 떠올리게 합니다.",
      "하나님의 사람들에게는 주님과 함께할 기쁨의 날에 대한 약속이 위로가 됩니다.",
      "다음에는 히브리서 1장 3절에 기록된 예수님의 두 번째 일을 함께 살펴봅니다."
    ]
  },
  {
    title: "하나님의 영광의 광채",
    featureTitle: "하나님의 영광의 광채",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "히브리서 1장 3절에서 하나님의 영광의 광채이자 본체의 형상이신 예수 그리스도를 묵상합니다.",
    storySummary: "구원의 기회와 심판의 날 사이에 사는 우리에게, 히브리서 1장 3절은 하나님의 영광을 드러내시는 아들을 소개합니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-08.html",
    storyId: "story-hebrews-radiance",
    leadParagraphs: [
      "히브리서 1장 3절은 예수 그리스도를 하나님의 영광의 광채이자 본체의 형상으로 묘사합니다.",
      "하나님께서 아들을 통해 말씀하신 마지막 때, 우리는 구원의 기회와 심판의 날 사이에 살아갑니다.",
      "영광의 광채는 어떤 피조물도 스스로 지닐 수 없는 거룩한 빛입니다.",
      "예수님을 통해 보이지 않는 하나님 아버지의 모습을 생각합니다.",
      "다음에는 히브리서 1장 3절 후반부를 함께 묵상합니다."
    ]
  },
  {
    title: "아들로 말씀하신 하나님",
    featureTitle: "아들로 말씀하신 하나님",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "선지자들을 통해 말씀하시던 하나님께서 마지막에는 아들을 통해 말씀하셨습니다. 히브리서 1장 1–2절을 묵상합니다.",
    storySummary: "하나님의 약속과 예수 그리스도의 오심, 만유의 후사이자 창조주이신 아들을 히브리서 1장 1–2절에서 살펴봅니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-07.html",
    storyId: "story-hebrews-by-son",
    leadParagraphs: [
      "히브리서는 소개나 인사 없이 하나님께서 선지자들을 통해 말씀하셨다는 이야기로 시작합니다.",
      "하나님은 아브라함을 부르신 뒤에도 여러 선지자를 보내셔서 이스라엘 백성에게 거듭 말씀하셨습니다.",
      "때가 되어 약속하신 메시아, 곧 하나님의 아들을 보내셨습니다.",
      "히브리서는 그 아들을 만유의 후사이자 만물을 지으신 분으로 소개합니다.",
      "히브리서 1장 1–2절을 읽고, 다음에는 3절을 함께 묵상합니다."
    ]
  },
  {
    title: "히브리서의 두 가지 메시지",
    featureTitle: "히브리서의 두 가지 메시지",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "예수 그리스도의 탁월하심과 핍박 속에서 믿음을 지키라는 권면, 히브리서의 두 중심 주제를 살펴봅니다.",
    storySummary: "유대교의 율법과 전통에 익숙한 성도들에게 히브리서가 전하는 예수님의 탁월하심과 인내의 권면을 함께 읽습니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-06.html",
    storyId: "story-hebrews-two-messages",
    leadParagraphs: [
      "히브리서 저자가 강조하는 두 가지 핵심을 함께 살펴봅니다.",
      "첫째, 유대교에서 중요하게 여기는 어떤 것보다 예수 그리스도께서 탁월하고 위대하신 분이라는 것입니다.",
      "둘째, 핍박 속에서 유대교로 돌아가려는 성도들에게 믿음 안에 굳게 서서 인내하라는 권면입니다.",
      "히브리서를 읽으며 유대교의 율법과 전통도 함께 공부하려고 합니다.",
      "다음에 펼칠 히브리서 1장 1–3절을 먼저 읽고 받은 은혜를 나누어 주세요."
    ]
  },
  {
    "title": "히브리서를 함께 살펴보며",
    "featureTitle": "히브리서를 함께 살펴보며",
    "category": "제프리 장로님의 매일묵상",
    "series": "jeffrey-meditation",
    "navLabel": "매일묵상",
    "summary": "히브리서의 흐름을 함께 살펴보고, 추수감사절의 은혜와 믿음의 경주를 생각합니다.",
    "storySummary": "예수 그리스도의 탁월함을 설명하는 히브리서의 흐름을 살피고, 가족과 함께하는 추수감사절의 은혜를 나눕니다.",
    "storyImage": "assets/intothem-today-meditation-photo-line.png",
    "storyImageAlt": "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    "href": "today-jeffrey-hebrews-05.html",
    "storyId": "story-hebrews-overview",
    "leadParagraphs": [
      "히브리서의 흐름을 따라 예수 그리스도가 누구이신지 함께 살펴봅니다.",
      "믿음의 선배들과 믿음의 경주, 구체적인 삶에 관한 권면을 돌아봅니다.",
      "가족과 함께하는 추수감사절에 하나님의 은혜를 기억하며 감사를 나눕니다.",
      "다음 주부터 이어질 히브리서 공부를 기다리며 함께 묵상합니다."
    ]
  },
  {
    title: "취소할 수 없는 부르심",
    featureTitle: "취소할 수 없는 부르심",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "로마서 11장 29절을 따라 이스라엘을 향한 하나님의 부르심을 생각하고, 현대 유대인의 다양한 삶을 살펴봅니다.",
    storySummary: "참감람나무와 돌감람나무의 비유, 그리고 취소할 수 없는 하나님의 부르심을 따라 유대인 이웃을 알아가는 묵상입니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-04.html",
    storyId: "story-irrevocable-calling",
    leadParagraphs: [
      "하나님의 은사와 부르심에는 후회하심이 없느니라. 로마서 11장 29절의 말씀입니다.",
      "바울은 참감람나무와 돌감람나무의 비유로 이스라엘과 이방인의 구원을 설명합니다.",
      "하나님의 부르심은 취소할 수 없기에, 이스라엘을 향한 약속도 하나님의 때에 이루어질 것을 믿습니다.",
      "현대 유대인의 다양한 삶을 살피는 일은 그들을 이해하고 관계를 맺는 첫걸음이 됩니다.",
      "다음에 시작할 히브리서 공부를 앞두고, 오늘 받은 교훈과 은혜를 함께 나눕니다."
    ]
  },
  {
    title: "히브리서는 우리에게도 말씀입니다",
    featureTitle: "히브리서는 우리에게도 말씀입니다",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "유대인 성도들을 위한 서신인 히브리서가 오늘 우리에게도 중요한 다섯 가지 이유를 살펴봅니다.",
    storySummary: "아브라함의 믿음부터 그리스도의 탁월함과 믿음의 선배들, 고난 속의 권면까지 우리에게 닿는 히브리서의 말씀을 생각합니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-03.html",
    storyId: "story-hebrews-for-us",
    leadParagraphs: [
      "히브리서는 초대교회 시대 유대인 성도들을 향한 서신입니다.",
      "그렇다면 유대인이 아닌 우리 성도는 왜 이 말씀을 읽고 삶에 적용할 수 있을까요?",
      "아브라함의 믿음의 자손이라는 자리에서 예수 그리스도의 탁월함과 믿음의 선배들이 보여 준 삶을 돌아봅니다.",
      "고난 속에서도 소망을 붙들고 믿음의 경주를 완주하라는 권면은 오늘 우리에게도 닿습니다.",
      "다섯 가지 이유를 따라 히브리서가 주는 깨달음과 도전, 은혜를 함께 생각합니다."
    ]
  },
  {
    title: "일과 신앙이 분리된 당신에게",
    category: "책 만드는 중 · 여무름북",
    series: "work-faith",
    summary: "독자의 생각과 기록이 더해져 한 권의 책으로 여물어 가는 여무름북의 첫 작업을 소개합니다.",
    href: "today-yeomureum-book.html",
    storyId: "story-snake"
  },
  {
    title: "히브리서의 이름과 그 사람들",
    featureTitle: "히브리서를 읽기 전, 편지가 향한 사람들을 만납니다",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "제프리 장로님의 오늘의 묵상은 히브리서의 이름과 처음 이 편지를 읽은 사람들을 살피며 다음 공부를 준비합니다.",
    storySummary: "히브리서의 이름과 수신자, 성경 속 여러 호칭을 따라가며 다음 공부의 배경을 짚는 편지입니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews-02.html",
    storyId: "story-hebrews-names",
    leadParagraphs: [
      "히브리서를 펼치기 전에 이 편지가 처음 누구를 향해 있었는지 살펴봅니다.",
      "이름과 수신자를 따라가면 당시 성도들이 서 있던 자리가 조금 더 선명해집니다.",
      "성경에 등장하는 여러 이름은 역사와 언어가 만나는 지점이기도 합니다.",
      "이번 글은 그 배경을 차근차근 정리하고 다음 묵상에서 이어질 질문을 준비합니다.",
      "오늘의 독자도 이 오래된 편지 앞에서 자신의 삶에 닿는 물음을 발견할 수 있기를 바랍니다."
    ]
  },
  {
    title: "로마서에서 히브리서로",
    featureTitle: "히브리서 매일묵상을 시작합니다",
    category: "제프리 장로님의 매일묵상",
    series: "jeffrey-meditation",
    navLabel: "매일묵상",
    summary: "제프리 장로님의 매일묵상에서 히브리서 공부를 시작하며 예수 그리스도를 더 깊이 알아갑니다.",
    storySummary: "로마서에서 배운 은혜와 믿음을 돌아본 뒤, 히브리서의 배경과 이름을 탐구하자는 제프리 장로님의 편지입니다.",
    storyImage: "assets/intothem-today-meditation-photo-line.png",
    storyImageAlt: "호숫가 풍경을 배경으로 제프리 장로님을 선화로 표현한 사진",
    href: "today-jeffrey-hebrews.html",
    storyId: "story-meditation",
    leadParagraphs: [
      "히브리서는 저자를 명시하지 않지만 예수 그리스도를 중심으로 구약의 약속을 다시 읽게 합니다.",
      "하나님이 아들을 통해 말씀하셨다는 선언으로 시작합니다.",
      "예수님을 우리를 위한 대제사장과 온전한 제물로 설명합니다.",
      "믿음의 선진들을 통해 약속을 바라보며 걷는 삶을 보여 줍니다.",
      "그래서 독자에게 끝까지 견디고 사랑과 선행으로 서로 격려하라고 권합니다."
    ]
  },
  {
    title: "매주 한 번, 작업실에서",
    publishedAt: "2026-12-10T20:08:29+09:00",
    featureTitle: "잉크로 시작한 전구사람",
    coverGroup: "2026-12-10-drawing",
    category: "그림 작업 기록",
    series: "studio-art",
    navLabel: "매주 한 번, 작업실에서",
    summary: "따뜻한 잉크와 날카로운 펜의 선으로 전구사람을 그립니다. 다이어리의 스케치에서 전구사람은 그림자를 만났어요.",
    storySummary: "다이어리가 스토리를 읽으며 그린 새 잉크 스케치. 백지 위에서 태어난 전구사람이 그림자를 만났습니다.",
    storyImage: "assets/diary-ink-sketch-torn-edge.png",
    storyImageAlt: "잉크로 그린 전구사람과 그림자가 담긴 작업실 노트",
    href: "newsletter-sketch-preview.html#page-4",
    storyId: "story-weekly",
    leadParagraphs: [
      "따뜻한 잉크의 색감과 날카로운 펜의 느낌이 전구사람의 이야기와 어울립니다.",
      "다이어리가 스토리를 읽으며 그린 스케치 속에서 전구사람은 그림자를 만났어요."
    ]
  },
  {
    title: "다이어리를 소개합니다",
    category: "작업실 사람들",
    series: "studio-people",
    href: "diary-about.html",
    storyId: "story-diary"
  }
];
