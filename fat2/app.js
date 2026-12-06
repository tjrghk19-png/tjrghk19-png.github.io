/* FAT 2급 문제은행 · 이론/분개/증빙·조회 + 오답노트 + 북마크 + 무료강의 */
(function () {
  'use strict';

  var KEY = 'fat2_bank_v1';

  var CAT = {
    theory:   { name: '이론',        full: '실무이론 · 재무회계', emoji: '📘', color: '#2b6ef2' },
    journal:  { name: '실무 분개',   full: '실무수행 · 분개',     emoji: '✍️', color: '#0f9d58' },
    evidence: { name: '증빙',        full: '실무수행 · 적격증빙', emoji: '🧾', color: '#d97706' },
    inquiry:  { name: '조회·분석',   full: '실무수행 · 장부조회', emoji: '🔎', color: '#7c3aed' }
  };

  var FILTERS = [
    { key: 'all', name: '전체' },
    { key: 'theory', name: '이론' },
    { key: 'journal', name: '실무 분개' },
    { key: 'evidence', name: '증빙·조회' }
  ];

  var LECTURES = [
    { type: '이론', cls: 'th', title: 'FAT 2급 이론 28강 — 회계의 기초부터 결산까지',
      ch: '이선생', meta: '플레이리스트 · 28개',
      desc: '회계란 무엇인가, 회계의 순환, 재무상태표·손익계산서, 자산·부채·자본, 결산까지 이론 전 범위를 판서로 설명해요. 회계가 처음일 때 1회독용으로 좋아요.',
      url: 'https://www.youtube.com/playlist?list=PLJYW3L7IyeHTfnI6L2ULOgwZ3Hz2ghDGB' },
    { type: '실무', cls: 'pr', title: 'FAT 2급 테마특강 — 더존 실무 5개 영역',
      ch: '이선생', meta: '플레이리스트 · 26개',
      desc: '기초정보관리, 거래자료입력, 전표수정, 결산, 회계정보분석을 기출 회차별로 묶어 설명해요. 실무수행 70점을 잡는 강의예요.',
      url: 'https://www.youtube.com/playlist?list=PLJYW3L7IyeHTMHMYcS2RTAeHL3Xa1Pzbm' },
    { type: '기출', cls: 'gi', title: 'FAT 2급 기출문제풀이 — 제94회까지',
      ch: '하얀솔', meta: '플레이리스트 · 85개',
      desc: '회차마다 실무이론 10문항과 실무수행(더존) 문제를 1시간 안팎으로 함께 풀어요. 최신 회차까지 올라와 있어 시험 직전 점검에 좋아요.',
      url: 'https://www.youtube.com/playlist?list=PLqJPX0Bhu4Q3edp6AV7bbVi50AW5uu7KA' },
    { type: '실무', cls: 'pr', title: 'FAT 2급 실무 9강 — 더존 SmartA 전 과정',
      ch: '하얀솔', meta: '플레이리스트 · 9개',
      desc: '프로그램·백데이터 설치, 회계 DB마스터, 전표작성, 어음·수표, 결산, 재무제표까지 실기 흐름만 짧게 훑을 수 있어요.',
      url: 'https://www.youtube.com/playlist?list=PLqJPX0Bhu4Q3wA7-X8sd8DFq9FbRpkG0O' },
    { type: '실무', cls: 'pr', title: '아이캔! 삼일 FAT 2급 실무익히기 (더존 SmartA)',
      ch: '양윤석 회계', meta: '플레이리스트 · 13개',
      desc: '삼일 아이캔 교재 기준 실무익히기 13강이에요. 화면을 보면서 SmartA 입력 순서를 그대로 따라 하기 좋아요.',
      url: 'https://www.youtube.com/playlist?list=PL87myHae9At2ZAeL0x1ZWukVL6RFiOc7H' },
    { type: '기출', cls: 'gi', title: 'FAT 2급 기출해설 — 이론 + 실무수행',
      ch: '양윤석 회계', meta: '플레이리스트 · 32개',
      desc: '회차별 이론 기출과 실무수행 해설을 짧게 정리했어요. 여러 회차를 빠르게 돌리며 출제 유형을 익힐 때 좋아요.',
      url: 'https://www.youtube.com/playlist?list=PL87myHae9At0Qfc_JsDwm0Ahwdx0YHBHB' },
    { type: '입문', cls: 'in', title: '회계원리 [입문편] 15강',
      ch: '하얀솔', meta: '플레이리스트 · 15개',
      desc: '차변·대변과 분개가 처음일 때 보는 기초 강의예요. FAT 이론으로 들어가기 전에 워밍업으로 들어 보세요.',
      url: 'https://www.youtube.com/playlist?list=PLqJPX0Bhu4Q0Aa4eLJXKoxybGTHNHPAh9' },
    { type: '입문', cls: 'in', title: '90분만에 끝내는 FAT 2급 단기특강',
      ch: '혜원장 Hyewonjang', meta: '영상 1개 · 1시간 48분',
      desc: '시험 구조와 핵심만 압축한 단기특강이에요. 시험 전날 전체를 한 번 훑을 때 좋아요.',
      url: 'https://www.youtube.com/watch?v=89iq_epHM7Q' },
    { type: '입문', cls: 'in', title: '공일규 교수의 회계 기본이론 1강 — 회계의 기초',
      ch: '직업상점 100% 무료 강의', meta: '영상 1개 · 40분',
      desc: '전산회계·FAT·회계관리 공통 회계 기본이론이에요. 분개 기초를 천천히 잡고 싶을 때 들어 보세요.',
      url: 'https://www.youtube.com/watch?v=m9PJOtLLfI4' }
  ];

  /* ───────── 개념정리 ───────── */
  var CONCEPTS = [
    {
      key: 'words', emoji: '🌱', title: '왕초보 필수 단어장',
      sub: '1분 컷 · 이 단어만 알면 문제가 읽혀요',
      units: ['이론 · 회계의 기초'],
      body: `
<p class="lead">회계는 딱 한 문장이에요. <b>회사 돈이 어디서 들어와서 어디로 나갔는지 적는 일.</b> 아래 단어는 문제 지문에 매번 나오니까, 뜻만 알아도 절반은 읽힌 거예요.</p>
<h3 class="csub">① 큰 그림</h3>
<dl class="wd">
<div><dt>회계</dt><dd>돈이 오간 일을 장부에 적는 일</dd></div>
<div><dt>거래</dt><dd>돈이나 물건이 실제로 움직인 일 (직원 채용 계약처럼 아직 아무것도 안 움직인 건 거래가 아니에요)</dd></div>
<div><dt>자산</dt><dd>내 돈·내 물건·받을 돈 — 내가 가진 것 전부</dd></div>
<div><dt>부채</dt><dd>갚아야 할 빚 — 남에게 줄 것</dd></div>
<div><dt>자본</dt><dd>자산 − 부채 = <b>진짜 내 밑천</b> (주인이 넣은 돈 + 벌어서 남은 이익)</dd></div>
<div><dt>수익</dt><dd>물건 팔아서 번 돈 (상품매출, 임대료수익…)</dd></div>
<div><dt>비용</dt><dd>물건 사고 일하는 데 나간 돈 (급여, 임차료, 광고비…)</dd></div>
<div><dt>재무상태표</dt><dd>“오늘 날짜로 가진 것·갚을 것”을 찍은 <b>사진</b> (잔액)</dd></div>
<div><dt>손익계산서</dt><dd>“1년 동안 번 돈·쓴 돈”을 적은 <b>영수증</b> (기간)</dd></div>
</dl>
<h3 class="csub">② 분개에 나오는 말</h3>
<dl class="wd">
<div><dt>차변</dt><dd>분개표 <b>왼쪽</b> 칸</dd></div>
<div><dt>대변</dt><dd>분개표 <b>오른쪽</b> 칸</dd></div>
<div><dt>분개</dt><dd>거래 하나를 왼쪽·오른쪽 두 칸에 나눠 적는 것</dd></div>
<div><dt>계정과목</dt><dd>돈의 이름표 (현금, 상품, 급여, 비품…)</dd></div>
<div><dt>대차평균</dt><dd>왼쪽 합계와 오른쪽 합계는 항상 같다</dd></div>
</dl>
<h3 class="csub">③ 자주 나오는 계정과목</h3>
<dl class="wd">
<div><dt>현금</dt><dd>지폐·동전, 바로 쓸 수 있는 돈</dd></div>
<div><dt>보통예금</dt><dd>은행 통장에 있는 돈 (당좌예금도 비슷해요)</dd></div>
<div><dt>상품</dt><dd>회사가 사고파는 물건</dd></div>
<div><dt>비품</dt><dd>회사에서 오래 쓰려고 산 컴퓨터·책상·복합기 (1년 넘게 쓰는 물건)</dd></div>
<div><dt>외상매출금</dt><dd><b>상품</b>을 외상으로 팔고 아직 못 받은 돈</dd></div>
<div><dt>외상매입금</dt><dd><b>상품</b>을 외상으로 사고 아직 안 준 돈</dd></div>
<div><dt>미수금</dt><dd>상품 <b>말고</b>(비품·차량 등) 팔고 아직 못 받은 돈</dd></div>
<div><dt>미지급금</dt><dd>상품 <b>말고</b> 사고 아직 안 준 돈 (카드 결제도 여기!)</dd></div>
<div><dt>선급금</dt><dd>살 거라고 계약하고 <b>먼저 준</b> 계약금</dd></div>
<div><dt>선수금</dt><dd>팔 거라고 계약하고 <b>먼저 받은</b> 계약금</dd></div>
<div><dt>받을어음</dt><dd>어음으로 받기로 한 돈 (전자어음 포함)</dd></div>
<div><dt>지급어음</dt><dd>내가 어음을 써서 주기로 한 돈</dd></div>
<div><dt>예수금</dt><dd>남의 세금·보험료를 회사가 대신 맡아 뒀다가 나중에 내 줄 돈</dd></div>
<div><dt>가지급금</dt><dd>출장비처럼 나중에 정산할 돈을 직원에게 미리 준 것</dd></div>
<div><dt>가수금</dt><dd>누가 왜 보냈는지 모르는 돈을 일단 맡아 둔 것</dd></div>
<div><dt>대손충당금</dt><dd>못 받을 외상에 대비해 미리 잡아 두는 금액 (실제 돈을 따로 두는 건 아니에요)</dd></div>
</dl>
<div class="tip">💡 이름이 <b>받을·미수·선급</b>이면 내가 받을 돈(자산), <b>지급·미지급·선수</b>면 내가 줄 돈(부채)예요. 외상매출금은 ‘상품’ 외상, 미수금은 ‘그 밖’ 외상 — 이 차이만 기억하면 돼요.</div>`
    },
    {
      key: 'basic', emoji: '📘', title: '회계의 기초 · 재무제표',
      sub: '재무상태표 vs 손익계산서 · 자산 = 부채 + 자본',
      units: ['이론 · 회계의 기초', '이론 · 재무제표', '이론 · 부채·자본', '이론 · 수익·비용'],
      body: `
<p class="lead">회계상 거래는 <b>① 자산·부채·자본이 실제로 변하고 ② 금액으로 셀 수 있는 일</b>이에요. “직원을 뽑기로 계약했다”, “상품을 주문만 했다”처럼 아직 아무것도 움직이지 않으면 거래가 아니에요.</p>
<table class="ctable"><colgroup><col style="width:22%"><col style="width:37%"><col style="width:41%"></colgroup><tr><th></th><th>재무상태표</th><th>손익계산서</th></tr>
<tr><td>보여 주는 것</td><td>가진 것(자산)·갚을 것(부채)·밑천(자본)</td><td>번 돈(수익)·쓴 돈(비용)</td></tr>
<tr><td>언제</td><td>어느 하루의 상태 → <b>사진</b></td><td>일정 기간의 기록 → <b>영상</b></td></tr>
<tr><td>숫자</td><td>잔액</td><td>기간 합계</td></tr>
<tr><td>공식</td><td><b>자산 = 부채 + 자본</b></td><td><b>수익 − 비용 = 당기순이익</b></td></tr></table>
<div class="formula">수익 − 비용 = 당기순이익 <span>→</span> 이 이익이 자본(이익잉여금)으로 쌓여요</div>
<h3 class="csub">자산·부채는 또 이렇게 나뉘어요</h3>
<dl class="wd">
<div><dt>유동자산</dt><dd>1년 안에 현금이 될 것 — 현금, 외상매출금, 상품</dd></div>
<div><dt>비유동자산</dt><dd>1년 넘게 쓰는 것 — 비품, 건물, 토지, 무형자산</dd></div>
<div><dt>유동부채</dt><dd>1년 안에 갚을 것 — 외상매입금, 미지급금</dd></div>
<div><dt>비유동부채</dt><dd>1년 넘게 갚을 것 — 장기차입금</dd></div>
</dl>
<h3 class="csub">결산 단골 4총사 — 선급·선수·미수·미지급</h3>
<table class="ctable"><colgroup><col style="width:24%"><col style="width:34%"><col style="width:14%"><col style="width:28%"></colgroup><tr><th>이름</th><th>무슨 돈</th><th>어디에</th><th>쉬운 예</th></tr>
<tr><td><b>선급비용</b></td><td>먼저 낸 비용 중 다음 기간 몫</td><td>자산</td><td>1년치 보험료를 냈는데 올해는 5개월치만 씀</td></tr>
<tr><td><b>선수수익</b></td><td>먼저 받은 수익 중 다음 기간 몫</td><td>부채</td><td>1년치 월세를 미리 받음</td></tr>
<tr><td><b>미수수익</b></td><td>일은 했는데 아직 못 받은 수익</td><td>자산</td><td>예금 이자·빌려준 돈 이자를 아직 못 받음</td></tr>
<tr><td><b>미지급비용</b></td><td>비용은 생겼는데 아직 안 낸 돈</td><td>부채</td><td>은행 이자를 다음 달에 내기로 함</td></tr></table>
<h3 class="csub">부채·자본 · 수익·비용 단골</h3>
<dl class="wd">
<div><dt>예수금</dt><dd>급여에서 원천징수한 소득세·건강보험료 → 회사가 잠시 맡았다가 내는 부채</dd></div>
<div><dt>인출금</dt><dd>개인기업 대표가 회사 돈을 개인적으로 쓴 것 (자본이 줄어요)</dd></div>
<div><dt>임대보증금</dt><dd>나중에 돌려줘야 하는 돈이라 수익이 아니라 부채</dd></div>
<div><dt>판매비와관리비</dt><dd>매출원가에 안 들어가는 영업비용 — 급여·광고선전비·여비교통비·운반비</dd></div>
<div><dt>매출액</dt><dd>총매출액 − 매출할인 − 매출에누리 − 매출환입</dd></div>
<div><dt>매출총이익</dt><dd>매출액 − 매출원가</dd></div>
</dl>
<div class="tip">💡 <b>선급·미수 = 내가 받을 것(자산)</b>, <b>선수·미지급 = 내가 줄 것(부채)</b>. 그리고 <b>선급금(계약금)</b>과 <b>선급비용(보험료 등)</b>은 이름만 비슷하고 완전히 다른 계정이에요.</div>`
    },
    {
      key: 'journal', emoji: '✍️', title: '분개 공식',
      sub: '차변 vs 대변 · 거래의 8요소 · 3단계 순서',
      units: ['실무 · 분개'],
      body: `
<p class="lead">분개는 <b>거래를 왼쪽(차변)과 오른쪽(대변)에 나눠 적는 것</b>이에요. 왼쪽 합계와 오른쪽 합계는 항상 같아요(대차평균의 원리).</p>
<table class="ctable"><tr><th>왼쪽 = 차변</th><th>오른쪽 = 대변</th></tr>
<tr><td>자산이 <b>늘면</b></td><td>자산이 <b>줄면</b></td></tr>
<tr><td>비용이 <b>생기면</b></td><td>수익이 <b>생기면</b></td></tr>
<tr><td>부채가 <b>줄면</b></td><td>부채가 <b>늘면</b></td></tr>
<tr><td>자본이 <b>줄면</b></td><td>자본이 <b>늘면</b></td></tr></table>
<p class="lead">위 표의 여덟 가지가 바로 <b>거래의 8요소</b>예요. 이 중 두 개 이상이 짝을 이뤄 분개 한 줄이 만들어져요.</p>
<div class="tip">💡 왕초보 팁: <b>현금·예금이 들어오면 차변(왼쪽), 나가면 대변(오른쪽)</b>이에요. 다만 외상 거래는 돈이 안 움직여도 분개해요. “돈이 안 왔으니 분개 없음”이 아니라, 받을 돈·줄 돈이 생긴 거예요.</div>
<h3 class="csub">3단계로 적는 순서</h3>
<dl class="wd">
<div><dt>1단계</dt><dd>얻은 것(또는 생긴 비용)을 찾는다 → <b>차변</b></dd></div>
<div><dt>2단계</dt><dd>준 것(또는 돈이 어디서 나왔는지)을 찾는다 → <b>대변</b></dd></div>
<div><dt>3단계</dt><dd>결제 수단을 확인한다 — 현금 / 보통예금 / 카드 / 어음 / 외상</dd></div>
</dl>
<h3 class="csub">이렇게 나와요</h3>
<table class="ctable"><colgroup><col style="width:47%"><col style="width:53%"></colgroup><tr><th>거래</th><th>분개</th></tr>
<tr><td>상품 500,000원 외상 매입</td><td>(차) 상품 500,000<br>(대) 외상매입금 500,000</td></tr>
<tr><td>상품 300,000원 외상 매출</td><td>(차) 외상매출금 300,000<br>(대) 상품매출 300,000</td></tr>
<tr><td>비품 200,000원 현금 구입</td><td>(차) 비품 200,000<br>(대) 현금 200,000</td></tr>
<tr><td>급여 1,000,000원 보통예금 이체</td><td>(차) 급여 1,000,000<br>(대) 보통예금 1,000,000</td></tr>
<tr><td>접대비 100,000원 카드 결제</td><td>(차) 접대비 100,000<br>(대) 미지급금 100,000</td></tr></table>
<div class="tip">💡 카드는 ‘현금’이 아니라 <b>미지급금(카드사에 줄 돈)</b>이에요. 반대로 카드로 팔면 <b>외상매출금(카드사가 넣어 줄 돈)</b>으로 잡아요.</div>`
    },
    {
      key: 'pairs', emoji: '🔗', title: '단골 계정과목 짝꿍',
      sub: '받을 것 / 줄 것만 구분하면 끝',
      units: ['실무 · 분개'],
      body: `
<p class="lead">분개 문제는 결국 <b>“내가 받을 돈인가, 줄 돈인가”</b>를 고르는 문제예요. 짝을 지어 외우면 헷갈리지 않아요.</p>
<table class="ctable"><colgroup><col style="width:29%"><col style="width:29%"><col style="width:42%"></colgroup><tr><th>받을 것 (자산)</th><th>줄 것 (부채)</th><th>언제</th></tr>
<tr><td><b>외상매출금</b></td><td><b>외상매입금</b></td><td>상품을 외상으로 사고팔 때</td></tr>
<tr><td><b>미수금</b></td><td><b>미지급금</b></td><td>상품 말고(비품·차량·보증금 등) 사고팔 때</td></tr>
<tr><td><b>선급금</b></td><td><b>선수금</b></td><td>계약금을 먼저 줄 때 / 받을 때</td></tr>
<tr><td><b>받을어음</b></td><td><b>지급어음</b></td><td>어음(전자어음 포함)으로 받을 때 / 줄 때</td></tr></table>
<h3 class="csub">짝은 아니지만 단골인 계정</h3>
<dl class="wd">
<div><dt>예수금</dt><dd>급여에서 뗀 소득세·4대보험료, 손님이 낸 부가세처럼 <b>내 돈이 아닌데 잠시 맡아 둔 돈</b>. 나중에 내면 줄어요(부채)</dd></div>
<div><dt>부가세예수금</dt><dd>물건값에 붙은 부가세 중 받은 것. 낸 부가세는 <b>부가세대급금</b>(받을 돈)이에요</dd></div>
<div><dt>가지급금</dt><dd>직원 출장비처럼 나중에 정산할 돈을 미리 준 것(자산). 정산하면 실제 비용으로 바뀌어요</dd></div>
<div><dt>가수금</dt><dd>무슨 돈인지 모르는 입금을 일단 맡아 둔 것(부채). 나중에 밝혀지면 제 계정으로 옮겨요</dd></div>
<div><dt>대손충당금</dt><dd>못 받을 외상에 대비해 미리 잡아 두는 금액. 대손이 나면 충당금에서 먼저 빼고, 모자라면 대손상각비</dd></div>
</dl>
<h3 class="csub">이렇게 나와요</h3>
<table class="ctable"><colgroup><col style="width:47%"><col style="width:53%"></colgroup><tr><th>거래</th><th>분개</th></tr>
<tr><td>계약금 5,000,000원 준 상품 20,000,000원 매입</td><td>(차) 상품 20,000,000<br>(대) 선급금 5,000,000, 외상매입금 15,000,000</td></tr>
<tr><td>가지급금 300,000원 받아 간 직원이 350,000원 정산</td><td>(차) 여비교통비 350,000<br>(대) 가지급금 300,000, 현금 50,000</td></tr>
<tr><td>외상매출금 4,000,000원 대손, 충당금 2,440,000원</td><td>(차) 대손충당금 2,440,000, 대손상각비 1,560,000<br>(대) 외상매출금 4,000,000</td></tr></table>`
    },
    {
      key: 'asset', emoji: '🧮', title: '자산 · 결산 공식',
      sub: '매출원가 · 선입선출 · 감가상각 · 결산정리 4종',
      units: ['이론 · 자산', '이론 · 결산'],
      body: `
<h3 class="csub">현금및현금성자산</h3>
<div class="formula">현금 + 보통예금·당좌예금 + 타인발행수표 + 3개월 안에 현금이 되는 것</div>
<p class="lead">빼는 것: 단기대여금, 만기가 긴 예금, 사용이 묶인 예금. <b>단기대여금은 ‘빌려준 돈’이라 현금이 아니에요.</b></p>
<h3 class="csub">재고자산 공식</h3>
<div class="formula">매출원가 = 기초상품재고액 + 순매입 − 기말상품재고액<br><span>순매입 =</span> 총매입 + 매입운임 − 매입할인 − 매입에누리 − 매입환출</div>
<div class="formula">기말상품재고액 = 기초 + 순매입 − 매출원가</div>
<div class="tip">💡 기말재고를 20,000원 부풀리면 → 매출원가 20,000원 <b>과소</b>, 이익 20,000원 <b>과대</b>. 재고와 이익은 같은 방향, 재고와 매출원가는 반대 방향이에요.</div>
<h3 class="csub">선입선출법</h3>
<p class="lead">9/1 이월 200개(@3,000원) → 9/15 매입 300개(@4,000원) → 9/25 매출 400개</p>
<div class="formula">먼저 온 200개(@3,000) + 다음 200개(@4,000)가 나감 → 남은 100개 @4,000 = <b>400,000원</b></div>
<p class="lead">먼저 산 것이 먼저 나가고, 기말에 남는 건 <b>가장 최근에 산 것</b>이에요. 반대로 나중에 산 것이 먼저 나가는 건 <b>후입선출법</b>이에요.</p>
<h3 class="csub">감가상각</h3>
<table class="ctable"><tr><th>정액법</th><th>정률법</th></tr>
<tr><td>(취득원가 − 잔존가치) ÷ 내용연수</td><td>장부금액(미상각잔액) × 정률</td></tr>
<tr><td>매년 <b>같은 금액</b></td><td>첫해가 제일 크고 점점 <b>줄어듦</b></td></tr>
<tr><td>잔존가치까지 계산에 넣음</td><td>잔존가치는 마지막에 남김</td></tr></table>
<p class="lead"><b>토지·건설중인자산은 감가상각하지 않아요.</b> (땅은 시간이 지나도 가치가 줄지 않으니까요) 분개는 <b>(차) 감가상각비 / (대) 감가상각누계액</b> — 자산 금액은 그대로 두고 누계액으로 줄어든 가치를 쌓아 둬요.</p>
<div class="formula">유형자산처분이익 = 처분가액 − 장부금액<br><span>장부금액 =</span> 취득원가 − 감가상각누계액</div>
<h3 class="csub">결산정리분개 4종</h3>
<table class="ctable"><tr><th>종류</th><th>분개</th></tr>
<tr><td>① 감가상각</td><td>(차) 감가상각비 / (대) 감가상각누계액</td></tr>
<tr><td>② 대손충당금</td><td>(차) 대손상각비 / (대) 대손충당금 (모자란 만큼만)</td></tr>
<tr><td>③ 이연 — 다음 기간 몫</td><td>선급비용·선수수익 (보험료·임대료 미경과분)</td></tr>
<tr><td>④ 발생 — 이번 기간 몫</td><td>미지급비용·미수수익 (이자·급여)</td></tr></table>
<p class="lead">여기에 <b>상품매출원가 확정</b>이 따로 붙어요: (차) 상품매출원가 / (대) 상품.</p>`
    },
    {
      key: 'proof', emoji: '🧾', title: '적격증빙 4종 · SmartA 조회',
      sub: '증빙은 4개만 · 조회 메뉴는 확인 대상으로 외우기',
      units: ['실무 · 증빙', '실무 · 조회'],
      body: `
<p class="lead">적격증빙은 <b>비용으로 인정받을 수 있는 증거 서류</b>예요. 딱 4가지, 이것만 기억하세요.</p>
<table class="ctable"><colgroup><col style="width:31%"><col style="width:31%"><col style="width:38%"></colgroup><tr><th>증빙</th><th>언제</th><th>포인트</th></tr>
<tr><td><b>세금계산서</b></td><td>과세사업자끼리 거래</td><td>부가세 별도, 공급가액 + 세액</td></tr>
<tr><td><b>계산서</b></td><td>면세사업자와 거래</td><td>부가세 없음</td></tr>
<tr><td><b>신용카드매출전표</b></td><td>카드로 결제</td><td>카드전표도 적격증빙</td></tr>
<tr><td><b>현금영수증</b></td><td>현금으로 결제</td><td>사업자는 지출증빙용으로 발급</td></tr></table>
<div class="tip warn">⚠️ 적격증빙이 <b>아닌</b> 것: 거래명세서, 간이영수증, 계좌이체 확인증, 카드 승인번호만 적은 메모. 거래명세서는 내용 확인용일 뿐이라 세금계산서·계산서를 따로 받아야 해요.</div>
<p class="lead">세금계산서에 꼭 적는 것: 공급자·공급받는자의 등록번호·상호·성명, 작성일자, 공급가액과 세액. <b>담당자 주민등록번호는 적지 않아요.</b></p>
<h3 class="csub">더존 SmartA 조회 메뉴 — 무엇을 보는 장부인가</h3>
<table class="ctable"><colgroup><col style="width:33%"><col style="width:67%"></colgroup><tr><th>메뉴</th><th>확인하는 것</th></tr>
<tr><td><b>경리일보</b></td><td>그날 <b>현금</b>이 들어오고 나간 내역</td></tr>
<tr><td><b>일일자금명세</b></td><td>현금+예금, 하루 자금 흐름 (통장 잔액과 대조)</td></tr>
<tr><td><b>거래처원장</b></td><td>거래처별 외상매출금·외상매입금 잔액</td></tr>
<tr><td><b>받을어음현황</b></td><td>어음별 <b>만기일</b>·금액·거래처</td></tr>
<tr><td><b>합계잔액시산표</b></td><td>모든 계정의 차변 합계·대변 합계·잔액 (결산 전 검증)</td></tr>
<tr><td><b>재무제표 조회</b></td><td>손익대체분개 후 <b>손익계산서 → 재무상태표</b> 순서</td></tr></table>
<div class="tip">💡 시험에는 “무엇을 확인하는 장부인가”로 나와요. 하루 현금 = 경리일보, 어음 만기 = 받을어음현황, 거래처 잔액 = 거래처원장, 숫자 검증 = 합계잔액시산표.</div>`
    }
  ];
  function conceptByKey(k) {
    for (var i = 0; i < CONCEPTS.length; i++) if (CONCEPTS[i].key === k) return CONCEPTS[i];
    return null;
  }

  var S = { data: [], index: {}, store: null, tab: 'home', quiz: null, result: null, openConcept: 'words' };

  /* ───────── 저장소 ───────── */
  function freshStore() {
    return { v: 1, wrong: {}, book: {}, stats: { answered: 0, correct: 0 }, days: {}, history: {} };
  }
  function loadStore() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return freshStore();
      var o = JSON.parse(raw);
      if (!o || typeof o !== 'object') return freshStore();
      o.wrong = o.wrong || {}; o.book = o.book || {};
      o.stats = o.stats || { answered: 0, correct: 0 }; o.days = o.days || {}; o.history = o.history || {};
      return o;
    } catch (e) { return freshStore(); }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S.store)); } catch (e) {} }

  /* ───────── 유틸 ───────── */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function todayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function shortDate(t) {
    var d = new Date(t);
    return (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
  }
  function hashStr(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rnd) {
    rnd = rnd || Math.random;
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  var toastTimer;
  function toast(msg) {
    var el = document.getElementById('toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 1800);
  }
  function poolOf(filter) {
    if (filter === 'all') return S.data;
    if (filter === 'evidence') return S.data.filter(function (q) { return q.cat === 'evidence' || q.cat === 'inquiry'; });
    return S.data.filter(function (q) { return q.cat === filter; });
  }
  function countOf(filter) { return poolOf(filter).length; }
  function wrongIds() {
    return Object.keys(S.store.wrong).sort(function (a, b) { return (S.store.wrong[b].last || 0) - (S.store.wrong[a].last || 0); });
  }
  function openWrongIds() { return wrongIds().filter(function (id) { return !S.store.wrong[id].done; }); }
  function doneWrongIds() { return wrongIds().filter(function (id) { return !!S.store.wrong[id].done; }); }

  /* ───────── 오늘의 10문제 ───────── */
  function buildDaily(dateStr) {
    var rnd = mulberry32(hashStr('fat2|' + dateStr));
    var th = poolOf('theory'), jo = poolOf('journal'), ev = poolOf('evidence');
    var out = [].concat(
      shuffle(th, rnd).slice(0, 4),
      shuffle(jo, rnd).slice(0, 4),
      shuffle(ev, rnd).slice(0, 2)
    );
    return shuffle(out, rnd);
  }

  /* ───────── 공통 조각 ───────── */
  function tabbar() {
    var w = openWrongIds().length;
    var tabs = [
      ['home', '홈', '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>'],
      ['concept', '개념정리', '<path d="M12 6.3C10 4.8 7.3 4.4 4 4.9v13.6c3.3-.5 6-.1 8 1.4 2-1.5 4.7-1.9 8-1.4V4.9c-3.3-.5-6-.1-8 1.4z"/><path d="M12 6.3v13.6"/>'],
      ['wrong', '오답노트', '<path d="M9 3h6l1 3h4v15H4V6h4z"/><path d="M9 11h6M9 15h4"/>'],
      ['book', '북마크', '<path d="M6 3h12v18l-6-4.5L6 21z"/>'],
      ['lecture', '무료 강의', '<rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10.5 9.2v5.6l4.8-2.8z"/>']
    ];
    return '<nav class="tabbar" style="grid-template-columns:repeat(' + tabs.length + ',1fr)">' + tabs.map(function (t) {
      var badge = (t[0] === 'wrong' && w) ? '<span class="dot">' + (w > 99 ? '99+' : w) + '</span>' : '';
      return '<button data-act="tab" data-tab="' + t[0] + '" class="' + (S.tab === t[0] && !S.quiz && !S.result ? 'on' : '') + '">' +
        '<span class="badge-wrap"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + t[2] + '</svg>' + badge + '</span>' +
        '<span>' + t[1] + '</span></button>';
    }).join('') + '</nav>';
  }
  function appbar(title, sub, left) {
    return '<header class="appbar">' + (left || '') +
      '<div class="grow"><h1>' + title + '</h1>' + (sub ? '<div class="sub">' + sub + '</div>' : '') + '</div></header>';
  }
  function backBtn() {
    return '<button class="iconbtn" data-act="quit" aria-label="뒤로">' +
      '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>';
  }

  /* ───────── 홈 ───────── */
  function renderHome() {
    var today = todayKey();
    var d = new Date();
    var wd = ['일', '월', '화', '수', '목', '금', '토'][d.getDay()];
    var rec = S.store.history[today];
    var day = S.store.days[today] || { right: 0, total: 0 };
    var st = S.store.stats;
    var wN = openWrongIds().length;
    var total = S.data.length;

    var streak = 0, cur = new Date();
    for (var i = 0; i < 400; i++) {
      if (S.store.history[todayKey(cur)]) { streak++; cur.setDate(cur.getDate() - 1); } else break;
    }

    var h = appbar('FAT 2급 문제은행', '한국공인회계사회 AT자격시험 · 재무회계');
    h += '<main>';
    h += '<section class="hero">' +
      '<div class="date">' + d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + wd + '요일</div>' +
      '<h2>' + (rec ? '오늘의 10문제 완료 🎉' : '오늘의 10문제') + '</h2>' +
      '<p>' + (rec
        ? '점수 ' + rec[0] + ' / ' + rec[1] + ' · ' + (rec[0] === rec[1] ? '전부 맞혔어요!' : '틀린 문제는 오답노트에 담았어요')
        : '이론 4 · 실무 분개 4 · 증빙·조회 2문제 — 매일 새로 바뀌어요') + '</p>' +
      '<div class="row">' +
      '<button class="btn light" data-act="daily">' + (rec ? '한 번 더 풀기' : '바로 풀기') + '</button>' +
      (rec && wN ? '<button class="btn" style="background:rgba(255,255,255,.18)" data-act="tab" data-tab="wrong">오답 ' + wN + '</button>' : '') +
      '</div></section>';

    h += '<button class="conceptcard" data-act="tab" data-tab="concept">' +
      '<span class="ic">📖</span>' +
      '<span class="tx"><b>풀기 전 1분 핵심 개념</b><span>왕초보 단어장 · 분개 공식 · 결산 공식 보고 바로 풀기</span></span>' +
      '<span class="go">→</span></button>';

    h += '<h2 class="sec">오늘 기록</h2><div class="stat">' +
      '<div><b>' + day.total + '</b><span>오늘 푼 문제</span></div>' +
      '<div><b>' + pct(day.right, day.total) + '%</b><span>오늘 정답률</span></div>' +
      '<div><b>' + wN + '</b><span>오답노트</span></div>' +
      '<div><b>' + streak + '</b><span>연속 일수</span></div>' +
      '</div>';

    h += '<h2 class="sec">유형별로 풀기</h2><div class="grid2">';
    ['theory', 'journal', 'evidence'].forEach(function (k) {
      var c = CAT[k];
      var n = countOf(k);
      h += '<button class="catcard" data-act="start-filter" data-filter="' + k + '">' +
        '<div class="emoji">' + c.emoji + '</div><div class="name">' + (k === 'evidence' ? '증빙·조회' : c.name) + '</div>' +
        '<div class="cnt">' + n + '문제</div>' +
        '<div class="bar"><i style="width:' + Math.max(10, pct(n, total)) + '%;background:' + c.color + '"></i></div></button>';
    });
    h += '<button class="catcard" data-act="start-filter" data-filter="all">' +
      '<div class="emoji">🎲</div><div class="name">전체 랜덤</div>' +
      '<div class="cnt">' + total + '문제를 섞어서</div>' +
      '<div class="bar"><i style="width:100%;background:#0f172a"></i></div></button>';
    h += '</div>';

    h += '<h2 class="sec">단원별로 풀기</h2><div class="chips">';
    tags().forEach(function (t) {
      h += '<button class="chip" data-act="start-unit" data-unit="' + esc(t.name) + '">' + esc(t.name) + '<small>' + t.n + '</small></button>';
    });
    h += '</div>';

    h += '<h2 class="sec">시험 정보</h2><div class="card"><div class="note">' +
      '<b>FAT 2급</b> — 실무이론 30%(객관식 10문항) + 실무수행 70%(더존 SmartA·파로스)<br>' +
      '시험시간 60분 · 100점 만점에 <b>70점 이상</b> 합격 · 응시료 39,000원<br>' +
      '이 사이트는 <b>실무이론(재무회계)</b> 범위를 4지선다로 연습해요. 실무수행은 무료 강의 탭에서 더존 화면으로 익혀요.' +
      '</div></div>';

    h += '<div class="card" style="margin-top:10px"><div class="note">' +
      '<b>아이폰 홈 화면에 추가</b><br>사파리에서 열고 → 공유 버튼 → <span class="kbd">홈 화면에 추가</span>' +
      '</div></div>';

    h += '<div class="note" style="margin:14px 2px 0">전체 ' + total + '문제 · 학습 기록은 이 기기에만 저장되고 서버로 보내지 않아요.</div>';
    h += '</main>';
    return h + tabbar();
  }

  function tags() {
    var map = {};
    S.data.forEach(function (q) { map[q.tag] = (map[q.tag] || 0) + 1; });
    return Object.keys(map).map(function (k) { return { name: k, n: map[k] }; });
  }

  /* ───────── 퀴즈 ───────── */
  function renderQuiz() {
    var q = S.quiz;
    var item = q.list[q.i];
    if (!item) return renderResult();
    var picked = q.picks[q.i];
    var answered = picked !== null && picked !== undefined;
    var isBook = !!S.store.book[item.id];

    var h = appbar(esc(q.title), (q.i + 1) + ' / ' + q.list.length + ' 문제', backBtn());
    h += '<main>';
    h += '<div class="qtop"><span class="cnt">' + (q.i + 1) + ' / ' + q.list.length + '</span>' +
      '<div class="progress"><i style="width:' + pct(q.i + (answered ? 1 : 0), q.list.length) + '%"></i></div>' +
      '<button class="iconbtn ' + (isBook ? 'staron' : '') + '" data-act="book" aria-label="북마크" style="width:36px;height:36px;flex:0 0 36px">' +
      '<svg width="21" height="21" viewBox="0 0 24 24" fill="' + (isBook ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg></button>' +
      '</div>';

    h += '<div class="tagrow"><span class="tag">' + esc(item.tag) + '</span>' +
      (item.ref ? '<span class="tag gray">' + esc(item.ref) + '</span>' : '') + '</div>';
    h += '<div class="qtext">' + esc(item.q) + '</div>';

    h += '<div class="opts">';
    item.c.forEach(function (opt, i) {
      var cls = 'opt';
      if (answered) {
        if (i === item.a) cls += ' correct';
        else if (i === picked) cls += ' wrong';
      }
      h += '<button class="' + cls + '" data-act="pick" data-i="' + i + '"' + (answered ? ' disabled' : '') + '>' +
        '<span class="no">' + (i + 1) + '</span><span>' + esc(opt) + '</span></button>';
    });
    h += '</div>';

    if (answered) {
      var ok = picked === item.a;
      h += '<div class="expl ' + (ok ? 'ok' : 'no') + '">' +
        '<div class="head" style="color:' + (ok ? 'var(--green)' : 'var(--red)') + '">' +
        (ok ? '✅ 정답이에요' : '❌ 오답 — 정답은 ' + (item.a + 1) + '번') + '</div>' +
        '<div class="body">' + esc(item.e) + '</div>' +
        '<div class="foot">' + esc(item.tag) + (item.ref ? ' · ' + esc(item.ref) : '') + ' 유형</div></div>';

      if (ok && S.store.wrong[item.id] && S.store.wrong[item.id].done && (q.mode === 'wrong' || q.mode === 'one')) {
        h += '<div class="solvedmsg">오답노트에서 ‘해결됨’으로 옮겼어요<button data-act="undo-done" data-id="' + item.id + '">되돌리기</button></div>';
      }
    }

    h += '<div class="qfoot">' +
      '<button class="btn ghost" data-act="prev"' + (q.i === 0 ? ' disabled' : '') + '>이전</button>' +
      (answered
        ? '<button class="btn" data-act="next">' + (q.i + 1 >= q.list.length ? '결과 보기' : '다음 문제') + '</button>'
        : '<button class="btn ghost" data-act="next">건너뛰기</button>') +
      '</div>';
    h += '</main>';
    return h + tabbar();
  }

  function renderResult() {
    var q = S.result;
    var right = 0, n = 0;
    q.list.forEach(function (item, i) {
      var p = q.picks[i];
      if (p !== null && p !== undefined) { n++; if (p === item.a) right++; }
    });
    var rate = pct(right, n);
    var msg = rate >= 90 ? '거의 다 맞았어요. 이대로만 가요 🔥'
      : rate >= 70 ? '합격선(70점) 넘었어요. 틀린 것만 다시 보면 돼요 💪'
      : rate >= 50 ? '절반 넘게 맞혔어요. 오답노트부터 다시 봐요 📝'
      : '괜찮아요. 해설 읽고 오답노트로 한 번 더 돌려 봐요 🌱';

    var h = appbar(esc(q.title), '결과', '<button class="iconbtn" data-act="home" aria-label="홈">' +
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg></button>');
    h += '<main><div class="card"><div class="result">' +
      '<div class="score">' + right + '<small> / ' + n + '</small></div>' +
      '<div class="msg">' + (n ? msg : '푼 문제가 없어요') + '</div></div>' +
      '<div class="stat" style="margin-top:16px">' +
      '<div><b>' + rate + '%</b><span>정답률</span></div>' +
      '<div><b>' + (n - right) + '</b><span>틀린 문제</span></div>' +
      '<div><b>' + openWrongIds().length + '</b><span>오답노트</span></div>' +
      '<div><b>' + Object.keys(S.store.book).length + '</b><span>북마크</span></div>' +
      '</div>' +
      '<div style="margin-top:16px;display:grid;gap:9px">' +
      '<button class="btn wide" data-act="again">한 번 더 풀기</button>' +
      '<button class="btn wide ghost" data-act="tab" data-tab="wrong">오답노트 보기</button>' +
      '<button class="btn wide ghost" data-act="home">홈으로</button>' +
      '</div></div>';

    var wrong = [];
    q.list.forEach(function (item, i) {
      var p = q.picks[i];
      if (p !== null && p !== undefined && p !== item.a) wrong.push(item);
    });
    if (wrong.length) {
      h += '<h2 class="sec">이번에 틀린 문제</h2><div class="card" style="padding:4px 14px">';
      wrong.forEach(function (item) {
        h += '<div class="listitem"><div class="t">' + esc(item.q) +
          '<div class="m">정답: ' + esc(item.c[item.a]) + '</div></div></div>';
      });
      h += '</div>';
    }
    h += '</main>';
    return h + tabbar();
  }

  /* ───────── 오답노트 ───────── */
  function renderWrong() {
    var open = openWrongIds(), done = doneWrongIds();
    var h = appbar('오답노트', '틀린 문제는 자동으로 쌓여요');
    h += '<main>';
    if (!open.length && !done.length) {
      h += '<div class="empty"><div class="big">🗂️</div>아직 오답이 없어요.<br>문제를 풀면서 틀리면 여기에 자동으로 담겨요.</div></main>' + tabbar();
      return h;
    }
    h += '<div style="display:grid;gap:9px;margin-bottom:14px">' +
      '<button class="btn wide" data-act="wrong-start"' + (open.length ? '' : ' disabled') + '>오답 다시 풀기 (' + Math.min(30, open.length) + '문제)</button>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:9px">' +
      '<button class="btn ghost" data-act="wrong-clear" style="padding:10px;min-height:44px;font-size:13px">오답 비우기</button>' +
      '<button class="btn ghost" data-act="wrong-done-clear" style="padding:10px;min-height:44px;font-size:13px">해결됨 삭제</button>' +
      '</div></div>';

    h += '<div class="rowline" style="margin-bottom:4px"><h2>틀린 문제</h2><span>' + open.length + '개</span></div>';
    if (!open.length) {
      h += '<div class="card"><div class="note" style="margin:0">지금은 다시 볼 오답이 없어요. 아래 ‘해결됨’에서 되돌릴 수 있어요.</div></div>';
    } else {
      h += '<div class="card" style="padding:2px 14px">';
      open.forEach(function (id) {
        var item = S.index[id]; if (!item) return;
        var w = S.store.wrong[id];
        h += '<div class="listitem"><div class="t">' + esc(item.q) +
          '<div class="m">' + w.n + '회 틀림 · 최근 ' + shortDate(w.last) + ' · ' + esc(item.tag) + '</div></div>' +
          '<button class="mini" data-act="solve-one" data-id="' + id + '">다시 풀기</button>' +
          '<button class="mini red" data-act="wrong-del" data-id="' + id + '">삭제</button></div>';
      });
      h += '</div>';
    }

    if (done.length) {
      h += '<h2 class="sec">해결됨 <span style="font-weight:600;color:#94a3b8">' + done.length + '</span></h2>';
      h += '<div class="card" style="padding:2px 14px">';
      done.forEach(function (id) {
        var item = S.index[id]; if (!item) return;
        var w = S.store.wrong[id];
        h += '<div class="listitem"><div class="t">' + esc(item.q) +
          '<div class="m">다시 풀어서 맞힘 · 최근 ' + shortDate(w.last) + '</div></div>' +
          '<button class="mini" data-act="wrong-restore" data-id="' + id + '">복원</button></div>';
      });
      h += '</div>';
    }
    h += '</main>';
    return h + tabbar();
  }

  /* ───────── 북마크 ───────── */
  function renderBook() {
    var ids = Object.keys(S.store.book);
    var h = appbar('북마크', '별표한 문제만 모아서');
    h += '<main>';
    if (!ids.length) {
      h += '<div class="empty"><div class="big">🔖</div>문제 화면 오른쪽 위 별을 누르면<br>여기에 담겨요. 헷갈리는 문제를 모아 두세요.</div></main>' + tabbar();
      return h;
    }
    h += '<div style="margin-bottom:14px"><button class="btn wide" data-act="book-start">북마크 문제 풀기 (' + ids.length + ')</button></div>';
    h += '<div class="card" style="padding:2px 14px">';
    ids.forEach(function (id) {
      var item = S.index[id]; if (!item) return;
      h += '<div class="listitem"><div class="t">' + esc(item.q) +
        '<div class="m">' + esc(item.tag) + (item.ref ? ' · ' + esc(item.ref) : '') + '</div></div>' +
        '<button class="mini" data-act="solve-one" data-id="' + id + '">풀기</button>' +
        '<button class="mini red" data-act="unbook" data-id="' + id + '">해제</button></div>';
    });
    h += '</div></main>';
    return h + tabbar();
  }

  /* ───────── 무료 강의 ───────── */
  function renderLecture() {
    var h = appbar('무료 강의', 'FAT 2급 유튜브 강의 (2026-12-07 확인)');
    h += '<main>';
    h += '<div class="card" style="margin-bottom:14px"><div class="note" style="margin:0">' +
      '한국공인회계사회 <b>FAT 2급</b>을 다루는 유튜브 강의만 골랐어요. 카드를 누르면 유튜브 앱이나 웹으로 바로 열려요.<br>' +
      '이론 → 실무(더존) → 기출 순서로 보면 좋아요.' +
      '</div></div>';
    h += '<div class="note" style="margin:0 2px 12px;font-weight:700;color:#7c8ba3">이론 · 실무(더존) · 기출 · 입문 순서로 담았어요</div>';    LECTURES.forEach(function (l) {
      h += '<a class="lec" href="' + l.url + '" target="_blank" rel="noopener noreferrer">' +
        '<div class="top"><span class="badge ' + l.cls + '">' + l.type + '</span><span class="ch">' + esc(l.ch) + '</span></div>' +
        '<h3>' + esc(l.title) + '</h3>' +
        '<div class="desc">' + esc(l.desc) + '</div>' +
        '<div class="meta"><span>' + esc(l.meta) + '</span><span class="go">유튜브에서 보기 →</span></div></a>';
    });
    h += '<div class="note" style="margin:14px 2px 0">강의는 각 채널에서 무료로 공개한 영상이에요. 채널 사정으로 영상이 내려가면 재생되지 않을 수 있어요.</div>';
    h += '</main>';
    return h + tabbar();
  }

  /* ───────── 개념정리 ───────── */
  function renderConcept() {
    var total = S.data.length;
    var h = appbar('개념정리', '문제 풀기 전 1분 · 단어장부터 공식까지');
    h += '<main>';
    h += '<div class="card" style="margin-bottom:14px"><div class="note" style="margin:0">' +
      '헷갈리는 부분만 펼쳐서 읽고, 맨 아래 <b>이 단원 문제 바로 풀기</b>로 바로 넘어가세요.<br>' +
      '개념 ' + CONCEPTS.length + '개 · 전체 ' + total + '문제와 연결돼 있어요.' +
      '</div></div>';
    CONCEPTS.forEach(function (c, i) {
      var n = 0;
      c.units.forEach(function (u) {
        S.data.forEach(function (q) { if (q.tag === u) n++; });
      });
      var open = S.openConcept === c.key;
      h += '<section class="concept' + (open ? ' open' : '') + '" id="cpt-' + c.key + '">' +
        '<button class="concept-head" data-act="concept-toggle" data-key="' + c.key + '" aria-expanded="' + open + '">' +
        '<span class="ce">' + c.emoji + '</span>' +
        '<span class="ct"><b>' + (i + 1) + '. ' + esc(c.title) + '</b><span>' + esc(c.sub) + '</span></span>' +
        '<span class="arw">▾</span></button>' +
        '<div class="concept-body">' + c.body +
        '<div class="tagrow" style="margin:12px 0 0">' +
        c.units.map(function (u) { return '<span class="tag gray">' + esc(u) + '</span>'; }).join('') +
        '</div>' +
        '<button class="jump" data-act="concept-start" data-key="' + c.key + '">이 단원 문제 바로 풀기 → <small>' + n + '문제</small></button>' +
        '</div></section>';
    });
    h += '</main>';
    return h + tabbar();
  }

  /* ───────── 렌더 ───────── */
  function render() {
    var shell = document.getElementById('shell');
    var h;
    if (S.result) h = renderResult();
    else if (S.quiz) h = renderQuiz();
    else if (S.tab === 'wrong') h = renderWrong();
    else if (S.tab === 'concept') h = renderConcept();
    else if (S.tab === 'book') h = renderBook();
    else if (S.tab === 'lecture') h = renderLecture();
    else h = renderHome();
    shell.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ───────── 동작 ───────── */
  function startQuiz(list, mode, title, from) {
    if (!list.length) { toast('문제가 없어요'); return; }
    S.result = null;
    S.quiz = { list: list, i: 0, picks: new Array(list.length).fill(null), mode: mode, title: title, from: from || null };
    render();
  }

  function pick(i) {
    var q = S.quiz; if (!q) return;
    if (q.picks[q.i] !== null) return;
    var item = q.list[q.i];
    var ok = i === item.a;
    q.picks[q.i] = i;

    S.store.stats.answered++;
    var tk = todayKey();
    var day = S.store.days[tk] = S.store.days[tk] || { right: 0, total: 0 };
    day.total++;
    if (ok) { S.store.stats.correct++; day.right++; }

    if (ok) {
      if ((q.mode === 'wrong' || q.mode === 'one') && S.store.wrong[item.id]) {
        S.store.wrong[item.id].done = true;
        S.store.wrong[item.id].last = Date.now();
      }
    } else {
      var w = S.store.wrong[item.id] || { n: 0, first: Date.now(), done: false };
      w.n++; w.last = Date.now(); w.done = false;
      S.store.wrong[item.id] = w;
    }
    save(); render();
    var ex = document.querySelector('.expl');
    if (ex) { try { ex.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {} }
  }

  function next() {
    var q = S.quiz; if (!q) return;
    if (q.i + 1 >= q.list.length) { finish(); return; }
    q.i++; render();
  }
  function prev() { var q = S.quiz; if (!q || q.i === 0) return; q.i--; render(); }

  function finish() {
    var q = S.quiz;
    var right = 0, n = 0;
    q.list.forEach(function (item, i) {
      if (q.picks[i] !== null) { n++; if (q.picks[i] === item.a) right++; }
    });
    if (q.mode === 'daily') {
      S.store.history[todayKey()] = [right, q.list.length];
      save();
    }
    S.result = q; S.quiz = null; render();
  }

  function quit() {
    if (S.quiz) {
      var answered = S.quiz.picks.filter(function (p) { return p !== null; }).length;
      if (answered && !confirm('풀던 문제를 그만둘까요? 지금까지 푼 기록은 저장돼요.')) return;
      var backTab = S.quiz.from || 'home';
      S.quiz = null; S.result = null; S.tab = backTab; render(); return;
    }
    S.result = null; S.tab = 'home'; render();
  }

  function onClick(e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act');

    if (act === 'tab') {
      if (S.quiz) {
        var answered = S.quiz.picks.filter(function (p) { return p !== null; }).length;
        if (answered && !confirm('풀던 문제를 그만둘까요? 지금까지 푼 기록은 저장돼요.')) return;
      }
      S.quiz = null; S.result = null;
      S.tab = el.getAttribute('data-tab'); render(); return;
    }
    if (act === 'home') { S.quiz = null; S.result = null; S.tab = 'home'; render(); return; }
    if (act === 'quit') { quit(); return; }
    if (act === 'daily') { S.tab = 'home'; startQuiz(buildDaily(todayKey()), 'daily', '오늘의 10문제'); return; }
    if (act === 'start-filter') {
      var f = el.getAttribute('data-filter');
      startQuiz(shuffle(poolOf(f)), 'free', f === 'all' ? '전체 랜덤' : (f === 'evidence' ? '증빙·조회' : CAT[f].name));
      return;
    }
    if (act === 'start-unit') {
      var unit = el.getAttribute('data-unit');
      startQuiz(shuffle(S.data.filter(function (q) { return q.tag === unit; })), 'free', unit);
      return;
    }
    if (act === 'concept-toggle') {
      var card = el.closest ? el.closest('.concept') : null;
      if (!card) return;
      var wasOpen = card.classList.contains('open');
      var cards = document.querySelectorAll('.concept.open');
      for (var ci = 0; ci < cards.length; ci++) {
        cards[ci].classList.remove('open');
        var hd = cards[ci].querySelector('.concept-head');
        if (hd) hd.setAttribute('aria-expanded', 'false');
      }
      if (!wasOpen) {
        card.classList.add('open');
        el.setAttribute('aria-expanded', 'true');
        S.openConcept = el.getAttribute('data-key');
      } else {
        S.openConcept = null;
      }
      return;
    }
    if (act === 'concept-start') {
      var ck = el.getAttribute('data-key');
      var cc = conceptByKey(ck);
      if (!cc) return;
      var pool = S.data.filter(function (q) { return cc.units.indexOf(q.tag) >= 0; });
      startQuiz(shuffle(pool), 'free', cc.units.length === 1 ? cc.units[0] : cc.title, 'concept');
      return;
    }
    if (act === 'pick') { pick(parseInt(el.getAttribute('data-i'), 10)); return; }
    if (act === 'next') { next(); return; }
    if (act === 'prev') { prev(); return; }
    if (act === 'book') {
      var item = S.quiz.list[S.quiz.i];
      if (S.store.book[item.id]) { delete S.store.book[item.id]; toast('북마크를 해제했어요'); }
      else { S.store.book[item.id] = 1; toast('북마크에 담았어요'); }
      save(); render(); return;
    }
    if (act === 'undo-done') {
      var id = el.getAttribute('data-id');
      if (S.store.wrong[id]) { S.store.wrong[id].done = false; save(); render(); toast('오답노트로 되돌렸어요'); }
      return;
    }
    if (act === 'again') {
      var q = S.result; if (!q) return;
      startQuiz(q.mode === 'daily' ? shuffle(q.list) : q.list.slice(), q.mode, q.title, q.from);
      return;
    }
    if (act === 'wrong-start') {
      var ids = openWrongIds().slice(0, 30);
      startQuiz(ids.map(function (i) { return S.index[i]; }).filter(Boolean), 'wrong', '오답 다시 풀기');
      return;
    }
    if (act === 'wrong-del') {
      var wid = el.getAttribute('data-id');
      if (S.store.wrong[wid]) { delete S.store.wrong[wid]; save(); render(); toast('오답노트에서 지웠어요'); }
      return;
    }
    if (act === 'wrong-restore') {
      var rid = el.getAttribute('data-id');
      if (S.store.wrong[rid]) { S.store.wrong[rid].done = false; save(); render(); toast('오답노트로 되돌렸어요'); }
      return;
    }
    if (act === 'wrong-clear') {
      if (confirm('오답노트를 모두 지울까요? (북마크는 그대로 남아요)')) { S.store.wrong = {}; save(); render(); }
      return;
    }
    if (act === 'wrong-done-clear') {
      if (confirm('해결됨으로 옮긴 문제를 모두 지울까요?')) {
        Object.keys(S.store.wrong).forEach(function (k) { if (S.store.wrong[k].done) delete S.store.wrong[k]; });
        save(); render();
      }
      return;
    }
    if (act === 'solve-one') {
      var sid = el.getAttribute('data-id');
      var it = S.index[sid];
      if (it) startQuiz([it], 'one', '문제 하나');
      return;
    }
    if (act === 'unbook') {
      delete S.store.book[el.getAttribute('data-id')];
      save(); render(); return;
    }
    if (act === 'book-start') {
      var bids = Object.keys(S.store.book).map(function (i) { return S.index[i]; }).filter(Boolean);
      startQuiz(shuffle(bids), 'free', '북마크 문제');
      return;
    }
  }

  function onKey(e) {
    if (!S.quiz) return;
    if (e.key >= '1' && e.key <= '4') {
      if (S.quiz.picks[S.quiz.i] === null) pick(parseInt(e.key, 10) - 1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      if (S.quiz.picks[S.quiz.i] !== null) { e.preventDefault(); next(); }
    } else if (e.key === 'Escape') { quit(); }
  }

  function boot() {
    S.store = loadStore();
    S.data = (window.FAT_QUESTIONS || []).slice();
    S.data.forEach(function (q) { S.index[q.id] = q; });
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    if (!S.data.length) {
      document.getElementById('shell').innerHTML = '<div class="empty"><div class="big">⚠️</div>문제 데이터를 불러오지 못했어요.<br>새로고침해 주세요.</div>';
      return;
    }
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
