/* ==========================================================
   사랑이♡석화님 미니홈피 비서실 — 화면 로직
   데이터는 data.js 의 window.BISEO_DATA 하나만 읽습니다.
   ========================================================== */
(function () {
  "use strict";

  var D = window.BISEO_DATA;
  var PIN = "1013";
  var LS_UNLOCK = "biseo-unlock-v1";
  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* ---------- 저장소 (사파리 사생활 보호 모드에서도 죽지 않게) ---------- */
  function store(kind) {
    try { return kind === "session" ? window.sessionStorage : window.localStorage; }
    catch (e) { return null; }
  }
  function sget(k, kind) { var s = store(kind); try { return s ? s.getItem(k) : null; } catch (e) { return null; } }
  function sset(k, v, kind) { var s = store(kind); try { if (s) s.setItem(k, v); } catch (e) {} }
  function sdel(k, kind) { var s = store(kind); try { if (s) s.removeItem(k); } catch (e) {} }

  /* ---------- 날짜 도우미 ---------- */
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function ymd(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function parseDate(s) {
    var p = String(s || "").split("-");
    if (p.length < 3) return null;
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }
  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function daysUntil(s) {
    var t = parseDate(s);
    if (!t) return null;
    return Math.round((startOfDay(t) - startOfDay(new Date())) / 86400000);
  }
  function fmtMD(s) {
    var d = parseDate(s);
    return d ? (d.getMonth() + 1) + "/" + d.getDate() : "";
  }
  var WEEK = ["일", "월", "화", "수", "목", "금", "토"];
  function todayLabel() {
    var n = new Date();
    return (n.getMonth() + 1) + "월 " + n.getDate() + "일 " + WEEK[n.getDay()] + "요일";
  }

  /* ---------- 잠금 ---------- */
  var lockEl = $("#lock"), lockCard = $("#lockCard"), pinDots = $("#pinDots"),
      pinMsg = $("#pinMsg"), entry = "", tries = 0, unlockedAlready = false;

  function isUnlocked() {
    return sget("biseo-session", "session") === "1" || sget(LS_UNLOCK, "local") === "1";
  }
  function paintDots() {
    var dots = pinDots.children;
    for (var i = 0; i < dots.length; i++) dots[i].className = i < entry.length ? "on" : "";
  }
  function setMsg(t, bad) {
    pinMsg.textContent = t || "\u00A0";
    pinMsg.className = "pin-msg" + (bad ? " bad" : "");
  }
  function pressKey(k) {
    if (k === "back") { entry = entry.slice(0, -1); paintDots(); return; }
    if (k === "clear") { entry = ""; paintDots(); return; }
    if (!/^[0-9]$/.test(k) || entry.length >= 4) return;
    entry += k;
    paintDots();
    if (entry.length === 4) setTimeout(checkPin, 130);
  }
  function checkPin() {
    if (entry === PIN) {
      sset("biseo-session", "1", "session");
      if ($("#remember").checked) sset(LS_UNLOCK, "1", "local");
      else sdel(LS_UNLOCK, "local");
      setMsg("열렸어요! 잠깐만요 ♡");
      lockEl.classList.add("gone");
      showApp();
      return;
    }
    tries++;
    lockCard.classList.remove("shake");
    void lockCard.offsetWidth;
    lockCard.classList.add("shake");
    entry = "";
    paintDots();
    if (tries >= 3) setMsg("비밀번호가 자꾸 달라요. 잊으셨다면 사랑이에게 물어봐 주세요.", true);
    else setMsg("비밀번호가 달라요. 다시 눌러 주세요.", true);
  }

  if (isUnlocked()) {
    unlockedAlready = true;
    lockEl.classList.add("gone");
  }
  $("#keypad").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-key]");
    if (b) pressKey(b.getAttribute("data-key"));
  });
  document.addEventListener("keydown", function (e) {
    if (lockEl.classList.contains("gone")) return;
    if (/^[0-9]$/.test(e.key)) pressKey(e.key);
    else if (e.key === "Backspace") pressKey("back");
    else if (e.key === "Escape") pressKey("clear");
  });

  /* ---------- 방문 카운터 ---------- */
  function bumpVisits() {
    var today = ymd(new Date());
    var tKey = "biseo-visit-day-" + today;
    var t = parseInt(sget(tKey, "local") || "0", 10) + 1;
    var total = parseInt(sget("biseo-visit-total", "local") || "0", 10) + 1;
    sset(tKey, String(t), "local");
    sset("biseo-visit-total", String(total), "local");
    return { today: t, total: total };
  }

  /* ---------- 체크리스트 ---------- */
  var CHECK_KEY = "biseo-checks-" + (D.todayKey || ymd(new Date()));
  function checks() {
    try { return JSON.parse(sget(CHECK_KEY, "local") || "{}") || {}; }
    catch (e) { return {}; }
  }
  function setCheck(id, on) {
    var c = checks();
    if (on) c[id] = 1; else delete c[id];
    sset(CHECK_KEY, JSON.stringify(c), "local");
  }

  /* ---------- D-day ---------- */
  function ddayInfo(deadline) {
    if (!deadline) return { cls: "none", top: "대기", bottom: "날짜 미정" };
    var d = daysUntil(deadline);
    if (d === null) return { cls: "none", top: "대기", bottom: "" };
    if (d === 0) return { cls: "d0", top: "D-DAY", bottom: "오늘" };
    if (d > 0) return { cls: d <= 3 ? "d3" : "", top: "D-" + d, bottom: fmtMD(deadline) };
    return { cls: "done", top: "지남", bottom: fmtMD(deadline) };
  }

  /* ---------- 나이 ---------- */
  function ageText(birth) {
    var b = parseDate(birth); if (!b) return "";
    var n = startOfDay(new Date()), bd = startOfDay(b);
    var months = (n.getFullYear() - bd.getFullYear()) * 12 + (n.getMonth() - bd.getMonth());
    var anchor = new Date(bd.getFullYear(), bd.getMonth() + months, bd.getDate());
    if (anchor > n) {
      months--;
      anchor = new Date(bd.getFullYear(), bd.getMonth() + months, bd.getDate());
    }
    var days = Math.round((n - anchor) / 86400000);
    return "만 " + months + "개월 " + days + "일";
  }

  /* ---------- 헤더 ---------- */
  function renderHeader() {
    var w = D.weather || {};
    $("#mhUpdated").textContent = D.updatedLabel || "";
    $("#feelingText").textContent = (D.feeling && D.feeling.text) || "";
    $("#feelingSub").textContent = (D.feeling && D.feeling.sub) || "";
    $("#weatherChip").textContent = (w.icon || "") + " " + (w.place || "") + " " + (w.now || "") + " " + (w.cond || "");
    $("#tempChip").textContent = "최저 " + w.low + " / 최고 " + w.high;
    $("#dustChip").textContent = w.dust || "";
    $("#dateChip").textContent = todayLabel();
    document.title = "사랑이♡석화님 미니홈피 비서실";
  }

  /* ---------- 프로필 ---------- */
  function renderProfile(v) {
    var o = D.owner || {};
    $("#profileCard").innerHTML =
      '<div class="profile-top">' +
        '<img src="' + (o.avatar || "apple-touch-icon.png") + '" alt="사랑이 캐릭터">' +
        '<div class="who"><b>' + (o.name || "") + ' 님</b><span>' + (o.handle || "") + '</span></div>' +
      '</div>' +
      '<div class="counts"><span>TODAY <b>' + v.today + '</b></span><span>TOTAL <b>' + v.total + '</b></span><span>일촌 <b>' + (o.ilchon || "사랑이") + ' ♡</b></span></div>' +
      '<div class="memo"><b>사랑이 한마디</b>' + (D.feeling && D.feeling.sub ? D.feeling.sub : "오늘도 옆에 있을게요") + '</div>';
  }

  /* ---------- 홈 ---------- */
  function renderHome() {
    var h = D.home || {};
    var c = checks();

    var rows = (h.today || []).map(function (t) {
      var on = !!c[t.id];
      return '<li class="today-item' + (on ? " done" : "") + '" data-check="' + t.id + '">' +
        '<button type="button" class="check' + (on ? " on" : "") + '" aria-label="체크"></button>' +
        '<div class="t-body">' +
          '<div class="t-row"><span class="t-time">' + (t.time || "") + '</span>' +
            (t.tag ? '<span class="tag ' + (t.tone || "") + '">' + t.tag + '</span>' : "") + '</div>' +
          '<div class="t-title">' + t.title + '</div>' +
          '<div class="t-desc">' + t.desc + '</div>' +
        '</div></li>';
    }).join("");

    var total = (h.today || []).length;

    var timeline = (h.timeline || []).map(function (t) {
      return '<li><span class="tt">' + t.time + '</span><span>' + t.text + '</span></li>';
    }).join("");

    var links = (h.links || []).map(function (l) {
      return '<a href="' + l.url + '" target="_blank" rel="noopener"><span class="ic">' + (l.icon || "🔗") + '</span>' + l.label + '</a>';
    }).join("");

    return '<section class="panel active" id="panel-home">' +
      '<div class="card tight orange">' +
        '<div class="room">' +
          '<picture>' +
            '<source media="(max-width:560px)" srcset="img/miniroom_small.jpg">' +
            '<img src="img/miniroom.jpg" alt="사랑이와 주원이, 강아지가 있는 미니룸" width="1400" height="933">' +
          '</picture>' +
          '<span class="room-tag">석화 님의 미니룸 · TODAY</span>' +
        '</div>' +
        '<p class="room-cap">' + (h.roomCaption || "") + '</p>' +
      '</div>' +

      '<div class="ilchon">' +
        '<div class="who"><img src="apple-touch-icon.png" alt="">일촌평 · ' + (D.ilchon.from || "사랑이") + '</div>' +
        '<p>' + (D.ilchon.text || "") + '</p>' +
      '</div>' +

      '<div class="card">' +
        '<div class="card-head">' +
          '<h2 class="card-title"><span class="dot"></span>오늘 챙길 일</h2>' +
          '<span class="card-more">' + (D.updatedLabel || "") + '</span>' +
        '</div>' +
        '<div class="progress-wrap"><div class="progress"><b id="progBar"></b></div>' +
          '<span class="progress-num" id="progNum">0 / ' + total + '</span></div>' +
        '<ul class="today-list" id="todayList">' + rows + '</ul>' +
      '</div>' +

      '<div class="card sky tight">' +
        '<div class="card-head"><h2 class="card-title"><span class="dot" style="background:#5aa9dd"></span>오늘의 흐름</h2></div>' +
        '<ul class="timeline">' + timeline + '</ul>' +
      '</div>' +

      '<div class="card tight">' +
        '<div class="card-head"><h2 class="card-title"><span class="dot" style="background:#ffb6c9"></span>바로가기</h2>' +
          '<span class="card-more">새 창으로 열려요</span></div>' +
        '<div class="links">' + links + '</div>' +
      '</div>' +
    '</section>';
  }

  function paintProgress() {
    var list = $("#todayList"); if (!list) return;
    var items = list.querySelectorAll("[data-check]");
    var c = checks(), done = 0;
    for (var i = 0; i < items.length; i++) {
      var id = items[i].getAttribute("data-check");
      if (c[id]) done++;
    }
    var pct = items.length ? Math.round(done / items.length * 100) : 0;
    var bar = $("#progBar"), num = $("#progNum");
    if (bar) bar.style.width = pct + "%";
    if (num) num.textContent = done + " / " + items.length + (done === items.length && items.length ? " · 다 했어요!" : "");
  }

  /* ---------- 체험단 ---------- */
  function renderChekhumdan() {
    var k = D.chekhumdan || {};
    var items = (k.items || []).slice().sort(function (a, b) {
      var da = a.deadline ? daysUntil(a.deadline) : 9999;
      var db = b.deadline ? daysUntil(b.deadline) : 9999;
      return da - db;
    });

    var cards = items.map(function (it) {
      var d = ddayInfo(it.deadline);
      var urgent = it.deadline && daysUntil(it.deadline) !== null && daysUntil(it.deadline) >= 0 && daysUntil(it.deadline) <= 2;
      return '<div class="cd' + (urgent ? " urgent" : "") + '">' +
        '<div class="dday ' + d.cls + '"><b>' + d.top + '</b>' + d.bottom + '</div>' +
        '<div class="c-body">' +
          '<div class="c-name">' + it.name + '</div>' +
          '<div class="c-kind">' + (it.kind || "") + '</div>' +
          '<div class="c-note">' + (it.note || "") + '</div>' +
        '</div></div>';
    }).join("");

    var summary = (k.summary || []).map(function (s, i) {
      var v = s.value;
      if (i === 0) {
        var dated = items.filter(function (x) { return !!x.deadline; }).length;
        v = dated + "건";
      } else if (i === 1) {
        var n = items.filter(function (x) {
          var d = x.deadline ? daysUntil(x.deadline) : null;
          return d !== null && d >= 0 && d <= 6;
        }).length;
        v = n + "건";
      }
      return '<span class="chip warm">' + s.label + ' <b>' + v + '</b></span>';
    }).join(" ");

    var pending = (k.pending || []).map(function (p) {
      var nm = p.url ? '<a href="' + p.url + '" target="_blank" rel="noopener">' + p.name + '</a>' : p.name;
      return '<div class="ins"><div class="h"><b>' + nm + '</b><span class="state wait">' + p.state + '</span></div>' +
        '<div class="n">' + p.note + '</div></div>';
    }).join("");

    var samples = (k.freeSamples || []).map(function (s) {
      return '<li><div><div class="t-title" style="font-size:12.5px">' + s.name + '</div>' +
        '<div class="t-desc">' + s.cond + '</div></div>' +
        '<a href="' + s.url + '" target="_blank" rel="noopener" class="card-more" style="flex:0 0 auto">열기 →</a></li>';
    }).join("");

    return '<section class="panel" id="panel-chekhumdan">' +
      '<div class="card tight">' +
        '<div class="card-head"><h2 class="card-title"><span class="dot"></span>체험단·서포터즈·설문</h2>' +
          '<span class="card-more">마감일 순</span></div>' +
        '<div class="links" style="margin-bottom:9px">' + summary + '</div>' +
        '<div class="cd-list">' + cards + '</div>' +
      '</div>' +
      '<div class="card tight">' +
        '<div class="card-head"><h2 class="card-title"><span class="dot" style="background:#ffb6c9"></span>발행·후속 대기</h2></div>' +
        pending +
      '</div>' +
      '<div class="card sky tight">' +
        '<div class="card-head"><h2 class="card-title"><span class="dot" style="background:#5aa9dd"></span>무료샘플·체험딜</h2>' +
          '<span class="card-more">' + (D.updatedLabel || "") + '</span></div>' +
        '<ul class="today-list">' + samples + '</ul>' +
      '</div>' +
      '<div class="note">신청은 사랑이에게 말하면 마케팅 선택 동의는 빼고 진행해요. 네이버 계정 대신 <b>구글 계정(tjrghk19@gmail.com)</b>으로 신청합니다.</div>' +
    '</section>';
  }

  /* ---------- 주원이·이유식·보험 ---------- */
  function renderJuwon() {
    var j = D.juwon || {};
    var menu = (j.menu && j.menu.items || []).map(function (m) { return '<li>' + m + '</li>'; }).join("");
    var links = (j.links || []).map(function (l) {
      return '<div class="ins"><div class="h"><b><a href="' + l.url + '" target="_blank" rel="noopener">' + l.label + ' →</a></b></div>' +
        '<div class="n">' + l.note + '</div></div>';
    }).join("");
    var vaccine = j.vaccine || {};
    var vd = vaccine.date ? parseDate(vaccine.date) : null;
    var vDd = vaccine.date ? ddayInfo(vaccine.date) : null;
    var ins = (j.insurance || []).map(function (x) {
      var cls = x.state.indexOf("대기") >= 0 ? "state" : "state ok";
      return '<div class="ins"><div class="h"><b>' + x.title + '</b><span class="' + cls + '">' + x.state + '</span></div>' +
        '<div class="n">' + x.note + '</div></div>';
    }).join("");

    return '<section class="panel" id="panel-juwon">' +
      '<div class="card pinkbg tight">' +
        '<div class="baby-head">' +
          '<div class="baby-badge">👶</div>' +
          '<div><div class="n">' + (j.name || "주원이") + ' · ' + (j.stage || "") + '</div>' +
            '<div class="s">' + (j.birth || "") + '생 · <span class="age">' + ageText(j.birth) + '</span></div></div>' +
        '</div>' +
        '<div class="card-title" style="margin-bottom:4px"><span class="dot" style="background:#ffb6c9"></span>' + (j.menu && j.menu.title || "오늘의 이유식") + '</div>' +
        '<ul class="menu-list">' + menu + '</ul>' +
      '</div>' +

      '<div class="card tight">' +
        '<div class="card-head"><h2 class="card-title"><span class="dot"></span>이유식 식재료</h2></div>' +
        '<div class="counter"><span class="num">' + ((j.ingredients && j.ingredients.count) || "") + '</span>' +
          '<span style="font-family:var(--body);font-size:11.5px;color:#8a7f72">' + ((j.ingredients && j.ingredients.note) || "") + '</span></div>' +
        '<div style="margin-top:8px">' + links + '</div>' +
      '</div>' +

      '<div class="card tight">' +
        '<div class="card-head"><h2 class="card-title"><span class="dot" style="background:#ffb6c9"></span>예방접종</h2>' +
          (vDd ? '<span class="state wait">' + vDd.top + '</span>' : "") + '</div>' +
        '<div class="vaccine">' +
          '<div class="cal"><div class="d">' + (vd ? vd.getDate() : "-") + '</div><div class="m">' + (vd ? (vd.getMonth() + 1) + "월" : "") + '</div></div>' +
          '<div class="v-body"><b>' + (vaccine.date || "") + ' ' + (vaccine.weekday || "") + '</b>' +
            (vaccine.alarms || []).join(" · ") + '<br>' + (vaccine.note || "") + '</div>' +
        '</div>' +
      '</div>' +

      '<div class="card tight">' +
        '<div class="card-head"><h2 class="card-title"><span class="dot" style="background:#5aa9dd"></span>보험·육아휴직</h2></div>' +
        ins +
      '</div>' +
    '</section>';
  }

  /* ---------- 직구·이사·감시 ---------- */
  function renderJikgu() {
    var g = D.jikgu || {};
    var orders = (g.orders || []).map(function (o) {
      var cls = o.tone === "done" ? "state ok" : "state wait";
      return '<div class="order">' +
        '<div class="o-top"><span class="o-id">' + (o.id || "") + '</span><span class="' + cls + '">' + o.state + '</span></div>' +
        '<div class="o-name">' + o.name + '</div>' +
        '<div class="o-meta">' + o.amount + ' · ' + o.note + '</div>' +
      '</div>';
    }).join("");

    var lh = g.lh || {};
    var rows = (lh.rows || []).map(function (r) {
      return '<li><span class="k">' + r.k + '</span><span class="v">' + r.v + '</span></li>';
    }).join("");
    var contractDday = null;
    (lh.rows || []).forEach(function (r) {
      if (r.k.indexOf("계약 기간") >= 0) {
        var m = String(r.v).match(/(\d{4}-\d{2}-\d{2})/);
        if (m) contractDday = ddayInfo(m[1]);
      }
    });

    var watch = g.watch || {};

    return '<section class="panel" id="panel-jikgu">' +
      '<div class="card tight">' +
        '<div class="card-head"><h2 class="card-title"><span class="dot"></span>일본 직구 · 조이포스트</h2>' +
          '<span class="card-more">배대지</span></div>' +
        orders +
        '<div class="note" style="margin-top:8px">' + (g.coupon || "") + '</div>' +
      '</div>' +

      '<div class="card sky tight">' +
        '<div class="card-head"><h2 class="card-title"><span class="dot" style="background:#5aa9dd"></span>' + (lh.title || "LH 이사") + '</h2>' +
          (contractDday ? '<span class="state wait">계약 ' + contractDday.top + '</span>' : "") + '</div>' +
        '<ul class="mini-list">' + rows + '</ul>' +
        '<div class="note" style="margin-top:8px">' + (lh.note || "") + '</div>' +
      '</div>' +

      '<div class="card tight">' +
        '<div class="card-head"><h2 class="card-title"><span class="dot" style="background:#ffb6c9"></span>' + (watch.title || "") + '</h2>' +
          '<span class="state wait">' + (watch.state || "") + '</span></div>' +
        '<div class="c-note">' + (watch.note || "") + '</div>' +
      '</div>' +
    '</section>';
  }

  /* ---------- 지농·브리핑 ---------- */
  function renderJinong() {
    var j = D.jinong || {};
    var cards = (j.items || []).map(function (s) {
      return '<div class="study">' +
        '<span class="s-kind">' + s.kind + '</span>' +
        '<div class="s-title">' + s.title + '</div>' +
        '<div class="s-sum">' + s.summary + '</div>' +
        (s.url ? '<a class="s-link" href="' + s.url + '" target="_blank" rel="noopener">원문 보기 →</a>' : "") +
      '</div>';
    }).join("");

    return '<section class="panel" id="panel-jinong">' +
      '<div class="card tight">' +
        '<div class="card-head"><h2 class="card-title"><span class="dot"></span>오늘의 지농 공부</h2>' +
          '<span class="card-more">' + (j.dateLabel || "") + '</span></div>' +
        cards +
      '</div>' +
      '<div class="card sky tight">' +
        '<div class="card-head"><h2 class="card-title"><span class="dot" style="background:#5aa9dd"></span>4,023문제 퀴즈</h2></div>' +
        '<p class="card-sub" style="margin-bottom:8px">PIN 1013으로 잠긴 퀴즈 앱이에요. 오늘 세트 풀고 오답만 다시 보기!</p>' +
        '<div class="links"><a href="' + (j.quizUrl || "") + '" target="_blank" rel="noopener"><span class="ic">📚</span>퀴즈 웹앱 열기</a></div>' +
      '</div>' +
      '<div class="note">' + (j.note || "") + '</div>' +
    '</section>';
  }

  /* ---------- 이유식 ---------- */
  function renderIyusik() {
    var iy = D.iyusik || {};
    var menu = (iy.menuItems || []).map(function (m) { return '<li>' + m + '</li>'; }).join("");
    var cubes = (iy.cubes || []).map(function (c) {
      return '<div class="ins"><div class="h"><b>' + c.name + '</b><span class="state ok">' + c.days + '</span></div>' +
        '<div class="n">' + c.tip + '</div></div>';
    }).join("");
    var links = (iy.links || []).map(function (l) {
      return '<a href="' + l.url + '" target="_blank" rel="noopener"><span class="ic">🥄</span>' + l.label + '</a>';
    }).join("");

    return '<section class="panel" id="panel-iyusik">' +
      '<div class="card pinkbg tight">' +
        '<div class="card-head"><h2 class="card-title"><span class="dot" style="background:#ffb6c9"></span>' + (iy.menuTitle || "오늘의 이유식") + '</h2>' +
          '<span class="card-more">' + (iy.stage || "초기 이유식") + '</span></div>' +
        '<ul class="menu-list">' + menu + '</ul>' +
        '<div class="links" style="margin-top:10px">' + links + '</div>' +
      '</div>' +
      '<div class="card tight">' +
        '<div class="card-head"><h2 class="card-title"><span class="dot"></span>냉동 이유식 큐브 정리</h2><span class="card-more">가정용 14일 기준</span></div>' +
        cubes +
      '</div>' +
      '<div class="note">' + (iy.note || "") + '</div>' +
    '</section>';
  }

  /* ---------- 구직 ---------- */
  function renderJobs() {
    var jb = D.jobs || {};
    var liveHtml = (jb.live || []).map(function (it) {
      return '<div class="cd">' +
        '<div class="dday ' + (it.cls || "soon") + '"><b>' + (it.dday || "모집") + '</b>' + (it.sub || "") + '</div>' +
        '<div class="c-body">' +
          '<div class="c-name"><a href="' + it.url + '" target="_blank" rel="noopener">' + it.title + ' →</a></div>' +
          '<div class="c-kind">' + (it.org || "") + '</div>' +
          '<div class="c-note">' + (it.note || "") + '</div>' +
        '</div></div>';
    }).join("");
    var upcomingHtml = (jb.upcoming || []).map(function (u) {
      return '<div class="ins"><div class="h"><b>' + u.name + '</b><span class="state wait">' + u.when + '</span></div>' +
        '<div class="n">' + u.note + '</div></div>';
    }).join("");
    var portalsHtml = (jb.portals || []).map(function (p) {
      return '<a href="' + p.url + '" target="_blank" rel="noopener"><span class="ic">' + (p.ic || "🔎") + '</span>' + p.label + '</a>';
    }).join("");

    var cf = jb.certs || {};
    var certsHtml = (cf.owned || []).map(function (c) {
      var noRow = c.no
        ? '<div class="cert-no"><span class="k">' + c.noLabel + '</span><code>' + c.no + '</code>' +
          '<button type="button" class="copy" data-copy="' + c.no + '">복사</button></div>'
        : '<div class="cert-no"><span class="k">' + c.noLabel + '</span><span class="tbd">추후 확인</span></div>';
      return '<div class="cert">' +
        '<div class="ct-top">' +
          '<span class="ct-name"><b>' + c.name + '</b>' + (c.sub ? '<em>' + c.sub + '</em>' : '') + '</span>' +
          '<span class="state ok">' + (c.badge || "보유") + '</span>' +
        '</div>' +
        '<div class="ct-meta">' + (c.meta || "") + '</div>' +
        noRow +
        (c.extra ? '<div class="ct-extra">' + c.extra + '</div>' : '') +
      '</div>';
    }).join("");
    var planHtml = (cf.planning || []).map(function (p) {
      return '<div class="ins"><div class="h"><b>' + p.name + '</b><span class="state wait">' + p.when + '</span></div>' +
        '<div class="n">' + p.note + '</div></div>';
    }).join("");
    var certCard = (cf.owned || []).length
      ? '<div class="card tight">' +
          '<div class="card-head"><h2 class="card-title"><span class="dot" style="background:#b79bea"></span>🎓 보유 자격증</h2>' +
            '<span class="card-more">' + (cf.owned || []).length + '건 보유' + ((cf.planning || []).length ? ' · ' + (cf.planning || []).length + '건 준비' : '') + '</span></div>' +
          '<div class="cert-list">' + certsHtml + '</div>' +
          (planHtml ? '<div class="cert-plan-head">준비 검토 중</div>' + planHtml : '') +
          (cf.note ? '<div class="cert-note">' + cf.note + '</div>' : '') +
        '</div>'
      : "";

    return '<section class="panel" id="panel-jobs">' +
      '<div class="card sky tight">' +
        '<div class="card-head"><h2 class="card-title"><span class="dot" style="background:#5aa9dd"></span>2027년 8월 장유·대청동 이직</h2><span class="card-more">2027.06.01 자동감시</span></div>' +
        '<p class="card-sub" style="margin-bottom:8px">' + (jb.goal || "") + '</p>' +
        '<div class="links">' + portalsHtml + '</div>' +
      '</div>' +
      certCard +
      '<div class="card tight">' +
        '<div class="card-head"><h2 class="card-title"><span class="dot"></span>현재 모집 중 공고 (' + (jb.live || []).length + '건)</h2><span class="card-more">누르면 공고 열림</span></div>' +
        '<div class="cd-list">' + liveHtml + '</div>' +
      '</div>' +
      '<div class="card tight">' +
        '<div class="card-head"><h2 class="card-title"><span class="dot" style="background:#ffb6c9"></span>예정·정기 채용</h2></div>' +
        upcomingHtml +
      '</div>' +
    '</section>';
  }

  /* ---------- 조립 ---------- */
  function renderAll(v) {
    renderHeader();
    renderProfile(v);
    $("#content").innerHTML = renderHome() + renderChekhumdan() + renderIyusik() + renderJuwon() + renderJikgu() + renderJobs() + renderJinong() +
      '<div class="foot">사랑이가 매일 아침 브리핑 때 갱신해요 · 마지막 업데이트 ' + (D.updatedLabel || "") +
      '<br>검색 노출 없음(noindex) · 비밀 주소로만 열려요</div>';
    paintProgress();
    bindChecklist();
    bindCertCopy();
    applyTab(location.hash ? location.hash.replace("#", "") : "home", true);
  }

  function bindChecklist() {
    var list = $("#todayList"); if (!list) return;
    list.addEventListener("click", function (e) {
      var li = e.target.closest("[data-check]");
      if (!li) return;
      var id = li.getAttribute("data-check");
      var c = checks();
      var on = !c[id];
      setCheck(id, on);
      li.classList.toggle("done", on);
      var btn = li.querySelector(".check");
      if (btn) btn.classList.toggle("on", on);
      paintProgress();
      if (navigator.vibrate) { try { navigator.vibrate(on ? 8 : 4); } catch (err) {} }
    });
  }

  function bindCertCopy() {
    var box = $("#content"); if (!box) return;
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".copy"); if (!b) return;
      var v = b.getAttribute("data-copy") || "";
      var done = function () {
        b.textContent = "복사됨 ✓"; b.classList.add("done");
        setTimeout(function () { b.textContent = "복사"; b.classList.remove("done"); }, 1400);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(v).then(done, function () { legacyCopy(v); done(); });
      } else { legacyCopy(v); done(); }
    });
  }
  function legacyCopy(v) {
    try {
      var ta = document.createElement("textarea");
      ta.value = v;
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    } catch (err) {}
  }

  /* ---------- 탭 ---------- */
  function applyTab(name, silent) {
    var tabs = document.querySelectorAll(".tab");
    var panels = document.querySelectorAll(".panel");
    var found = false;
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i].getAttribute("data-tab") === name;
      tabs[i].classList.toggle("active", on);
      tabs[i].setAttribute("aria-selected", on ? "true" : "false");
      if (on) found = true;
    }
    if (!found) name = "home";
    for (var j = 0; j < panels.length; j++) {
      panels[j].classList.toggle("active", panels[j].id === "panel-" + name);
    }
    try { history.replaceState(null, "", "#" + name); } catch (e) {}
    if (!silent) {
      var app = $("#app");
      var y = app.getBoundingClientRect().top + window.pageYOffset - 6;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }
  $("#tabs").addEventListener("click", function (e) {
    var b = e.target.closest(".tab");
    if (b) applyTab(b.getAttribute("data-tab"));
  });
  window.addEventListener("hashchange", function () {
    applyTab(location.hash.replace("#", ""), true);
  });

  /* ---------- BGM ---------- */
  var actx = null, bgmTimer = null, step = 0, bgmOn = false;
  var MELODY = [523.25, 587.33, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33];
  function note(freq, when, dur, vol) {
    var o = actx.createOscillator(), g = actx.createGain();
    o.type = "triangle";
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, when);
    g.gain.linearRampToValueAtTime(vol, when + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    o.connect(g); g.connect(actx.destination);
    o.start(when); o.stop(when + dur + 0.05);
  }
  function tick() {
    if (!actx) return;
    var t = actx.currentTime + 0.03;
    note(MELODY[step % MELODY.length], t, 1.0, 0.045);
    if (step % 4 === 0) note(MELODY[step % MELODY.length] / 2, t, 1.6, 0.028);
    step++;
  }
  function startBgm() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      actx = new AC();
      if (actx.state === "suspended") actx.resume();
      step = 0; tick();
      bgmTimer = setInterval(tick, 430);
      bgmOn = true;
      $("#bgmBar").classList.add("playing");
      $("#bgmBtn").textContent = "STOP";
      $("#bgmSong").textContent = "사랑이의 오르골 · playing ♪";
    } catch (e) { bgmOn = false; }
  }
  function stopBgm() {
    if (bgmTimer) clearInterval(bgmTimer);
    bgmTimer = null;
    if (actx) { try { actx.close(); } catch (e) {} }
    actx = null;
    bgmOn = false;
    $("#bgmBar").classList.remove("playing");
    $("#bgmBtn").textContent = "PLAY";
    $("#bgmSong").textContent = "사랑이의 오르골 · 오늘도 수고했어요";
  }
  $("#bgmBtn").addEventListener("click", function () { bgmOn ? stopBgm() : startBgm(); });

  /* ---------- 시작 ---------- */
  function showApp() {
    $("#app").classList.remove("hidden");
    if (!D) {
      $("#content").innerHTML = '<div class="card"><p>데이터를 불러오지 못했어요. data.js 파일을 확인해 주세요.</p></div>';
      return;
    }
    var v = bumpVisits();
    renderAll(v);
    if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) {
      document.body.classList.add("standalone");
    }
  }

  if (!D) {
    lockEl.classList.add("gone");
    showApp();
  } else if (unlockedAlready) {
    showApp();
  }
})();
