/* ============================================================
   사랑이♡석화님 미니홈피 비서실 — 데이터 파일
   ------------------------------------------------------------
   · 이 파일만 고치면 화면이 바뀝니다. (index.html·app.js는 그대로)
   · 매일 아침 브리핑(my-day-preparation)에서 아래 값들을 갱신한다.
   · 갱신 후 index.html의  data.js?v=날짜  부분의 날짜를 바꾸면
     아이폰에 저장된 옛 파일 대신 새 파일을 불러옵니다.
   ============================================================ */
window.BISEO_DATA = {
  updatedAt: "2026-12-01T08:00:00+09:00",
  updatedLabel: "12월 1일 화요일 · 아침 브리핑 기준",
  todayKey: "2026-12-01",

  owner: {
    name: "석화",
    fullName: "차석화",
    handle: "@chaseoghwa9",
    avatar: "apple-touch-icon.png",
    ilchon: "사랑이"
  },

  weather: {
    place: "부산 해운대구",
    now: "13℃",
    cond: "맑음",
    icon: "☀️",
    low: "12℃",
    high: "18℃",
    rain: "0%",
    wind: "바람 약함",
    dust: "미세먼지 보통",
    dustDetail: "미세먼지 34㎍/㎥ · 초미세먼지 16㎍/㎥ (좌동)",
    checkedAt: "12-01 08:00"
  },

  feeling: {
    emoji: "🌤️",
    text: "12월 첫날, 맑음!",
    sub: "오늘 마감 3건만 후딱 끝내자"
  },

  /* 일촌평 — 홈 화면 맨 위 큰 카드 */
  ilchon: {
    from: "사랑이",
    text: "12월 첫날이에요! 앙또미뇽 로션은 오늘 마감이라 사진이랑 느낌 몇 줄만 주시면 바로 초안 써서 드라이브에 올릴게요. LH 안내문 오면 사진 찍어 보내주시고, 밤에 반송된 메일 주소만 다시 확인해 주세요. 오늘도 제가 옆에 있을게요 ♡"
  },

  home: {
    roomCaption: "노트북 앞은 사랑이 자리, 매트는 주원이 자리, 문 앞 택배는 배대지에서 오는 중 ♡",
    today: [
      {
        id: "t1",
        time: "오늘 마감",
        title: "앙또미뇽 베리어-엠 로션 포스팅",
        desc: "사진 + 짧은 사용 느낌 몇 줄 주시면 초안을 써서 구글 드라이브에 올려 드려요.",
        tag: "마감",
        tone: "hot"
      },
      {
        id: "t2",
        time: "오늘",
        title: "김해율하2 LH 1단지 37형 계약 안내문 발송 예정일",
        desc: "문자나 우편 오면 사진 보내주세요. 보증금·입주일 바로 정리해 드릴게요.",
        tag: "이사",
        tone: "sky"
      },
      {
        id: "t3",
        time: "밤사이",
        title: "dahye2358@naver.com 메일 반송 — 주소 재확인",
        desc: "어젯밤 보낸 이유식 가이드 메일이 주소 오류/휴면으로 돌아왔어요.",
        tag: "확인",
        tone: "warn"
      },
      {
        id: "t4",
        time: "밤사이",
        title: "Apple iPhone 16e 새 로그인 · 카카오 환불 메일 확인",
        desc: "11-30 18:35 구글 새 로그인이 본인 기기인지, 18:21 카카오팀 환불 결과(HTML 전용 메일)도 메일 앱에서 확인.",
        tag: "확인",
        tone: "warn"
      },
      {
        id: "t5",
        time: "23:59 마감",
        title: "오늘 마감 화장품 무료 체험단 3건",
        desc: "글로우픽 어워드 KIT 300명 · 디웨더 올 웨더 키트 500명 · 셀퓨전씨 콜라겐 PDRN 앰플 50명.",
        tag: "무료",
        tone: "pink"
      },
      {
        id: "t6",
        time: "10:30",
        title: "조이포스트 12월 이벤트·쿠폰 확인",
        desc: "라멘 마스코트 J671295는 결제 완료(10,878원) — 출고·트래킹 대기 중이에요.",
        tag: "직구",
        tone: "sky"
      },
      {
        id: "t7",
        time: "오전 첫 끼",
        title: "주원이 이유식 — 돼지고기 테스트 이어가기",
        desc: "통과한 채소로 미음 · 새 재료는 소량 + 2시간 관찰.",
        tag: "육아",
        tone: "pink"
      },
      {
        id: "t8",
        time: "아침",
        title: "지농 공부 세트 5개 훑기",
        desc: "사설·경제뉴스·용어·맞춤법·사자성어 — 지농 탭에 정리해 뒀어요.",
        tag: "공부",
        tone: "sky"
      },
      {
        id: "t9",
        time: "11:30",
        title: "기프티콘 설문 자동 응모 확인",
        desc: "누적 123건 · 국민생각함은 재로그인 전까지 제외.",
        tag: "설문",
        tone: "pink"
      }
    ],
    timeline: [
      { time: "10:30", text: "조이포스트 12월 쿠폰·이벤트 확인" },
      { time: "11:30", text: "기프티콘 설문 자동 응모 (누적 123건)" },
      { time: "오전 첫 끼", text: "주원이 이유식 — 새 재료는 소량 + 2시간 관찰" },
      { time: "23:59", text: "글로우픽 2건 · 셀퓨전씨 앰플 신청 마감" }
    ],
    links: [
      { label: "주원이 이유식 노트", url: "https://tjrghk19-png.github.io/f71wi5zdo2w/", icon: "🍚" },
      { label: "공유용 이유식 계산기", url: "https://tjrghk19-png.github.io/", icon: "🧮" },
      { label: "지농 4,023문제 퀴즈", url: "https://tjrghk19-png.github.io/quiz/", icon: "📚" },
      { label: "글로우픽 어워드 KIT", url: "https://www.glowpick.com/events/15431", icon: "🎁" },
      { label: "디웨더 올 웨더 키트", url: "https://www.glowpick.com/events/15429", icon: "🧴" },
      { label: "셀퓨전씨 PDRN 앰플", url: "https://cellfusionc.co.kr/article/%EC%B2%B4%ED%97%98%EB%8B%A8/17/102918/", icon: "💧" }
    ]
  },

  /* 체험단·서포터즈·설문 */
  chekhumdan: {
    summary: [
      { label: "진행 중", value: "12건" },
      { label: "이번 주 마감", value: "4건" },
      { label: "기프티콘 설문", value: "123건" }
    ],
    items: [
      {
        name: "앙또미뇽 베리어-엠 로션",
        kind: "포스팅",
        deadline: "2026-12-01",
        note: "오늘 마감 · 사진과 사용 느낌 전달하면 초안 → 드라이브",
        tone: "hot"
      },
      {
        name: "오로셀레스테 올리브오일",
        kind: "체험단",
        deadline: "2026-12-03",
        note: "촬영 기준 안내 받음 · 마감 12-03",
        tone: "hot"
      },
      {
        name: "마마무드 304 올스텐 식기건조대",
        kind: "구매확정",
        deadline: "2026-12-03",
        note: "가이드·링크(naver.me/xTyf0a80) 받음 · 12-03 구매확정, 발행은 따로 대기",
        tone: "sky"
      },
      {
        name: "해운대양꼬치 & 마라훠궈",
        kind: "방문형",
        deadline: "2026-12-04",
        note: "방문 후기 마감 12-04",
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
        name: "호르몬치치",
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
        name: "기프티콘 설문 누적 123건",
        kind: "설문",
        deadline: "",
        note: "매일 11:30 자동 응모 · 국민생각함은 재로그인 전까지 제외",
        tone: "pink"
      }
    ],
    pending: [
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
        name: "어그/양털신발 체험단",
        state: "메일 미수신",
        note: "메일 전수 확인에도 없음 — 플랫폼·마감일 대기",
        url: ""
      }
    ],
    freeSamples: [
      { name: "글로우픽 어워드 체험 KIT 300명", cond: "무료 · 23:59 마감", url: "https://www.glowpick.com/events/15431" },
      { name: "디웨더 올 웨더 에센셜 키트 500명", cond: "보습 4종+키링 무료 · 23:59 마감", url: "https://www.glowpick.com/events/15429" },
      { name: "셀퓨전씨 콜라겐 PDRN 앰플 35ml 50명", cond: "무료 · 전후 사진 2컷, SMS 동의 필요", url: "https://cellfusionc.co.kr/article/%EC%B2%B4%ED%97%98%EB%8B%A8/17/102918/" },
      { name: "무스텔라 아기 크림 체험키트", cond: "0원 + 배송비 3,000원 · 주원이용", url: "https://mustelashop.co.kr/product/%EA%B3%B5%EC%8B%9D%EB%AA%B0-%EB%AC%B4%EB%A3%8C-%EC%B2%B4%ED%97%98%ED%82%A4%ED%8A%B8/768/" },
      { name: "이니스프리 레티놀 시카 앰플 10ml", cond: "0원 · 카톡 플친 무배 쿠폰", url: "https://www.innisfree.com/kr/ko/dp/product/105254" },
      { name: "이소이 0원 체험딜 (4종 중 선택)", cond: "0원 체험딜", url: "https://www.isoi.co.kr/event/sample_pick_event" }
    ]
  },

  /* 주원이·이유식·보험 */
  juwon: {
    name: "주원이",
    birth: "2026-05-11",
    stage: "초기 이유식 2단계",
    menu: {
      title: "오늘의 이유식",
      items: [
        "권장량: 하루 1끼 50~70g (곡류 30~40g + 소고기/돼지고기 10~15g + 채소 10g 내외)",
        "먹이기 직전 정제 카놀라유 2.5cc",
        "오늘은 통과한 채소(양배추·애호박·단호박·청경채·당근)로 소고기 미음 또는 돼지고기 테스트 이어가기",
        "새 재료는 오전 첫 끼 소량 + 2시간 관찰"
      ]
    },
    ingredients: {
      count: "291종",
      note: "매일 5종씩 업데이트 중 · 11-30 기준"
    },
    links: [
      { label: "주원이 전용 이유식 노트", url: "https://tjrghk19-png.github.io/f71wi5zdo2w/", note: "PIN 1013 · 15일치 추천 메뉴·사진" },
      { label: "공유용 이유식 계산기", url: "https://tjrghk19-png.github.io/", note: "식재료 백과·계산기" }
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
      { title: "주원이 카뱅 통장", state: "개설 완료 · 확인 대기", note: "우리아이통장·우리아이적금 11-27 개설 · 복지로 계좌 변경 여부 미확인" }
    ]
  },

  /* 직구·이사·감시 */
  jikgu: {
    orders: [
      {
        id: "J671295",
        name: "라멘 마스코트 (치이카와 마켓)",
        amount: "10,878원",
        state: "결제 완료 · 출고 대기",
        note: "11-30 결제 · 트래킹 나오면 알려 드릴게요",
        tone: "done"
      },
      {
        id: "J671987",
        name: "치이카와 클리닉 4종 (¥7,480 · CHIIKAWA-5097829)",
        amount: "12월 중순 출고",
        state: "배송신청 접수",
        note: "조이포스트 접수 · 아라쿠로 주소를 바꿀지 답 대기 중",
        tone: "wait"
      }
    ],
    coupon: "오늘 10:30 — 조이포스트 12월 이벤트·쿠폰 확인 예정",
    lh: {
      title: "김해율하2 LH 1단지 37형",
      rows: [
        { k: "계약 기간", v: "2026-12-02 ~ 12-14" },
        { k: "안내문", v: "12-01 발송 예정 (오늘 도착 확인)" },
        { k: "무비용 입주 마감", v: "2027-01 말 ~ 02 중순 (계약일 +60일)" },
        { k: "해약 전 최종", v: "2027-05 초중순 (+3개월)" },
        { k: "최저 보증금", v: "604만 원대" },
        { k: "이사", v: "1톤 용달 · 기사 1명 + 남편 15~22만 원 (침대 일체형)" }
      ],
      note: "2월 장유 율하로 이사 예정 · 안내문 오면 보증금·입주일 확정"
    },
    watch: {
      title: "올리브영 더샘 먼작귀 2종",
      state: "정기 감시 중",
      note: "11-27~30 감시가 모두 클라우드플레어 차단 — 재입고되어도 본인 재로그인이 필요해요"
    }
  },

  /* 지농 공부·브리핑 */
  jinong: {
    dateLabel: "12월 1일 화요일 세트",
    items: [
      {
        kind: "농민신문 사설",
        title: "기후위기 앞에 선 농업, 더이상 시간이 없다",
        summary: "COP31에서 화석연료·기후재원 합의 불발, 농업(SJWA) 협상도 2년 연속 무산. 1973년 이래 최고 폭염과 108년 만의 가뭄이 구조화된 만큼 물관리·품종개발과 농작물재해보험 등 실효성 있는 농가 안전망이 시급하다는 주장.",
        url: "https://www.nongmin.com/article/20261127500549"
      },
      {
        kind: "경제뉴스",
        title: "새도약기금, 15만3천명 빚 2.3조원 소각…첫 상환능력 심사",
        summary: "중위소득 60% 이하·재산 없음 기준을 통과한 15.3만 명(2.3조 원)의 장기연체채권 소각. 60~125%는 신복위 채무조정(원금 최대 80% 감면), 125% 초과는 추심 재개. 7차 매입에 NH농협AMC 포함.",
        url: "https://www.yna.co.kr/view/AKR20261130058900002"
      },
      {
        kind: "시사·금융 용어",
        title: "증안펀드 (증권시장안정펀드)",
        summary: "주가 급락 시 금융권이 자금을 모아 주식·채권을 매수해 시장을 떠받치는 안정화 기금. 11-30 금융위 10.7조 약정 중 10% 납입 개시 결정. 통화정책이 아니라 금융권 직접 자금 투입이라는 점이 포인트.",
        url: ""
      },
      {
        kind: "맞춤법",
        title: "웬 (○) / 왠 (×)",
        summary: "'왜인지'의 줄임말인 '왠지'를 빼면 무조건 '웬' — 웬일, 웬 사람.",
        url: ""
      },
      {
        kind: "사자성어",
        title: "새옹지마(塞翁之馬)",
        summary: "인생의 길흉화복은 변화가 많아 미리 헤아리기 어렵다는 뜻.",
        url: ""
      }
    ],
    note: "내일(12-02)은 지역농협 2026하 필기 발표일 · 필기일(11-22)은 지났고 지원·응시 여부는 아직 미확인",
    quizUrl: "https://tjrghk19-png.github.io/quiz/"
  }
};
