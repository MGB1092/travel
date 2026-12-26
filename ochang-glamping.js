// 오창 크리스마스 글램핑 1박2일 여행 데이터 — 이 파일만 수정하면 ochang-glamping.html 내용이 바뀝니다.
// (화면은 다른 여행과 같은 app.js · style.css 를 함께 씁니다)
// time: "HH:MM" 또는 "오후" 처럼 대략 시간, type: flight | move | food | sight | stay | shop | etc
// place 가 있으면 구글 지도 링크가 자동으로 붙습니다.
window.TRIP = {
  title: "가을이네 오창 크리스마스 글램핑",
  subtitle: "호숫가에서 맞은 크리스마스 이브",
  startDate: "2026-12-24",
  endDate: "2026-12-25",
  done: true,   // 다녀온 여행 (끝나는 날에도 '여행 완료'로 표시)
  // 구글 포토 공유 앨범 (하단 메뉴 📸 앨범 · 정보 탭 버튼 · 링크를 넣으면 표시)
  album: null,
  // 정보 탭 "캠핑장 배치도" · spot: 우리 텐트 위치 (그림 기준 % 좌표)
  campMap: { src: "images/ochang-camp-map.jpg", title: "🗺️ 캠핑장 배치도", spot: { label: "B-9 우리 텐트", x: 52.5, y: 31 } },

  // 날씨: 청주 오창 기준
  weather: {
    city: "청주 오창",
    lat: 36.7200,
    lon: 127.4600,
    timezone: "Asia/Seoul",
    normal: { max: 4, min: -6, note: "한겨울 호숫가라 밤에 많이 추워요" }
  },

  info: [
    { icon: "🏕️", label: "숙소 · 12/24(목) 1박", value: "더오창호 글램핑 · 디럭스 B-9", place: "충북 청주시 청원구 오창읍 화복로 780-106", tel: "050713868058",
      memo: "충북 청주시 청원구 오창읍 화복로 780-106 · ☎ 0507-1386-8058 · 개별 바비큐 · 불멍",
      link: { label: "🌐 더오창호 홈페이지", url: "http://theochangho.com" } },
    { icon: "🚨", label: "긴급 연락처", value: "119 (화재·구급) · 112 (경찰)", tel: "119" }
  ],

  days: [
    {
      date: "2026-12-24",
      title: "크리스마스 이브 글램핑 🎄",
      items: [
        { time: "오후", type: "move", title: "출발 → 청주 오창" },
        { time: "오후", type: "stay", title: "더오창호 글램핑 체크인 · 디럭스 B-9", place: "충북 청주시 청원구 오창읍 화복로 780-106" },
        { time: "저녁", type: "food", title: "저녁" },
        { time: "밤", type: "etc", title: "크리스마스 이브 🎅", memo: "호숫가에서 불멍" }
      ]
    },
    {
      date: "2026-12-25",
      title: "메리 크리스마스 · 집으로 🎁",
      items: [
        { time: "오전", type: "food", title: "아침" },
        { time: "오전", type: "stay", title: "체크아웃", place: "충북 청주시 청원구 오창읍 화복로 780-106" },
        { time: "오후", type: "move", title: "집으로" }
      ]
    }
  ],

  // 준비물 공유 저장소 (다른 여행과 같은 Firebase, 경로만 다름)
  shared: {
    dbUrl: "https://gaeul-tokyo-default-rtdb.asia-southeast1.firebasedatabase.app",
    path: "trips/gaeul-ochang-glamping-2026/checklist"
  },

  // 정보 탭 맨 위 "여행 총평" · 사람별 한 줄
  summary: {
    title: "📝 여행 총평",
    path: "trips/gaeul-ochang-glamping-2026-summary/reviews",
    people: ["성민", "가을", "지숙"]
  },

  checklist: [
    "두꺼운 외투 · 내복", "핫팩", "담요", "가을이 크리스마스 선물 🎁", "세면도구 · 수건", "충전기 · 보조배터리", "상비약", "간식 · 음료", "슬리퍼"
  ]
};
