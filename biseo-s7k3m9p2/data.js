/* ============================================================
   사랑이♡석화님 미니홈피 비서실 — 데이터 파일
   ------------------------------------------------------------
   · 이 파일만 고치면 화면이 바뀝니다. (index.html·app.js는 그대로)
   · 매일 아침 브리핑(my-day-preparation)에서 아래 값들을 갱신한다.
   · 갱신 후 index.html의  data.js?v=날짜  부분의 날짜를 바꾸면
     아이폰에 저장된 옛 파일 대신 새 파일을 불러옵니다.
   ============================================================ */
window.BISEO_DATA = {
  updatedAt: "2026-12-03T08:15:00+09:00",
  updatedLabel: "12월 3일 목요일 · 아침 브리핑 기준",
  todayKey: "2026-12-03",

  owner: {
    name: "석화",
    fullName: "차석화",
    handle: "@chaseoghwa9",
    avatar: "apple-touch-icon.png",
    ilchon: "사랑이"
  },

  weather: {
    place: "부산 해운대구",
    now: "15℃",
    cond: "흐림 · 오전 이슬비 후 낮 맑음",
    icon: "🌦️",
    low: "12℃",
    high: "19℃",
    rain: "41%",
    wind: "바람 약함",
    dust: "미세먼지 좋음",
    dustDetail: "미세먼지 13㎍/㎥ · 초미세먼지 7㎍/㎥ (좌동)",
    checkedAt: "12-03 08:11"
  },

  feeling: {
    emoji: "🌦️",
    text: "아침 이슬비 후 낮엔 포근 19℃",
    sub: "오로셀레스테 오늘 마감 · 마마무드 자동 구매확정일"
  },

  /* 일촌평 — 홈 화면 맨 위 큰 카드 */
  ilchon: {
    from: "사랑이",
    text: "좋은 아침이에요! 오늘은 오로셀레스테 올리브오일 포스팅 마감일(영상 1분+GIF 3개+20장+2,000자 필수!)이라 영상만 찍어 주시면 GIF랑 초안 바로 도와드릴게요. 마마무드 식기건조대도 오늘 자동 구매확정이고요. 참고로 아침 메일·드라이브 연동이 일시 장애라 복구되는 대로 밤사이 새 메일도 바로 확인해 드릴게요 ♡"
  },

  home: {
    roomCaption: "노트북 앞은 사랑이 자리, 매트는 주원이 돼지고기 2일차, 문 앞엔 곧 올 택배 ♡",
    today: [
      {
        id: "t1",
        time: "오늘 마감",
        title: "오로셀레스테 피쿠알 올리브오일 체험단 (12-03 마감)",
        desc: "공백제외 2,000자·이미지 20장·영상 1분·GIF 3개 필수, 슈퍼링크 등록! 영상 주시면 GIF·초안 바로 제작해요.",
        tag: "마감",
        tone: "hot"
      },
      {
        id: "t2",
        time: "오늘 확정",
        title: "마마무드 304 올스텐 식기건조대 (자동 구매확정일)",
        desc: "초안·제목·해시태그 전달 완료 · 실사용 발행 및 스마트스토어 후기 대기.",
        tag: "체험단",
        tone: "sky"
      },
      {
        id: "t3",
        time: "내일 마감",
        title: "해운대양꼬치 & 마라훠궈 방문 후기 (12-04 마감)",
        desc: "강남맛집 선정 건 · 예약 010-4697-8555.",
        tag: "마감",
        tone: "hot"
      },
      {
        id: "t4",
        time: "오전 첫 끼",
        title: "주원이 이유식 — 돼지고기 안심 애호박 미음 (2일차)",
        desc: "애호박은 오늘(12-03)까지 소진! 한 끼 50~70g + 먹이기 직전 정제 카놀라유 2.5cc.",
        tag: "육아",
        tone: "pink"
      },
      {
        id: "t5",
        time: "선택 대기",
        title: "오늘 신청 가능한 화장품 무료체험·샘플",
        desc: "글로우픽 카미브/다소다 평가단(오늘 마감) · 스스로(SUSURO) 3종 본품(~12-06) · 이소이 0원 체험딜.",
        tag: "무료",
        tone: "pink"
      },
      {
        id: "t6",
        time: "계약 기간",
        title: "김해율하2 LH 1단지 104동 107호 (12-02~12-14)",
        desc: "현장 열람 완료 · 평일 10~16시 계약 진행 / 입주지정기간 2027-01-18~29 확정.",
        tag: "이사",
        tone: "sky"
      },
      {
        id: "t7",
        time: "아침",
        title: "지농 공부 세트 5개 훑기 (12-03)",
        desc: "고향기부제 법인 허용 · 예금금리 4%대 역전 · 장단기 금리 역전 · 안성맞춤 · 읍참마속.",
        tag: "공부",
        tone: "sky"
      },
      {
        id: "t8",
        time: "11:30",
        title: "기프티콘 설문 자동 응모 확인",
        desc: "누적 136건(12-02 +7건) · 긍정양육 자가진단(11-18 응모) 오늘 발표일!",
        tag: "설문",
        tone: "pink"
      }
    ],
    timeline: [
      { time: "오전", text: "해운대 이슬비 그치고 낮부터 맑음 (최고 19℃)" },
      { time: "오전 첫 끼", text: "주원이 이유식 — 돼지고기 안심 애호박 미음 (2일차)" },
      { time: "11:30", text: "기프티콘 설문 자동 응모 (누적 136건)" },
      { time: "오늘 자정", text: "오로셀레스테 올리브오일 포스팅·슈퍼링크 마감" }
    ],
    links: [
      { label: "주원이 이유식 노트", url: "https://tjrghk19-png.github.io/f71wi5zdo2w/", icon: "🍚" },
      { label: "공유용 이유식 계산기", url: "https://tjrghk19-png.github.io/", icon: "🧮" },
      { label: "지농 4,023문제 퀴즈", url: "https://tjrghk19-png.github.io/quiz/", icon: "📚" },
      { label: "이소이 0원 체험딜", url: "https://www.isoi.co.kr/event/sample_pick_event", icon: "🎁" },
      { label: "글로우픽 카미브 크림", url: "https://www.glowpick.com/events/15436", icon: "🧴" },
      { label: "글로우픽 다소다 틴트", url: "https://www.glowpick.com/events/15439", icon: "💄" }
    ]
  },

  /* 체험단·서포터즈·설문 */
  chekhumdan: {
    summary: [
      { label: "마감 건", value: "7건" },
      { label: "오늘·내일 마감", value: "3건" },
      { label: "기프티콘 설문", value: "136건" }
    ],
    items: [
      {
        name: "오로셀레스테 올리브오일",
        kind: "체험단",
        deadline: "2026-12-03",
        note: "오늘 마감 · 2,000자+20장+영상 1분+GIF 3개 필수, 슈퍼링크 등록",
        tone: "hot"
      },
      {
        name: "마마무드 304 올스텐 식기건조대",
        kind: "구매확정",
        deadline: "2026-12-03",
        note: "오늘 자동 구매확정 · 초안 전달 완료, 실사용 발행·후기 대기",
        tone: "sky"
      },
      {
        name: "해운대양꼬치 & 마라훠궈",
        kind: "방문형",
        deadline: "2026-12-04",
        note: "내일 마감 · 방문 후기 등록 (예약 010-4697-8555)",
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
        name: "기프티콘 설문 누적 136건",
        kind: "설문",
        deadline: "",
        note: "매일 11:30 자동 응모 · 엠보팅 서울온(문자인증)·국민생각함(재로그인) 보류",
        tone: "pink"
      }
    ],
    pending: [
      {
        name: "모찌호페 사이트 비교 글",
        state: "초안 완료 · 발행 대기",
        note: "제목 3안·본문·해시태그 15개·캡처 6장 전달 완료",
        url: ""
      },
      {
        name: "퓨어잇 떡뻥",
        state: "발행 완료 · 후속 확인",
        note: "글 224491650665 · 원본 사진 메일 미확인",
        url: "https://blog.naver.com/tjrghk1999/224491650665"
      },
      {
        name: "마더스베이비 수유패드",
        state: "발행 완료 · 후속 확인",
        note: "글 224493482231 · 레뷰 링크 등록 대기",
        url: "https://blog.naver.com/tjrghk1999/224493482231"
      },
      {
        name: "부산 피부과·다이어트 한약 협업 제안",
        state: "제안 메일 수신",
        note: "12-01 메일(l4w3ko96crcw4r@naver.com) · 신청 여부 대기",
        url: ""
      }
    ],
    freeSamples: [
      { name: "글로우픽 카미브 PDRN 카밍 크림 80ml (30명)", cond: "오늘(12-03) 마감 · 리뷰 10개 작성 조건", url: "https://www.glowpick.com/events/15436" },
      { name: "글로우픽 다소다 베리 글래시 틴트 12컬러 (50명)", cond: "오늘(12-03) 마감 · 리뷰 10개 작성 조건", url: "https://www.glowpick.com/events/15439" },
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
      title: "오늘의 이유식 (12-03 · 돼지 2일차 · 애호박 마지막 날)",
      items: [
        "오늘 메뉴: 돼지고기 안심 애호박 미음 (애호박 12-03까지 소진)",
        "권장량: 하루 1끼 50~70g (곡류 30~40g + 돼지고기 안심 10~15g + 애호박 10g 내외)",
        "먹이기 직전 정제 카놀라유 2.5cc · 안심만 15분 이상 완전히 익혀서",
        "오전 첫 끼로 먹이고 입 주변 발진·변 상태 관찰 (내일 12-04 새 채소 교체)"
      ]
    },
    ingredients: {
      count: "301종",
      note: "12-02 오크라·아귀살·흰콩·감태·아마씨 추가 완료"
    },
    links: [
      { label: "주원이 전용 이유식 노트", url: "https://tjrghk19-png.github.io/f71wi5zdo2w/", note: "PIN 1013 · 15일치 추천 메뉴·사진" },
      { label: "공유용 이유식 계산기", url: "https://tjrghk19-png.github.io/", note: "식재료 백과 301종·계산기" }
    ],
    vaccine: {
      date: "2026-12-11",
      weekday: "금요일",
      alarms: ["12-10 18:00 알림", "12-11 09:00 알림"],
      note: "로타텍 3차는 아기수첩에서 확인"
    },
    insurance: [
      { title: "현대해상 육아휴직 2% 할인", state: "확인서 대기", note: "육아휴직 확인서 · 등본/가족관계증명서 · 신분증 → 고용24 또는 풀무원 인사팀" },
      { title: "동아대병원 실손 청구", state: "63,200원 청구 대기", note: "11-24 100만 원은 출생일 P221 건으로 별도" },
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
        note: "조이포스트 사서함(JOY147004) 진행 (2탄 12-11 11시 발매)",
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
        { k: "이사·배치", v: "실사 3D 배치도(v5) 반영 완료 · 열쇠 수령 시 현관문 확인" }
      ],
      note: "12-02 현장 열람 완료 · 계약 체결 여부 확인 중"
    },
    watch: {
      title: "더샘 쿠리만쥬 프라이머 (네이버)",
      state: "30분마다 감시 중",
      note: "12-03 08:05까지 계속 품절 · 하이라이터 2종은 12-02 본인 예약결제 완료"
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
    dateLabel: "12월 3일 목요일 세트",
    items: [
      {
        kind: "농민신문 사설",
        title: "고향기부제, 법인 참여 허용 조속히 매듭지어야",
        summary: "고향사랑기부제 시행 4년 차지만 개인 10만 원 이하에 98.4%가 몰려 성장 한계. 행안위 소위서 인구감소·관심지역 법인 기부 허용안 의결. 일본은 기업 8,500여 곳 참여(평균 1억 원). 답례품 중심인 지역농협 경제사업 판로와 직결되는 과제.",
        url: "https://www.nongmin.com/article/20261130500462"
      },
      {
        kind: "경제뉴스",
        title: "예금금리 연 4%대 등장…단기 예금금리가 장기보다 높은 역전 현상",
        summary: "한은 기준금리 3.25% 인상 후 연 4%대 정기예금 등장. 가계 정기예금 4조 이탈과 추가 인상 기대로 은행들이 1년 이하 단기 금리만 올려 3·6개월 만기(3.1~3.4%)가 2·3년 만기(2.6~3.0%)를 최대 0.80%p 역전.",
        url: "https://news.bizwatch.co.kr/article/finance/2026/12/01/0036"
      },
      {
        kind: "시사·금융 용어",
        title: "장단기 금리 역전 (Yield Curve Inversion)",
        summary: "원래 만기가 긴 장기 금리가 더 높아야 정상인데, 반대로 단기 금리가 장기 금리보다 높아지는 현상. 경기 둔화나 금리 정점 신호로 해석되며 상호금융은 단기 만기 쏠림·조달비용 관리가 중요해진다.",
        url: ""
      },
      {
        kind: "맞춤법",
        title: "안성맞춤 (○) / 안성마춤 (×)",
        summary: "경기도 안성에서 주문에 맞게(맞추다→맞춤) 만든 유기에서 유래해 받침 'ㅈ(맞춤)'을 살려 적는다.",
        url: ""
      },
      {
        kind: "사자성어",
        title: "읍참마속 (泣斬馬謖)",
        summary: "큰 목적과 공정한 규율을 지키기 위해 사사로운 정을 끊고 엄격히 처벌함(제갈량이 마속을 벤 고사).",
        url: ""
      }
    ],
    note: "지농 2026하 필기·발표 일정 경과 — 지원·응시 여부 확인 대기",
    quizUrl: "https://tjrghk19-png.github.io/quiz/"
  }
};
