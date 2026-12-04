/* ============================================================
   사랑이♡석화님 미니홈피 비서실 — 데이터 파일
   ------------------------------------------------------------
   · 이 파일만 고치면 화면이 바뀝니다. (index.html·app.js는 그대로)
   · 매일 아침 브리핑(my-day-preparation)에서 아래 값들을 갱신한다.
   · 갱신 후 index.html의  data.js?v=날짜  부분의 날짜를 바꾸면
     아이폰에 저장된 옛 파일 대신 새 파일을 불러옵니다.
   ============================================================ */
window.BISEO_DATA = {
  updatedAt: "2026-12-05T08:00:00+09:00",
  updatedLabel: "12월 5일 토요일 · 아침 브리핑 기준",
  todayKey: "2026-12-05",

  owner: {
    name: "석화",
    fullName: "차석화",
    handle: "@chaseoghwa9",
    avatar: "apple-touch-icon.png",
    ilchon: "사랑이"
  },

  weather: {
    place: "부산 해운대구",
    now: "10℃",
    cond: "오전 구름 많음 → 12시부터 비 (밤 강한 비 86%)",
    icon: "🌧️",
    low: "10℃",
    high: "18℃",
    rain: "98%",
    wind: "오후 바람 강함",
    dust: "미세먼지 좋음",
    dustDetail: "미세먼지 24㎍/㎥ · 초미세먼지 15㎍/㎥ (좌동)",
    checkedAt: "12-05 07:52"
  },

  feeling: {
    emoji: "🌧️",
    text: "낮 12시부터 비 · 밤엔 강한 비 (10~18℃)",
    sub: "09:30 보험료 납부 알림 · 아이엠듀 발표 · 농식품부(~12-06) · 풀무원(~12-07)"
  },

  /* 일촌평 — 홈 화면 맨 위 큰 카드 */
  ilchon: {
    from: "사랑이",
    text: "주말 아침이에요! 오늘 부산은 낮 12시부터 비가 시작돼서 밤엔 제법 많이 내리니 외출 시 우산 꼭 챙기세요 ☔ 오전 9시 30분엔 보험료 납부 알림이 있고, 주말 마감이 농식품부 정책기자단(내일)·풀무원 생만두(모레)라 구글폼 제출만 끝내면 홀가분해져요! 새벽에 레진코믹스 개인정보(이메일만) 안내 메일도 와 있어서 브리핑에 같이 정리해 뒀어요 ♡"
  },

  home: {
    roomCaption: "비 오는 토요일! 부엌엔 무 찌는 냄새, 책상 위엔 주말 마감 서포터즈 2건 체크리스트 ♡",
    today: [
      {
        id: "t1",
        time: "09:30",
        title: "보험료 납부 알림 (오늘 오전 9시 30분)",
        desc: "어제 요청하신 토요일 보험료 납부 일정! 오전 중에 이체·납부 확인하기.",
        tag: "금융",
        tone: "hot"
      },
      {
        id: "t2",
        time: "내일 마감",
        title: "2027 농식품부 정책기자단 (~12-06 마감)",
        desc: "지원서·포트폴리오 완료 · '예시 이미지' 수정 후 구글폼(forms.gle/Q8eErBRVc2Z8zNN56) 제출.",
        tag: "서포터즈",
        tone: "hot"
      },
      {
        id: "t3",
        time: "12-07 마감",
        title: "풀무원 생만두 서포터즈 (~12-07 마감)",
        desc: "자기소개·활동계획 초안 완료 · 구글폼 제출 남음 (12-08 발표).",
        tag: "서포터즈",
        tone: "hot"
      },
      {
        id: "t4",
        time: "오전 첫 끼",
        title: "주원이 이유식 — 소고기 무 미음 (무·당근 ~12/6)",
        desc: "불린 쌀 20g·소고기 10g·무 3~5g(2일차면 5~10g) + 카놀라유 2.5cc · 오늘 무 큐브 얼리기!",
        tag: "육아",
        tone: "pink"
      },
      {
        id: "t5",
        time: "오늘 발표",
        title: "아이엠듀 체험단 결과 발표 · 어제 양꼬치 확인",
        desc: "오늘 아이엠듀 발표 확인 · 어제 마감 해운대양꼬치&마라훠궈 키워드 수정·등록 여부 체크.",
        tag: "체험단",
        tone: "sky"
      },
      {
        id: "t6",
        time: "보안·메일",
        title: "레진코믹스 이메일 유출 안내 & 어제 알람 확인",
        desc: "레진(12-05 새벽) 이메일만 유출 의심 · 12-03 올크레딧/AlfredCamera 본인 여부 확인 대기.",
        tag: "보안",
        tone: "hot"
      },
      {
        id: "t7",
        time: "아침",
        title: "지농 공부 세트 5개 훑기 (12-05)",
        desc: "콩값 급락 수급불안 · 가계 이자부담 · 근원물가 · 금세/금새 · 유비무환.",
        tag: "공부",
        tone: "sky"
      },
      {
        id: "t8",
        time: "11:30",
        title: "기프티콘 설문 자동 응모 (누적 146건)",
        desc: "매일 11:30 자동 응모 · 임산부 꾸러미 포인트는 12-10 전 소진 필요!",
        tag: "설문",
        tone: "pink"
      }
    ],
    timeline: [
      { time: "09:30", text: "보험료 납부 알림 (직접 납부 확인)" },
      { time: "오전 첫 끼", text: "주원이 이유식 — 소고기 무 미음 (무 큐브 소분)" },
      { time: "11:30", text: "기프티콘 설문 자동 응모 (누적 146건)" },
      { time: "12:00~밤", text: "부산 해운대구 비 시작 (오후~밤 강한 비)" }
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
      { name: "에스쁘아 더마 커버 블레미쉬 밤 40g 정품 (각 20명)", cond: "~12-09 마감 · 글로우픽에서 엑스/인스타 신청", url: "https://cafe.daangn.com/oneul-ui-cheheo/posts/%EB%AC%B4%EB%A3%8C%EC%B2%B4%ED%97%98-%EC%97%90%EC%8A%A4%EC%81%98%EC%95%84-%EB%8D%94%EB%A7%88-%EC%BB%A4%EB%B2%84-%EB%B8%94%EB%A0%88%EB%AF%B8%EC%89%AC-%EB%B0%A4-%EC%97%91%EC%8A%A4%EC%9D%B8%EC%8A%A4%ED%83%80-%EA%B0%81-20%EB%AA%85-1209-AL1kXr0P" },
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
      title: "오늘의 이유식 (12-05 · 소고기 무 미음 · 무·당근 ~12/6)",
      items: [
        "오늘 메뉴: 소고기 무 미음 (불린 쌀 20g · 물 200ml · 소고기 안심 10g · 무 3~5g)",
        "먹이기 직전 정제 카놀라유 2.5cc · 1끼 양 58~65g",
        "무·당근 3개 소비기한 내일(12-06)까지! 오늘 무 쪄서 10g 큐브로 얼려 두기(냉동 2주)"
      ]
    },
    ingredients: {
      count: "311종",
      note: "12-04 5종 추가 완료 (306→311종 · 오늘 10:00 5종 추가 예정)"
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
    stage: "초기 이유식 · 식재료 311종",
    menuTitle: "12월 5일(토) · 소고기 무 미음",
    menuItems: [
      "소고기 무 미음 (불린 쌀 20g · 물 200ml · 소고기 안심 10g)",
      "무 3~5g (어제 첫날이었으면 오늘은 5~10g · 먹인 뒤 2시간 관찰)",
      "정제 카놀라유 2.5cc (식물성 오일)",
      "냉장고 무·당근 소비기한 12/6까지 → 오늘 쪄서 10g 큐브 냉동!"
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
    dateLabel: "12월 5일 토요일 세트",
    items: [
      {
        kind: "농민신문 사설",
        title: "콩값 급락, 수급불안 심화…근본 대책 세워야",
        summary: "올해 국산콩 생산량은 줄(-5.6%)었지만 정부 매입 축소로 시장공급은 늘어(+8.1%) 백태·서리태 가격이 급락 중. 생산·매입 조절만으론 한계가 있어 국산콩 가공·급식·계약재배 등 소비 기반 확대가 핵심.",
        url: "https://www.nongmin.com/article/20261202500473"
      },
      {
        kind: "경제뉴스",
        title: "“성과급보다 무서운 이자”…반도체 호황에도 지갑 닫는 가계",
        summary: "기준금리 인상(연 3.25%) 여파로 가계금융복지조사(12-03) 기준 부채 가구의 64.3%가 상환 부담을 느꼈고 72.9%가 지출·저축을 축소. 3분기 가구 월평균 이자비용 +11.0%, 흑자액은 16만 원 감소.",
        url: "https://tv.edaily.co.kr/News/NewsRead?Kind=257&NewsId=01197206645675240"
      },
      {
        kind: "시사·금융 용어",
        title: "근원물가 (Core Inflation)",
        summary: "소비자물가에서 일시적 변동이 큰 농산물·석유류를 제외하고 계산한 기조적 물가상승률. 한은이 금리 결정 시 핵심 잣대로 삼음.",
        url: ""
      },
      {
        kind: "맞춤법",
        title: "금세 (○) / 금새 (×)",
        summary: "'금시에'가 줄어든 부사는 '금세'. '금새'는 물건 값(시세)을 뜻하는 옛 명사.",
        url: ""
      },
      {
        kind: "사자성어",
        title: "유비무환 (有備無患)",
        summary: "미리 준비가 철저히 되어 있으면 뒤에 근심이 없다는 뜻.",
        url: ""
      }
    ],
    note: "지농 2026하 필기·발표 일정 경과 — 지원·응시 여부 확인 대기",
    quizUrl: "https://tjrghk19-png.github.io/quiz/"
  }
};
