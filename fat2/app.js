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

  var S = { data: [], index: {}, store: null, tab: 'home', quiz: null, result: null };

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
      ['wrong', '오답노트', '<path d="M9 3h6l1 3h4v15H4V6h4z"/><path d="M9 11h6M9 15h4"/>'],
      ['book', '북마크', '<path d="M6 3h12v18l-6-4.5L6 21z"/>'],
      ['lecture', '무료 강의', '<rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10.5 9.2v5.6l4.8-2.8z"/>']
    ];
    return '<nav class="tabbar">' + tabs.map(function (t) {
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
    h += '<div class="chips" style="margin-bottom:12px">' +
      '<span class="chip on">이론</span><span class="chip on">실무·더존</span><span class="chip on">기출</span><span class="chip on">입문</span></div>';
    LECTURES.forEach(function (l) {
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

  /* ───────── 렌더 ───────── */
  function render() {
    var shell = document.getElementById('shell');
    var h;
    if (S.result) h = renderResult();
    else if (S.quiz) h = renderQuiz();
    else if (S.tab === 'wrong') h = renderWrong();
    else if (S.tab === 'book') h = renderBook();
    else if (S.tab === 'lecture') h = renderLecture();
    else h = renderHome();
    shell.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ───────── 동작 ───────── */
  function startQuiz(list, mode, title) {
    if (!list.length) { toast('문제가 없어요'); return; }
    S.result = null;
    S.quiz = { list: list, i: 0, picks: new Array(list.length).fill(null), mode: mode, title: title };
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
      S.quiz = null; S.result = null; S.tab = 'home'; render(); return;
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
      startQuiz(q.mode === 'daily' ? shuffle(q.list) : q.list.slice(), q.mode, q.title);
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
