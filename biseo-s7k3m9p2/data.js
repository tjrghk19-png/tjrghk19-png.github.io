/* ============================================================
   사랑이♡석화님 미니홈피 비서실 — 데이터 파일
   ------------------------------------------------------------
   · 이 파일만 고치면 화면이 바뀝니다. (index.html·app.js는 그대로)
   · 매일 아침 브리핑(my-day-preparation)에서 아래 값들을 갱신한다.
   · 갱신 후 index.html의  data.js?v=날짜  부분의 날짜를 바꾸면
     아이폰에 저장된 옛 파일 대신 새 파일을 불러옵니다.
   ============================================================ */
window.BISEO_DATA = {
  updatedAt: "2026-12-04T08:00:00+09:00",
  updatedLabel: "12월 4일 금요일 · 아침 브리핑 기준",
  todayKey: "2026-12-04",

  owner: {
    name: "석화",
    fullName: "차석화",
    handle: "@chaseoghwa9",
    avatar: "apple-touch-icon.png",
    ilchon: "사랑이"
  },

  weather: {
    place: "부산 해운대구",
    now: "11℃",
    cond: "구름 조금 후 맑음 · 비 0%",
    icon: "☀️",
    low: "11℃",
    high: "16℃",
    rain: "0%",
    wind: "바람 보통",
    dust: "미세먼지 좋음",
    dustDetail: "미세먼지 21㎍/㎥ · 초미세먼지 9㎍/㎥ (좌동)",
    checkedAt: "12-04 07:54"
  },

  feeling: {
    emoji: "☀️",
    text: "맑고 선선 16℃ (내일 토요일부터 비)",
    sub: "양꼬치&마라훠궈 오늘 마감 · 아티제 발표일 · 치이카와 11시 신상"
  },

  /* 일촌평 — 홈 화면 맨 위 큰 카드 */
  ilchon: {
    from: "사랑이",
    text: "좋은 아침이에요! 오늘은 해운대양꼬치&마라훠궈 마감일이고, 아티제 발표랑 11시 치이카와 마켓 신상품 오픈도 있어요. 원/엔 환율이 820원 아래로 내려와 19년 만의 최저치라 직구 타이밍도 좋네요! 밤사이 올크레딧 신용변동 알림이랑 어제 낮 Google·AlfredCamera 로그인 알림이 와 있어서 브리핑에서 꼭 같이 확인해 주세요 ♡"
  },

  home: {
    roomCaption: "노트북 앞은 사랑이 자리, 매트는 주원이 애호박 무 미음 1일차, 문 앞엔 곧 올 택배 ♡",
    today: [
      {
        id: "t1",
        time: "오늘 마감",
        title: "해운대양꼬치 & 마라훠궈 방문 후기 (12-04 마감)",
        desc: "강남맛집 선정 건 · 예약 010-4697-8555 (09:00 예약 알림 예정).",
        tag: "마감",
        tone: "hot"
      },
      {
        id: "t2",
        time: "오늘 발표",
        title: "레뷰 아티제 '꿈꾸는베베의 크리스마스' 결과 발표",
        desc: "12-03 신청 완료 건 · 레뷰 앱/웹에서 선정 결과 확인.",
        tag: "발표",
        tone: "sky"
      },
      {
        id: "t3",
        time: "11:00",
        title: "치이카와 마켓 신상품 발매 (원/엔 820원선 붕괴!)",
        desc: "접시·찻잔·복서팬츠·씰링핀즈 등 오늘 11시 오픈 · 클리닉 2탄은 12-11(금) 11시.",
        tag: "직구",
        tone: "pink"
      },
      {
        id: "t4",
        time: "오전 첫 끼",
        title: "주원이 이유식 — 애호박 무 미음 (무 1일차)",
        desc: "무 3~5g(1작은술) 첫 시도! 먹인 뒤 2시간 발진·구토·변 관찰 + 정제 카놀라유 2.5cc.",
        tag: "육아",
        tone: "pink"
      },
      {
        id: "t5",
        time: "확인 필요",
        title: "올크레딧 신용정보 변동(12-03) & AlfredCamera 로그인",
        desc: "올크레딧 상세내역 확인 · 어제 낮 Android/iPhone16e Google 로그인 본인 작업 여부 체크.",
        tag: "보안",
        tone: "hot"
      },
      {
        id: "t6",
        time: "주말 마감",
        title: "농식품부 기자단(~12-06) · 풀무원 생만두(~12-07)",
        desc: "둘 다 초안 완료! 구글폼 입력·제출만 남음 (익스플로어 카드에서 바로 실행 가능).",
        tag: "서포터즈",
        tone: "hot"
      },
      {
        id: "t7",
        time: "아침",
        title: "지농 공부 세트 5개 훑기 (12-04)",
        desc: "식량안보 육종 · 원/달러 1,320원 하회 · 재정환율 · 어이없다 · 진인사대천명.",
        tag: "공부",
        tone: "sky"
      },
      {
        id: "t8",
        time: "11:30",
        title: "기프티콘 설문 자동 응모 (누적 146건)",
        desc: "매일 11:30 자동 응모 · 임산부 꾸러미 남은 포인트는 12-10 전 소진 필요!",
        tag: "설문",
        tone: "pink"
      }
    ],
    timeline: [
      { time: "09:00", text: "해운대양꼬치&마라훠궈 예약 알림 (오늘 마감)" },
      { time: "오전 첫 끼", text: "주원이 이유식 — 애호박 무 미음 (무 1일차 · 2시간 관찰)" },
      { time: "11:00", text: "치이카와 마켓 신상품 발매 오픈" },
      { time: "11:30", text: "기프티콘 설문 자동 응모 (누적 146건)" }
    ],
    links: [
      { label: "주원이 이유식 노트", url: "https://tjrghk19-png.github.io/f71wi5zdo2w/", icon: "🍚" },
      { label: "공유용 이유식 계산기", url: "https://tjrghk19-png.github.io/", icon: "🧮" },
      { label: "지농 4,023문제 퀴즈", url: "https://tjrghk19-png.github.io/quiz/", icon: "📚" },
      { label: "이소이 0원 체험딜", url: "https://www.isoi.co.kr/event/sample_pick_event", icon: "🎁" },
      { label: "글로우픽 듀웨이브 크림", url: "https://0jja.com/gongzza/15965-%EB%AC%B4%EB%A3%8C-%EC%B2%B4%ED%97%98-%EB%93%80%EC%9B%A8%EC%9D%B4%EB%B8%8C-%ED%81%AC%EB%A6%BC-%ED%8F%89%EA%B0%80%EB%8B%A8-30%EB%AA%85-%EB%AA%A8%EC%A7%91", icon: "🧴" },
      { label: "글로우픽 닥터노비드 샴푸", url: "https://www.glowpick.com/events/15446", icon: "🫧" }
    ]
  },

  /* 체험단·서포터즈·설문 */
  chekhumdan: {
    summary: [
      { label: "마감 임박", value: "6건" },
      { label: "발표 대기", value: "6건" },
      { label: "기프티콘 설문", value: "146건" }
    ],
    items: [
      {
        name: "해운대양꼬치 & 마라훠궈",
        kind: "방문형",
        deadline: "2026-12-04",
        note: "오늘 마감 · 방문 후기 등록 (예약 010-4697-8555)",
        tone: "hot"
      },
      {
        name: "농식품부 정책기자단",
        kind: "서포터즈",
        deadline: "2026-12-06",
        note: "지원서·포트폴리오 전달 완료 · '예시 이미지' 수정 후 구글폼 제출 대기",
        tone: "hot"
      },
      {
        name: "풀무원 생만두 서포터즈",
        kind: "서포터즈",
        deadline: "2026-12-07",
        note: "모집 ~12-07 · 12-08 발표 · ~12-29 리뷰 / 자기소개·활동계획 초안 전달",
        tone: "hot"
      },
      {
        name: "호르몬치치 부산대연점",
        kind: "체험단",
        deadline: "2026-12-09",
        note: "예약 문의 010-5672-1030 · 마감 12-09",
        tone: "sky"
      },
      {
        name: "기장장터 크루 — 블록 3-A 기장건어물",
        kind: "크루",
        deadline: "2026-12-13",
        note: "청해상가 1층 · 평일 오전 · 시식 금지 / 블로그 4건 + 숏폼 1편, 12-13 제출",
        tone: "sky"
      },
      {
        name: "발표 대기 6건 (아티제·아이엠듀·백화떡집·한우 등)",
        kind: "발표",
        deadline: "12-04~11",
        note: "12-04 아티제 · 12-05 아이엠듀 · 12-06 백화떡집 · 12-07 후니부처스 한우 · 12-09 할리스 · 12-11 그레이트북스",
        tone: "sky"
      },
      {
        name: "기프티콘 설문 누적 146건",
        kind: "설문",
        deadline: "",
        note: "매일 11:30 자동 응모 · 엠보팅 서울온(문자인증)·국민생각함(재로그인) 보류",
        tone: "pink"
      }
    ],
    pending: [
      {
        name: "컴포트미 코로와 앵클 부츠",
        state: "구글 드라이브 초안 · 수령 후 한 줄 대기",
        note: "12-03 15:14 드라이브 초안 저장 완료 · 발행 전 '[수령 후 채울 한 줄]' 보완",
        url: "https://docs.google.com/document/d/1apa8zmDtTd8jhV0WwnEbWbAtyPF3aak4Qsp1gzqEY2Y/edit"
      },
      {
        name: "마마무드 304 올스텐 식기건조대",
        state: "초안 완료 · 실사용 발행 대기",
        note: "초안·제목·해시태그 전달 완료 · 스마트스토어 후기 대기",
        url: ""
      },
      {
        name: "모찌호페 사이트 비교 글",
        state: "초안 완료 · 발행 대기",
        note: "제목 3안·본문·해시태그 15개·캡처 6장 전달 완료",
        url: ""
      },
      {
        name: "오로셀레스테 올리브오일",
        state: "발행 완료 · 슈퍼링크 검수 대기",
        note: "글 224502189339 발행 완료 · 본문 60자·UTM 보충 대기",
        url: "https://blog.naver.com/tjrghk1999/224502189339"
      }
    ],
    freeSamples: [
      { name: "글로우픽 리아톨 듀웨이브 크림 50ml (30명)", cond: "~12-10 마감 · 12-09 발표 · 리뷰 10개 작성 조건", url: "https://0jja.com/gongzza/15965-%EB%AC%B4%EB%A3%8C-%EC%B2%B4%ED%97%98-%EB%93%80%EC%9B%A8%EC%9D%B4%EB%B8%8C-%ED%81%AC%EB%A6%BC-%ED%8F%89%EA%B0%80%EB%8B%A8-30%EB%AA%85-%EB%AA%A8%EC%A7%91" },
      { name: "스스로(SUSURO) 7-DAY 챌린지 (세럼·크림·미스트 3종 본품)", cond: "~12-06 모집 · 공식 홈페이지/SNS 신청 · 영상 후기", url: "https://www.etnews.com/20261201000280" },
      { name: "글로우픽 닥터노비드 약산성 비듬 샴푸 400ml (100명)", cond: "~12-07 마감 · 리뷰 10개 작성 조건", url: "https://www.glowpick.com/events/15446" },
      { name: "이소이 무료샘플 0원 체험딜 (4종 중 선택)", cond: "0원 + 배송비 3,000원(완료 후 100% 적립금 페이백)", url: "https://www.isoi.co.kr/event/sample_pick_event" }
    ]
  },

  /* 주원이·이유식·보험 */
  juwon: {
    name: "주원이",
    birth: "2026-05-11",
    stage: "초기 이유식 2단계",
    menu: {
      title: "오늘의 이유식 (12-04 · 애호박 무 미음 · 무 1일차)",
      items: [
        "오늘 메뉴: 애호박 무 미음 (소고기 또는 돼지고기 안심)",
        "1끼 계량: 불린 쌀 20g · 물 200ml · 고기 10g · 애호박 10g · 무 3~5g(1작은술)",
        "먹이기 직전 정제 카놀라유 2.5cc · 무 첫날이라 오전 첫 끼 후 2시간 관찰",
        "냉동실 큐브(쌀·고기·채소)는 14일 이내 소진 권장"
      ]
    },
    ingredients: {
      count: "306종",
      note: "12-03 순무·적양파·참돔·콩비지·구아바 추가 완료 (10:00 5종 추가 예정)"
    },
    links: [
      { label: "주원이 전용 이유식 노트", url: "https://tjrghk19-png.github.io/f71wi5zdo2w/", note: "PIN 1013 · 15일치 추천 메뉴·사진" },
      { label: "공유용 이유식 계산기", url: "https://tjrghk19-png.github.io/", note: "식재료 백과 306종·계산기" }
    ],
    vaccine: {
      date: "2026-12-11",
      weekday: "금요일",
      alarms: ["12-10 18:00 알림", "12-11 09:00 알림"],
      note: "로타텍 3차는 아기수첩에서 확인"
    },
    insurance: [
      { title: "현대해상 육아휴직 2% 할인", state: "확인서 대기", note: "육아휴직 확인서 · 등본/가족관계증명서 · 신분증 → 고용24 또는 풀무원 인사팀" },
      { title: "동아대병원 실손 청구", state: "63,200원 청구 대기", note: "8월 콩팥 23,700원은 실익 없어 정리" },
      { title: "주원이 카뱅 통장·아동수당", state: "계좌변경 접수 완료", note: "복지로 계좌변경 T0015725944 접수(12-01 확인 · 12월분부터 반영)" }
    ]
  },

  /* 직구·이사·감시 */
  jikgu: {
    orders: [
      {
        id: "J671295",
        name: "라멘 마스코트 (치이카와 마켓)",
        amount: "10,878원",
        state: "발송 안내 · 택배사 미스캔",
        note: "12-01 발송 메일(CJ 304496262444) · 전산 스캔 대기 중",
        tone: "done"
      },
      {
        id: "J671987",
        name: "치이카와 클리닉 4종 (¥7,480 · CHIIKAWA-5097829)",
        amount: "12월 중순 출고",
        state: "조이포스트 접수",
        note: "조이포스트 사서함(JOY147004) 진행 · 오늘 11시 신상 / 2탄 12-11 11시",
        tone: "wait"
      }
    ],
    coupon: "조이포스트 12월 우수회원 적립금 이벤트 외 일반 쿠폰 없음 (12-01 확인)",
    lh: {
      title: "김해율하2 LH 1단지 37형 104동 107호",
      rows: [
        { k: "계약 기간", v: "2026-12-02 ~ 12-14 (평일 10~16시)" },
        { k: "입주지정기간", v: "2027-01-18 ~ 01-29 확정 (2월 이사 계획 조정 필요)" },
        { k: "최대 감액 보증금", v: "604.5만 원 · 월 238,390원 (계약금 90만)" },
        { k: "감액 신청", v: "2027-01-03경부터 가능" },
        { k: "등기우편", v: "12-07까지 수령 확인" },
        { k: "이사·배치", v: "실사 3D 배치도(lh37-3d) 완료 · 열쇠 수령 시 현관문 확인" }
      ],
      note: "12-02 현장 열람 완료 · 계약 체결 여부 확인 중"
    },
    watch: {
      title: "더샘 쿠리만쥬 프라이머 (네이버)",
      state: "재입고 감시 중",
      note: "하이라이터 2종은 12-02 본인 예약결제 완료 · 프라이머는 품절 지속"
    }
  },

  /* 지농 공부·브리핑 */
  iyusik: {
    stage: "초기 이유식 · 식재료 301종",
    menuTitle: "12월 4일(금) · 애호박 무 미음",
    menuItems: [
      "애호박 무 미음 (소고기 또는 돼지고기 안심)",
      "불린 쌀 20g · 물 200ml · 고기 10g · 애호박 10g",
      "무 3~5g (첫날 1작은술, 먹인 뒤 2시간 관찰)",
      "정제 카놀라유 2.5cc (식물성 오일)"
    ],
    cubes: [
      { name: "쌀미음 베이스 큐브", days: "14일 이내", tip: "1회분씩 실리콘 트레이 소분 → 지퍼백 밀봉" },
      { name: "소고기 · 돼지고기 안심 큐브", days: "14일 이내", tip: "삶아서 갈아 10~15g씩 소분, 육수는 미음용으로 분리" },
      { name: "애호박 · 무 · 당근 채소 큐브", days: "14일 이내", tip: "무는 수분 많아 찌고 갈아 체에 살짝 걸러 소분" },
      { name: "감자 등 전분 채소", days: "냉동 금지", tip: "냉동하면 식감·수분이 무너져 당일 조리 권장" }
    ],
    links: [
      { label: "주원이 전용 이유식 노트 (301종·PIN 1013)", url: "https://tjrghk19-png.github.io/f71wi5zdo2w/" }
    ],
    note: "식단 변경이나 냉동실 큐브 체크할 내용 있으면 사랑이에게 바로 말씀해 주세요."
  },
  jobs: {
    goal: "목표: 2027년 8월 출근 · 장유 대청동/율하 주 5일 주간 사무·총무·원무·행정·운영·지역농협/은행 계약직",
    portals: [
      { ic: "💼", label: "잡코리아", url: "https://www.jobkorea.co.kr/Search/?stext=%EA%B9%80%ED%95%B4+%EC%9E%A5%EC%9C%A0" },
      { ic: "🔍", label: "사람인", url: "https://www.saramin.co.kr/zf_user/search?searchword=%EA%B9%80%ED%95%B4+%EC%9E%A5%EC%9C%A0" },
      { ic: "📘", label: "인크루트", url: "https://search.incruit.com/list/search.asp?col=job&kw=%EA%B9%80%ED%95%B4+%EC%9E%A5%EC%9C%A0" },
      { ic: "🏛️", label: "고용24", url: "https://www.work24.go.kr/" },
      { ic: "🏙️", label: "김해시청", url: "https://www.gimhae.go.kr/" },
      { ic: "🏢", label: "나라일터", url: "https://www.gojobs.go.kr/" },
      { ic: "📋", label: "클린아이", url: "https://job.cleaneye.go.kr/" },
      { ic: "🌾", label: "농협채용", url: "https://nonghyup.saramin.co.kr/" },
      { ic: "📱", label: "알바몬", url: "https://www.albamon.com/total-search?keyword=%EA%B9%80%ED%95%B4+%EC%9E%A5%EC%9C%A0" },
      { ic: "📱", label: "알바천국", url: "https://www.alba.co.kr/search?q=%EA%B9%80%ED%95%B4+%EC%9E%A5%EC%9C%A0" }
    ],
    live: [
      { dday: "D-0", sub: "12/4", cls: "hot", title: "김해시도시개발공사 종합운동장팀 기간제 10명", org: "공공기관 · 연 3,000만↑", note: "11/26~12/4 오늘 마감", url: "https://gongjunmojob.com/jd/dae27b13-1b0a-4411-ada2-28df7351527d" },
      { dday: "D-3", sub: "12/7", cls: "hot", title: "김해시 농촌활성화지원센터 직원 (인크루트)", org: "정규직 · 경력무관·초대졸↑", note: "조사·분석·통계 · ~12/7 마감", url: "https://job.incruit.com/jobdb_info/jobpost.asp?job=2611200003410" },
      { dday: "D-4", sub: "12/8", cls: "hot", title: "김해문화의전당 하우스어셔(안내원) 기간제", org: "김해문화관광재단", note: "공연장 안내 · ~12/8 마감", url: "https://minzip.co.kr/jobs/public/81721" },
      { dday: "D-4", sub: "12/8", cls: "hot", title: "김해시복지재단 시니어클럽 기간제 7명", org: "공공·복지 · 연 2,600만↑", note: "노인일자리 담당·시보 배부 · ~12/8 마감", url: "https://minzip.co.kr/jobs/public/81732" },
      { dday: "D-6", sub: "12/10", cls: "soon", title: "김해시립김영원미술관 안내데스크·라운지 기간제", org: "김해문화관광재단", note: "12/3~12/10 마감 · 김해 거주자", url: "https://www.work24.go.kr/wk/a/b/1500/empDetailAuthView.do?infoTypeCd=CLE&infoTypeGroup=tb_workinfocle&wantedAuthNo=20261130091150" },
      { dday: "D-6", sub: "12/10", cls: "soon", title: "동부노인종합복지관 안전전담인력 기간제", org: "김해시복지재단 · 연 2,600만↑", note: "~12/10 마감", url: "https://gongjunmojob.com/jd/609d733e-b764-4839-af80-d67c0e3e599e" },
      { dday: "D-7", sub: "12/11", cls: "soon", title: "스카이코어 수능관 율하점 독학관리 센터장", org: "율하동 · 연 ~3,500만", note: "잡코리아 · ~12/11 마감", url: "https://www.jobkorea.co.kr/Recruit/GI_Read/50350149" },
      { dday: "D-8", sub: "12/12", cls: "soon", title: "롯데호텔앤리조트 김해 방재대리", org: "신문동 · 월 ~310만", note: "잡코리아 · ~12/12 마감", url: "https://www.jobkorea.co.kr/Recruit/GI_Read/50354952" },
      { dday: "D-11", sub: "12/15", cls: "sky", title: "김해민속박물관 육아휴직 대체인력(학예·사무)", org: "김해문화원 · 월 ~260만", note: "잡코리아 · ~12/15 마감", url: "https://www.jobkorea.co.kr/Recruit/GI_Read/50461595" },
      { dday: "D-21", sub: "12/25", cls: "sky", title: "마리스튜디오 김해점 상담실장", org: "연 3,000~3,300만", note: "잡코리아 · ~12/25 마감", url: "https://www.jobkorea.co.kr/Recruit/GI_Read/50429689" },
      { dday: "상시", sub: "채용시", cls: "pink", title: "김해효사랑주간보호센터 사무원 (인크루트)", org: "계약직 · 신입·학력무관", note: "인크루트 바로지원", url: "https://job.incruit.com/jobdb_info/jobpost.asp?job=2611300003259" }
    ],
    upcoming: [
      { name: "지역농협 · 은행 계약직", when: "수시/정기", note: "지역농협 금융텔러·창구 기간제 및 시중은행(농협·경남·부산) 창구 계약직" },
      { name: "장유·김해시청·도서관 기간제", when: "연말~연초/분기", note: "행정지원·민원안내·도서관 자료실·보건소 기간제 정기 모집" },
      { name: "대청동 사무·갑을장유병원 원무", when: "수시", note: "잡코리아·사람인·인크루트 주 5일 사무·총무·원무 수시 공고" },
      { name: "롯데워터파크 캐스트", when: "매년 4~5월 예정", note: "겨울 비수기는 미모집, 여름 시즌 앞두고 대규모 채용" }
    ]
  },
  jinong: {
    dateLabel: "12월 4일 금요일 세트",
    items: [
      {
        kind: "농민신문 사설",
        title: "기후위기 시대, 식량안보의 출발은 ‘육종’이다",
        summary: "기상이변과 온난화로 재배법 개선만으로는 한계가 있어 기후적응형 복합저항성 종자(내재해·내병성) 개발이 식량안보의 출발점. 최근 6년간 극한기후 종자 R&D는 6.6%에 그쳐 골든시드프로젝트(GSP) 이후 투자 확대가 시급.",
        url: "https://www.nongmin.com/article/20261202500474"
      },
      {
        kind: "경제뉴스",
        title: "원/달러 환율 장중 1,320원 밑으로…원/엔은 19년 만 최저(820원선 붕괴)",
        summary: "수출기업 달러 매도(네고) 물량과 코스피 5,518 반등으로 원/달러가 2년 2개월 만 최저(장중 1,318.5원)로 하락. 원화 강세·엔저가 겹치며 원/엔 재정환율은 100엔당 820.53원(19년 만 최저) 기록.",
        url: "https://www.yna.co.kr/view/AKR20261203150700002?section=economy%2Ffinance"
      },
      {
        kind: "시사·금융 용어",
        title: "재정환율 (Cross Rate)",
        summary: "직접 외환시장이 없는 두 통화(예: 원/엔)를 기축통화인 미국 달러를 매개로 간접 산출하는 환율. 원/엔 재정환율 하락은 일본 직구·여행 비용 부담 완화 요인.",
        url: ""
      },
      {
        kind: "맞춤법",
        title: "어이없다 (○) / 어의없다 (×)",
        summary: "기가 막히고 말문이 막힐 때 쓰는 표준어는 '어이없다'. '어의'는 임금의 의사나 낱말의 뜻.",
        url: ""
      },
      {
        kind: "사자성어",
        title: "진인사대천명 (盡人事待天命)",
        summary: "사람으로서 할 수 있는 최선의 노력을 다한 뒤에 하늘의 뜻(결과)을 기다림.",
        url: ""
      }
    ],
    note: "지농 2026하 필기·발표 일정 경과 — 지원·응시 여부 확인 대기",
    quizUrl: "https://tjrghk19-png.github.io/quiz/"
  }
};
