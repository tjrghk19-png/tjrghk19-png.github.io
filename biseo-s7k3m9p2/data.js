/* ============================================================
   사랑이♡석화님 미니홈피 비서실 — 데이터 파일
   ------------------------------------------------------------
   · 이 파일만 고치면 화면이 바뀝니다. (index.html·app.js는 그대로)
   · 매일 아침 브리핑(my-day-preparation)에서 아래 값들을 갱신한다.
   · 갱신 후 index.html의  data.js?v=날짜  부분의 날짜를 바꾸면
     아이폰에 저장된 옛 파일 대신 새 파일을 불러옵니다.
   ============================================================ */
window.BISEO_DATA = {
  updatedAt: "2026-12-06T08:00:00+09:00",
  updatedLabel: "12월 6일 일요일 · 아침 브리핑 기준",
  todayKey: "2026-12-06",

  owner: {
    name: "석화",
    fullName: "차석화",
    handle: "@chaseoghwa9",
    avatar: "apple-touch-icon.png",
    ilchon: "사랑이"
  },

  weather: {
    place: "부산 해운대구",
    now: "14℃",
    cond: "오전 흐림 → 11시부터 이슬비, 오후 3~5시 비 (강수 99%)",
    icon: "🌧️",
    low: "14℃",
    high: "19℃",
    rain: "99%",
    wind: "북동풍 16km/h · 체감 11℃",
    dust: "미세먼지 좋음",
    dustDetail: "미세먼지 7㎍/㎥ · 초미세먼지 5㎍/㎥ (좌동)",
    checkedAt: "12-06 08:00"
  },

  feeling: {
    emoji: "🌧️",
    text: "11시부터 이슬비 · 오후 3~5시 비 (14~19℃)",
    sub: "오늘 마감 사미헌·밀리맘·농식품부 · 내일 등기우편·풀무원 · 당근 3개 큐브!"
  },

  /* 일촌평 — 홈 화면 맨 위 큰 카드 */
  ilchon: {
    from: "사랑이",
    text: "일요일 아침이에요 석화 님! 오늘 부산은 11시부터 이슬비가 시작돼서 오후 3~5시에 비가 제일 많이 와요(14~19℃) ☔ 미세먼지는 아주 좋아서 창문은 활짝 열어도 돼요! 오늘 마감이 사미헌 맛나 7기·밀리맘 아기 스킨케어·농식품부 정책기자단 세 건이라 원하는 것만 말해 주시면 바로 신청할게요. 내일 12-07은 등기우편 수령 마지막 날이고 풀무원 생만두도 마감이에요. 냉장고 당근 3개는 오늘 다 쪄서 큐브로 얼려 두면 12-10까지 쓸 수 있어요 ♡"
  },

  home: {
    roomCaption: "비 오는 일요일! 부엌엔 당근 3개 찌는 냄새, 책상 위엔 오늘 마감 서포터즈 3건 체크리스트 ♡",
    today: [
      {
        id: "t1",
        time: "오늘 안에",
        title: "김해율하2 LH 계약 확인 + 등기우편 수령(~12-07)",
        desc: "계약금 입금·계약서 작성 여부 확인 · 아직이면 12-07(월)부터 평일 10~16시, 12-14 16시까지 미입금 시 자동 포기 · 등기우편은 내일(12-07)이 마지막 날.",
        tag: "이사",
        tone: "hot"
      },
      {
        id: "t2",
        time: "오늘 마감",
        title: "농식품부 정책기자단 지원서 제출 (~12-06)",
        desc: "'예시 이미지' 수정하고 구글폼(forms.gle/Q8eErBRVc2Z8zNN56) 제출만 남았어요.",
        tag: "서포터즈",
        tone: "hot"
      },
      {
        id: "t3",
        time: "오늘 마감",
        title: "사미헌 맛나 7기 · 밀리맘 아기 스킨케어 6종 (~12-06)",
        desc: "사미헌 30명·최대 30만 원 적립금+골드 6개월 / 밀리맘 30명·24.8만 원 상당(생후 6~12개월, 주원이 딱!) · 말씀만 주시면 바로 신청해요.",
        tag: "서포터즈",
        tone: "hot"
      },
      {
        id: "t4",
        time: "12-07 마감",
        title: "풀무원 생만두 · 순수백과 1기 서포터즈 (~12-07)",
        desc: "둘 다 내일 마감 · 풀무원 생만두 7만 원 상당+적립금 1만(12-08 발표, ~12-29 리뷰) / 순수백과 20명 제로치약 등.",
        tag: "서포터즈",
        tone: "hot"
      },
      {
        id: "t5",
        time: "확인",
        title: "강남맛집 해운대양꼬치&마라훠궈 후기 URL 등록 (12-04 마감)",
        desc: "12-04 블로그 발행은 완료 · 강남맛집 사이트에 후기 URL을 등록했는지 확인해 주세요.",
        tag: "체험단",
        tone: "hot"
      },
      {
        id: "t6",
        time: "오전 첫 끼",
        title: "주원이 이유식 — 소고기 무 미음 (무 2일차 10g)",
        desc: "불린 쌀 20g·물 200ml·소고기 안심 10g·무 10g · 1회 60~70g · 정제 카놀라유 2.5cc(먹기 직전).",
        tag: "육아",
        tone: "pink"
      },
      {
        id: "t7",
        time: "오늘 중",
        title: "무·당근 소비기한 오늘! 당근 3개 쪄서 큐브 냉동",
        desc: "당근 3개를 오늘 다 쪄서 10g 큐브로 얼리면 12-10까지 사용 가능 · 12-11 접종 전까지는 새 재료 금지.",
        tag: "냉동",
        tone: "pink"
      },
      {
        id: "t8",
        time: "아침",
        title: "지농 공부 세트 5개 훑기 (12-06)",
        desc: "농산물 기능성 표시 활성화 · 이상기후 농수산물 값·재해보험 1.3조 · 농어촌기본소득 · 안/않 · 금상첨화.",
        tag: "공부",
        tone: "sky"
      },
      {
        id: "t9",
        time: "11:30",
        title: "기프티콘 설문 자동 응모 (누적 146건)",
        desc: "매일 11:30 자동 응모 · 임산부 꾸러미 포인트는 12-10 전에 소진하기!",
        tag: "설문",
        tone: "pink"
      }
    ],
    timeline: [
      { time: "오전 첫 끼", text: "주원이 이유식 — 소고기 무 미음 (무 10g · 60~70g)" },
      { time: "11:00", text: "부산 이슬비 시작 → 오후 3~5시 비 집중 (우산!)" },
      { time: "11:30", text: "기프티콘 설문 자동 응모 (누적 146건)" },
      { time: "오늘 중", text: "당근 3개 쪄서 10g 큐브 냉동 (12-10까지 사용)" },
      { time: "저녁", text: "오늘 마감 3건 제출 확인 — 사미헌·밀리맘·농식품부" }
    ],
    links: [
      { label: "주원이 이유식 노트", url: "https://tjrghk19-png.github.io/f71wi5zdo2w/", icon: "🍚" },
      { label: "공유용 이유식 계산기", url: "https://tjrghk19-png.github.io/", icon: "🧮" },
      { label: "지농 4,023문제 퀴즈", url: "https://tjrghk19-png.github.io/quiz/", icon: "📚" },
      { label: "이소이 0원 체험딜", url: "https://www.isoi.co.kr/event/sample_pick_event", icon: "🎁" },
      { label: "사바비안 무료샘플", url: "https://www.cvbien.com/board/list.php?bdId=sample", icon: "🧴" },
      { label: "아모레몰 뷰티테스터", url: "https://www.amoremall.com/kr/ko/display/beautyTester?displayMenuId=beautyTester", icon: "💄" }
    ]
  },

  /* 체험단·서포터즈·설문 */
  chekhumdan: {
    summary: [
      { label: "마감 임박", value: "7건" },
      { label: "7일 내 마감", value: "9건" },
      { label: "기프티콘 설문", value: "146건" }
    ],
    items: [
      {
        name: "해운대양꼬치 & 마라훠궈",
        kind: "방문형",
        deadline: "2026-12-04",
        note: "12-04 블로그 발행 완료 · 강남맛집 사이트 후기 URL 등록 확인 필요 (예약 010-4697-8555)",
        tone: "hot"
      },
      {
        name: "농식품부 정책기자단",
        kind: "서포터즈",
        deadline: "2026-12-06",
        note: "오늘 마감 · 지원서·포트폴리오 완료 · '예시 이미지' 수정 후 구글폼 제출만 남음",
        tone: "hot"
      },
      {
        name: "사미헌 '맛나 7기'",
        kind: "서포터즈",
        deadline: "2026-12-06",
        note: "오늘 마감 · 30명 · 최대 30만 원 적립금 + 골드 6개월 (theteams.kr/activities/page/366576)",
        tone: "hot"
      },
      {
        name: "밀리맘 아기 스킨케어 6종",
        kind: "서포터즈",
        deadline: "2026-12-06",
        note: "오늘 마감 · 30명 · 24.8만 원 상당 · 생후 6~12개월 대상이라 주원이에 딱 맞아요",
        tone: "hot"
      },
      {
        name: "풀무원 생만두 서포터즈",
        kind: "서포터즈",
        deadline: "2026-12-07",
        note: "내일 마감 · 7만 원 상당 + 적립금 1만 · 12-08 발표 · ~12-29 리뷰 / 자기소개·활동계획 초안 완료",
        tone: "hot"
      },
      {
        name: "순수백과 서포터즈 1기",
        kind: "서포터즈",
        deadline: "2026-12-07",
        note: "내일 마감 · 20명 · 제로치약 등 생활용품 체험",
        tone: "hot"
      },
      {
        name: "레뷰 무료 뷰티 체험단 4종",
        kind: "무료체험",
        deadline: "2026-12-07",
        note: "리터니티 율무 마스크(~12/7) · 퐁당 토너·세럼(~12/7) · 메노킨 미스트·마스크(~12/7~8) · 리바이포유 클렌저&로션(~12/10)",
        tone: "sky"
      },
      {
        name: "알짜 체험단 · 아기·유아 8건",
        kind: "체험단",
        deadline: "2026-12-07",
        note: "미니멀스 올인원워시·스와비넥스 유리젖병·잉글레시나 유모차·트니트니 자석블록·올데이바이오 유산균젤리·데일리라이크 기모삭스(~12/7) / 브라이트스타트 공놀이·먼치킨 손잡이컵(~12/8) / 체크스토리 손도장 한글놀이(15/49명, 확률 최고! ~12/9)",
        tone: "sky"
      },
      {
        name: "알짜 체험단 · 식품·살림",
        kind: "체험단",
        deadline: "2026-12-07",
        note: "사조대림 츠쿠네(~12/8) · 도드람 백막창(~12/8) · 담이몰 남해어묵(~12/7) · 카누 돌체구스토 캡슐(~12/8) · 구델츠 피스타치오 드레싱(~12/9) · 참든 건강즙(~12/9) / 피에르파올리 아기 식기세척제·멀티락 큐브멀티탭·크린리빙 스텐 바스켓·도온도프 욕실화(~12/9) · 공간정복 침대 밑 옷정리함(~12/8) · 쿠쿠 빌트인 식기세척기(~12/7)",
        tone: "sky"
      },
      {
        name: "알짜 체험단 · 부산 맛집·리뷰노트",
        kind: "체험단",
        deadline: "2026-12-09",
        note: "남포 1등가마솥돼지국밥(~12/10) · 해운대 스시마이우 3만 원(~12/10) · 서면 드림 메이드카페(~12/10) · 부산 로띠포레스트 2.5만(~12/9) · 마렌토 4만(~12/9) / 햅시 발마사지기(~12/11) · 돌체구스토 지니오S(~12/31)",
        tone: "sky"
      },
      {
        name: "그레이트북스 지비즈 12기",
        kind: "서포터즈",
        deadline: "2026-12-09",
        note: "12-03 신청 완료 · 12-09 마감",
        tone: "sky"
      },
      {
        name: "호르몬치치 부산대연점",
        kind: "체험단",
        deadline: "2026-12-09",
        note: "리뷰노트 진행 중 · 예약 문의 010-5672-1030 · 마감 12-09",
        tone: "sky"
      },
      {
        name: "그레이트북스 <내 친구 과학공룡> 전집",
        kind: "서포터즈",
        deadline: "2026-12-11",
        note: "~12-11 모집 · 전집 체험단 (greatbooks.co.kr/event/info/4046)",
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
        name: "따거훠궈 · 도쿄장작",
        kind: "체험단",
        deadline: "2026-12-13",
        note: "리뷰노트 진행 중 · ~12-13 마감",
        tone: "sky"
      },
      {
        name: "컴포트미 코로와 앵클 부츠",
        kind: "체험단",
        deadline: "2026-12-16",
        note: "리뷰노트 · ~12-16 · 구글 드라이브 초안 저장 완료 (수령 후 한 줄 보완)",
        tone: "sky"
      },
      {
        name: "베이비뉴스 서포터즈 2기",
        kind: "서포터즈",
        deadline: "2026-12-31",
        note: "~12-31 모집 · 30명 · 네이버페이 5만 원",
        tone: "sky"
      },
      {
        name: "발표 대기 (백화떡집·후니부처스·할리스·그레이트북스)",
        kind: "발표",
        deadline: "2026-12-06",
        note: "12-06 백화떡집 · 12-07 후니부처스 한우 · 12-09 할리스 · 12-11 그레이트북스 / 아티제·아이엠듀는 목록에 없어 미선정으로 보여요",
        tone: "sky"
      },
      {
        name: "기프티콘 설문 누적 146건",
        kind: "설문",
        deadline: "",
        note: "매일 11:30 자동 응모 · 엠보팅 서울온(문자인증)·국민생각함(재로그인) 보류 · 임산부 꾸러미 포인트 12-10 전 소진",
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
      { name: "사바비안 무료샘플 4종", cond: "회원 게시판 신청 · 상시(재고 시) · 온라인 배송형", url: "https://www.cvbien.com/board/list.php?bdId=sample" },
      { name: "이소이 무료샘플 0원 체험딜 (4종 중 선택)", cond: "0원 + 배송비 3,000원(완료 후 100% 적립금 페이백)", url: "https://www.isoi.co.kr/event/sample_pick_event" },
      { name: "아모레몰 [라리베라] 임산부 여성청결제 (20명)", cond: "~12-16 · 뷰티테스터 응모", url: "https://www.amoremall.com/kr/ko/display/beautyTester?displayMenuId=beautyTester" },
      { name: "글로우픽 리아톨 듀웨이브 크림 50ml (30명)", cond: "~12-10 마감 · 12-09 발표 · 리뷰 10개 작성 조건", url: "https://0jja.com/gongzza/15965-%EB%AC%B4%EB%A3%8C-%EC%B2%B4%ED%97%98-%EB%93%80%EC%9B%A8%EC%9D%B4%EB%B8%8C-%ED%81%AC%EB%A6%BC-%ED%8F%89%EA%B0%80%EB%8B%A8-30%EB%AA%85-%EB%AA%A8%EC%A7%91" },
      { name: "글로우픽 닥터노비드 약산성 비듬 샴푸 400ml (100명)", cond: "~12-07 마감 · 리뷰 10개 작성 조건", url: "https://www.glowpick.com/events/15446" },
      { name: "에스쁘아 더마 커버 블레미쉬 밤 40g 정품 (각 20명)", cond: "~12-09 마감 · 글로우픽에서 엑스/인스타 신청", url: "https://cafe.daangn.com/oneul-ui-cheheo/posts/%EB%AC%B4%EB%A3%8C%EC%B2%B4%ED%97%98-%EC%97%90%EC%8A%A4%EC%81%98%EC%95%84-%EB%8D%94%EB%A7%88-%EC%BB%A4%EB%B2%84-%EB%B8%94%EB%A0%88%EB%AF%B8%EC%89%AC-%EB%B0%A4-%EC%97%91%EC%8A%A4%EC%9D%B8%EC%8A%A4%ED%83%80-%EA%B0%81-20%EB%AA%85-1209-AL1kXr0P" }
    ]
  },

  /* 주원이·이유식·보험 */
  juwon: {
    name: "주원이",
    birth: "2026-05-11",
    stage: "초기 이유식 2단계",
    menu: {
      title: "오늘의 이유식 (12-06 · 소고기 무 미음 · 무 2일차 10g)",
      items: [
        "오늘 메뉴: 소고기 무 미음 (불린 쌀 20g · 물 200ml · 소고기 안심 10g · 무 10g)",
        "1회 60~70g · 먹이기 직전 정제 카놀라유 2.5cc",
        "무·당근 소비기한 오늘(12-06)까지! 당근 3개는 오늘 다 쪄서 10g 큐브로 얼리기(12-10까지 사용)",
        "12-11 접종 전까지 새 재료는 넣지 않기"
      ]
    },
    ingredients: {
      count: "316종",
      note: "12-05 5종 추가 완료 (311→316종) · 호박씨 중복 항목은 백합으로 교체"
    },
    links: [
      { label: "주원이 전용 이유식 노트", url: "https://tjrghk19-png.github.io/f71wi5zdo2w/", note: "PIN 1013 · 15일치 추천 메뉴·사진" },
      { label: "공유용 이유식 계산기", url: "https://tjrghk19-png.github.io/", note: "식재료 백과 316종·계산기" }
    ],
    vaccine: {
      date: "2026-12-11",
      weekday: "금요일",
      alarms: ["12-10 18:00 알림", "12-11 09:00 알림"],
      note: "로타텍 3차는 아기수첩에서 확인 · 접종 전 새 재료 금지"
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
        note: "조이포스트 사서함(JOY147004) 진행 · 2탄 12-11 11시 판매",
        tone: "wait"
      }
    ],
    coupon: "조이포스트 12월 우수회원 적립금 이벤트 외 일반 쿠폰 없음 (12-01 확인)",
    lh: {
      title: "김해율하2 LH 1단지 37형 104동 107호",
      rows: [
        { k: "계약 기간", v: "12-02 ~ 2026-12-14 (평일 10~16시)" },
        { k: "계약 상태", v: "계약금 입금·계약서 작성 여부 확인 필요 (미체결이면 12-07 월요일부터)" },
        { k: "입주지정기간", v: "2027-01-18 ~ 01-29 확정 (2월 이사 계획 조정 필요)" },
        { k: "최대 감액 보증금", v: "604.5만 원 · 월 238,390원 (계약금 90만)" },
        { k: "감액 신청", v: "2027-01-03경부터 가능" },
        { k: "등기우편", v: "12-07(내일)까지 수령 확인 · 마지막 날" },
        { k: "이사·배치", v: "실사 3D 배치도(lh37-3d) 완료 · 열쇠 수령 시 현관문 확인" }
      ],
      note: "12-02 현장 열람 완료 · 12-14 16시까지 미입금 시 자동 포기되니 계약 진행 상황을 꼭 확인해 주세요"
    },
    watch: {
      title: "더샘 쿠리만쥬 프라이머 (네이버)",
      state: "재입고 감시 중",
      note: "하이라이터 2종은 12-02 본인 예약결제 완료 · 프라이머는 품절 지속"
    }
  },

  /* 지농 공부·브리핑 */
  iyusik: {
    stage: "초기 이유식 · 식재료 316종",
    menuTitle: "12월 6일(일) · 소고기 무 미음 (무 2일차)",
    menuItems: [
      "소고기 무 미음 (불린 쌀 20g · 물 200ml · 소고기 안심 10g)",
      "무 10g (2일차 · 먹인 뒤 2시간 관찰)",
      "1회 60~70g · 정제 카놀라유 2.5cc (먹기 직전)",
      "냉장고 무·당근 소비기한 오늘(12/6) → 당근 3개 쪄서 10g 큐브 냉동 (12-10까지)",
      "12-11 접종 전까지 새 재료 금지"
    ],
    cubes: [
      { name: "쌀미음 베이스 큐브", days: "14일 이내", tip: "1회분씩 실리콘 트레이 소분 → 지퍼백 밀봉" },
      { name: "소고기 · 돼지고기 안심 큐브", days: "14일 이내", tip: "삶아서 갈아 10~15g씩 소분, 육수는 미음용으로 분리" },
      { name: "애호박 · 무 · 당근 채소 큐브", days: "14일 이내", tip: "무는 수분 많아 찌고 갈아 체에 살짝 걸러 소분 · 당근 3개는 오늘 처리" },
      { name: "감자 등 전분 채소", days: "냉동 금지", tip: "냉동하면 식감·수분이 무너져 당일 조리 권장" }
    ],
    links: [
      { label: "주원이 전용 이유식 노트 (316종·PIN 1013)", url: "https://tjrghk19-png.github.io/f71wi5zdo2w/" }
    ],
    note: "식단 변경이나 냉동실 큐브 체크할 내용 있으면 사랑이에게 바로 말씀해 주세요."
  },
  jobs: {
    goal: "목표: 2027년 8월 출근 · 장유 대청동/율하 주 5일 주간 사무·총무·원무·행정·운영·지역농협/은행 계약직",
    certs: {
      note: "인증번호는 원본에서 다시 확인할 수 있어요 · 한능검 historyexam.go.kr → 나의 응시결과",
      owned: [
        {
          name: "한국사능력검정시험 2급",
          sub: "심화",
          badge: "인증",
          meta: "제51회 · 76점 · 수험번호 176050716",
          noLabel: "인증번호",
          no: "51-260984",
          extra: "유효기간 없음"
        },
        {
          name: "워드프로세서 1급",
          sub: "",
          badge: "보유",
          meta: "합격 2021.9.3. · 대한상공회의소",
          noLabel: "자격번호",
          no: "21-I9-015408",
          extra: "자격 유효기간 없음 · 카톡 자격카드 2028.3.18까지"
        },
        {
          name: "컴퓨터활용능력 2급",
          sub: "",
          badge: "보유",
          meta: "약 5년 전 취득",
          noLabel: "자격번호",
          no: "",
          extra: "유효기간 없음 · 자격번호 추후 확인"
        }
      ],
      planning: [
        { name: "CS리더스관리사", when: "2027.1.10 시험", note: "국민내일배움카드 발급 후 인강 수강 예정 · 접수 2026.12.21~29" }
      ]
    },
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
      { ic: "📱", label: "알바천국", url: "https://www.alba.co.kr/search?q=%EA%B9%80%ED%95%B4+%EC%9E%A5%EC%9C%A0" },
      { ic: "📑", label: "잡알리오", url: "https://job.alio.go.kr/mobile2021/home.do" },
      { ic: "🧺", label: "벼룩시장", url: "https://www.findjob.co.kr/job/category/MainJob?code1=20&codeName1=%EA%B2%BD%EB%82%A8&code2=2004&codeName2=%EA%B9%80%ED%95%B4%EC%8B%9C&fullName2=%EA%B2%BD%EB%82%A8%3E%EA%B9%80%ED%95%B4%EC%8B%9C&code3=20040000&codeName3=%EA%B9%80%ED%95%B4%EC%8B%9C+%EC%A0%84%EC%B2%B4" },
      { ic: "🚦", label: "김해교차로", url: "https://work.ghkcr.com/wanted/" }
    ],
    live: [
      { dday: "D-1", sub: "12/7", cls: "hot", title: "김해시 농촌활성화지원센터 직원 (인크루트)", org: "정규직 · 경력무관·초대졸↑", note: "조사·분석·통계 · ~12/7 마감", url: "https://job.incruit.com/jobdb_info/jobpost.asp?job=2611200003410" },
      { dday: "D-2", sub: "12/8", cls: "hot", title: "김해문화의전당 하우스어셔(안내원) 기간제", org: "김해문화관광재단", note: "공연장 안내 · ~12/8 마감", url: "https://minzip.co.kr/jobs/public/81721" },
      { dday: "D-2", sub: "12/8", cls: "hot", title: "김해시복지재단 시니어클럽 기간제 7명", org: "공공·복지 · 연 2,600만↑", note: "노인일자리 담당·시보 배부 · ~12/8 마감", url: "https://minzip.co.kr/jobs/public/81732" },
      { dday: "D-4", sub: "12/10", cls: "soon", title: "김해시립김영원미술관 안내데스크·라운지 기간제", org: "김해문화관광재단", note: "12/3~12/10 마감 · 김해 거주자", url: "https://www.work24.go.kr/wk/a/b/1500/empDetailAuthView.do?infoTypeCd=CLE&infoTypeGroup=tb_workinfocle&wantedAuthNo=20261130091150" },
      { dday: "D-4", sub: "12/10", cls: "soon", title: "동부노인종합복지관 안전전담인력 기간제", org: "김해시복지재단 · 연 2,600만↑", note: "~12/10 마감", url: "https://gongjunmojob.com/jd/609d733e-b764-4839-af80-d67c0e3e599e" },
      { dday: "D-5", sub: "12/11", cls: "soon", title: "스카이코어 수능관 율하점 독학관리 센터장", org: "율하동 · 연 ~3,500만", note: "잡코리아 · ~12/11 마감", url: "https://www.jobkorea.co.kr/Recruit/GI_Read/50350149" },
      { dday: "D-6", sub: "12/12", cls: "soon", title: "롯데호텔앤리조트 김해 방재대리", org: "신문동 · 월 ~310만", note: "잡코리아 · ~12/12 마감", url: "https://www.jobkorea.co.kr/Recruit/GI_Read/50354952" },
      { dday: "D-9", sub: "12/15", cls: "sky", title: "김해민속박물관 육아휴직 대체인력(학예·사무)", org: "김해문화원 · 월 ~260만", note: "잡코리아 · ~12/15 마감", url: "https://www.jobkorea.co.kr/Recruit/GI_Read/50461595" },
      { dday: "D-19", sub: "12/25", cls: "sky", title: "마리스튜디오 김해점 상담실장", org: "연 3,000~3,300만", note: "잡코리아 · ~12/25 마감", url: "https://www.jobkorea.co.kr/Recruit/GI_Read/50429689" },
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
    dateLabel: "12월 6일 일요일 세트",
    items: [
      {
        kind: "농민신문 사설",
        title: "농산물 '기능성 표시' 활성화 서두르자",
        summary: "농수산물 품질관리법 개정안이 식약처 반대로 법사위에 계류 중. 현행법은 가공식품에만 적용돼 신선 농산물 표시는 사문화 상태. 농진청 조사 65.1%가 '표시 필요', 77.1%가 '구매 의향' 응답. 일본은 2015년부터 시행해 당조고추·참외 등으로 대일 수출 중. 농협엔 프리미엄 농산물 부가가치를 높여 계약재배·공동브랜드 판로를 넓히는 기회.",
        url: "https://www.nongmin.com/article/20261130500461"
      },
      {
        kind: "경제뉴스",
        title: "이상기후가 흔든 농수산물 값…재해보험 지급 1조 3,357억",
        summary: "10월 강수량이 평년의 1.7배로 맥류 파종 지연·감귤 수부증, 시금치 100g 1,085원(평년 +38.2%)·오징어 값 급등. 올해 농작물재해보험 지급액은 1조 3,357억 원(+30.8%, 2021년의 2배). 재해가 상시화되면서 손해율과 영농자금 상환이 함께 흔들려 조합의 재해보험 안내·수확기 자금관리가 핵심.",
        url: "https://www.fnnews.com/news/202612060600423839"
      },
      {
        kind: "시사·경제 상식",
        title: "농어촌기본소득",
        summary: "영농 조건 없이 '지역 거주'만으로 현금을 지급하는 제도. 2027년 예산 1조 1,658억 원(올해 대비 398% 증가) 편성, 생산기반 예산과 경합한다는 논란.",
        url: ""
      },
      {
        kind: "맞춤법",
        title: "안 (○) / 않 (×)",
        summary: "'안'은 '아니'의 준말(안 가다), '않-'은 '아니하다'의 어간이라 뒤에 어미가 꼭 필요(가지 않다). '아니'를 넣어 말이 되면 '안'.",
        url: ""
      },
      {
        kind: "사자성어",
        title: "금상첨화 (錦上添花)",
        summary: "비단 위에 꽃을 더한다는 뜻으로, 좋은 일 위에 더 좋은 일이 겹침. 반대말은 설상가상(雪上加霜).",
        url: ""
      }
    ],
    note: "지농 2026하 필기·발표 일정 경과 — 지원·응시 여부 확인 대기",
    quizUrl: "https://tjrghk19-png.github.io/quiz/"
  }
};
