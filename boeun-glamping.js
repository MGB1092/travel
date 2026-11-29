// 보은글램핑 1박2일 여행 데이터 — 이 파일만 수정하면 boeun-glamping.html 내용이 바뀝니다.
// (화면은 다른 여행과 같은 app.js · style.css 를 함께 씁니다)
// time: "HH:MM" 또는 "오후" 처럼 대략 시간, type: flight | move | food | sight | stay | shop | etc
// place 가 있으면 구글 지도 링크가 자동으로 붙습니다.
window.TRIP = {
  title: "가을이네 보은 글램핑 1박2일",
  subtitle: "속리산 자락에서 불멍하는 밤",
  startDate: "2026-11-28",
  endDate: "2026-11-29",
  done: true,   // 다녀온 여행 (끝나는 날에도 '여행 완료'로 표시)
  // 구글 포토 공유 앨범 (하단 메뉴 📸 앨범 · 정보 탭 버튼 · 지우면 표시 안 함)
  album: { label: "보은 글램핑 사진 앨범", url: "https://photos.google.com/share/AF1QipN1fDSiR3i6OEC-hxf8sFcPViQaH0OtOD9OHwlsfw5nu_xw0zaz_KgzXddEwx5e1Q?key=NHQ2SHNYY3pyenlHN0xHR3lIanhOSG5iWE40eHpR" },

  // 날씨: 속리산면 기준
  weather: {
    city: "보은 속리산",
    lat: 36.5430,
    lon: 127.8300,
    timezone: "Asia/Seoul",
    normal: { max: 9, min: -3, note: "산속이라 밤에 영하 · 두꺼운 옷 필수" }
  },

  info: [
    { icon: "⛺", label: "숙소 · 11/28(토) 1박", value: "보은글램핑 7동", place: "충북 보은군 속리산면 속리산로 1029-11",
      memo: "충북 보은군 속리산면 속리산로 1029-11 · 네이버 예약" },
    { icon: "🚨", label: "긴급 연락처", value: "119 (화재·구급) · 112 (경찰)", tel: "119" }
  ],

  days: [
    {
      date: "2026-11-28",
      title: "보은글램핑 ⛺",
      items: [
        { time: "오후", type: "move", title: "출발 → 보은 속리산" },
        { time: "오후", type: "stay", title: "보은글램핑 체크인 · 7동", place: "충북 보은군 속리산면 속리산로 1029-11" },
        { time: "저녁", type: "food", title: "저녁" },
        { time: "밤", type: "stay", title: "글램핑에서 쉬기" }
      ]
    },
    {
      date: "2026-11-29",
      title: "체크아웃 · 집으로 🏠",
      items: [
        { time: "오전", type: "food", title: "아침" },
        { time: "오전", type: "stay", title: "체크아웃", place: "충북 보은군 속리산면 속리산로 1029-11" },
        { time: "오후", type: "move", title: "집으로" }
      ]
    }
  ],

  // 준비물 공유 저장소 (다른 여행과 같은 Firebase, 경로만 다름)
  shared: {
    dbUrl: "https://gaeul-tokyo-default-rtdb.asia-southeast1.firebasedatabase.app",
    path: "trips/gaeul-boeun-glamping-2026/checklist"
  },

  // 정보 탭 맨 위 "여행 총평" · 사람별 한 줄
  summary: {
    title: "📝 여행 총평",
    path: "trips/gaeul-boeun-glamping-2026-summary/reviews",
    people: ["성민", "가을", "지숙"]
  },

  checklist: [
    "두꺼운 외투 · 내복", "핫팩", "담요", "세면도구 · 수건", "충전기 · 보조배터리", "상비약", "간식 · 음료", "슬리퍼"
  ]
};
