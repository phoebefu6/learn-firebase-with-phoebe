/* learn-firebase-with-phoebe - the export validation bench (b8) and the A/B readout mini widget (a4).
   One engine, the same arithmetic as materials/bench_ref.py (compare-canon.py checks the two by value).
   Rows are CONSTRUCTED (materials/build_teaclub_export.py, seed in the data file). Field names follow the
   Google Analytics BigQuery Export schema as read on 2026-12-12. Page API:
   window.FIREBASE_BENCH.setRung(id) / .setLever(name, value) / .setBreak(name, on) / .reset() / .canon()
   window.FIREBASE_AB.set(rungId) on a4. */
(function (root) {
  "use strict";
  var RUNGS = ["raw", "dedup", "debug", "consent", "tz", "intraday"];
  var BREAKS = ["web_as_install", "reinstall_as_new", "mix_currency"];
  var E_FO = 0, E_FV = 1, E_SS = 2, E_PU = 7;

  function phi(z) {
    var x = Math.abs(z) / Math.sqrt(2.0);
    var t = 1.0 / (1.0 + 0.3275911 * x);
    var y = 1.0 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return z >= 0 ? 0.5 * (1.0 + y) : 0.5 * (1.0 - y);
  }

  function delivered(D) {
    var out = [], i;
    for (i = 0; i < D.rows.length; i++) out.push([i, 0]);
    for (i = 0; i < D.dup.length; i++) out.push([D.dup[i], 0]);
    for (i = 0; i < D.intraday.length; i++) out.push([D.intraday[i], 1]);
    return out;
  }

  function rungRows(D, L, k) {
    var seen = {}, out = [];
    for (var j = 0; j < L.length; j++) {
      var i = L[j][0], tb = L[j][1], r = D.rows[i];
      if (k >= 1) { var sk = tb + ":" + i; if (seen[sk]) continue; seen[sk] = 1; }
      if (k >= 2 && D.users[r[0]][6] === 1) continue;
      if (k >= 5 && tb === 1) continue;
      out.push(L[j]);
    }
    return out;
  }

  function gbpPence(r, mix) {
    var cur = r[4], val = r[5];
    if (cur < 0) return 0.0;
    if (cur === 0) return val;
    if (mix) return val * 100.0;
    return val * 100.0 / 190.0;
  }

  function metrics(D, rows, k, br) {
    var users = D.users, days = D.meta.days, tz = D.meta.tz_offset_s, ident = k >= 3, nS = D.sources.length;
    function day(t) { return k >= 4 ? Math.floor(t / 86400) : Math.floor((t - tz) / 86400); }
    var revId = 0.0, revIdPlat = [0.0, 0.0, 0.0], revIdSrc = [], first = {}, wfirst = {}, platOf = {}, srcOf = {}, sess = {},
      buyers = {}, active = {}, nRows = 0, nFo = 0, nPu = 0, rev = 0.0, perPlat = [[0, 0.0], [0, 0.0], [0, 0.0]], perSrc = [],
      actPlat = [{}, {}, {}], actSrc = [], s0;
    for (s0 = 0; s0 < nS; s0++) { revIdSrc.push(0.0); perSrc.push([0, 0.0]); actSrc.push({}); }
    for (var j = 0; j < rows.length; j++) {
      var r = D.rows[rows[j][0]], u = r[0], e = r[2], kk = users[u][0], p = users[u][1], s = users[u][4], g;
      nRows += 1;
      if (e === E_FO) nFo += 1;
      if (e === E_PU) {
        nPu += 1; g = gbpPence(r, br.mix_currency);
        rev += g; perPlat[p][0] += 1; perPlat[p][1] += g; perSrc[s][0] += 1; perSrc[s][1] += g;
      }
      if (kk === "") continue;
      if (e === E_PU) { g = gbpPence(r, br.mix_currency); revId += g; revIdPlat[p] += g; revIdSrc[s] += g; }
      active[kk] = 1; actPlat[p][kk] = 1; actSrc[s][kk] = 1;
      var d = day(r[1]);
      var cohort = (e === E_FO && (r[3] === 0 || br.reinstall_as_new)) || (e === E_FV && br.web_as_install);
      if (cohort) {
        if (!(kk in first) || d < first[kk]) first[kk] = d;
        platOf[kk] = p; srcOf[kk] = s;
      }
      if (e === E_FV && (!(kk in wfirst) || d < wfirst[kk])) wfirst[kk] = d;
      if (e === E_SS) { if (!sess[kk]) sess[kk] = {}; sess[kk][d] = 1; }
      if (e === E_PU) buyers[kk] = 1;
    }
    function ret(n, keys, fd) {
      var el = 0, rt = 0;
      keys.forEach(function (kk) {
        var f = fd[kk];
        if (f + n <= days - 1) { el += 1; if (sess[kk] && sess[kk][f + n]) rt += 1; }
      });
      return el ? 100.0 * rt / el : null;
    }
    function size(o) { return Object.keys(o).length; }
    function block(keys, purchases, revenue, revid, act, fd) {
      var n = keys.length, conv = 0, na = size(act);
      keys.forEach(function (kk) { if (buyers[kk]) conv += 1; });
      var num = ident ? revid : revenue;
      return {
        new_users: n, active_users: na, purchases: purchases, revenue: revenue,
        arpu: na ? num / 100.0 / na : null, conversion: n ? 100.0 * conv / n : null,
        ret1: ret(1, keys, fd), ret7: ret(7, keys, fd)
      };
    }
    var keys = Object.keys(first).sort();
    var head = block(keys, nPu, rev, revId, active, first);
    head.rows = nRows; head.first_opens = nFo;
    var plat = [];
    for (var p2 = 0; p2 < 3; p2++) {
      var ks = keys.filter(function (kk) { return platOf[kk] === p2; }), fd = first;
      if (p2 === 2 && !br.web_as_install) { ks = Object.keys(wfirst).sort(); fd = wfirst; }
      plat.push(block(ks, perPlat[p2][0], perPlat[p2][1], revIdPlat[p2], actPlat[p2], fd));
    }
    var src = [];
    for (var s2 = 0; s2 < nS; s2++) {
      var ks2 = keys.filter(function (kk) { return srcOf[kk] === s2; });
      src.push(block(ks2, perSrc[s2][0], perSrc[s2][1], revIdSrc[s2], actSrc[s2], first));
    }
    return { head: head, plat: plat, src: src };
  }

  function ab(D, rows, k) {
    var users = D.users, tz = D.meta.tz_offset_s, end = D.meta.exp_end_day, grp = {}, conv = {};
    function day(t) { return k >= 4 ? Math.floor(t / 86400) : Math.floor((t - tz) / 86400); }
    for (var j = 0; j < rows.length; j++) {
      var r = D.rows[rows[j][0]], u = users[r[0]];
      if (u[5] < 0) continue;
      var kk = u[0];
      if (kk === "") continue;
      grp[kk] = u[5];
      if (r[2] === E_PU && day(r[1]) < end) conv[kk] = 1;
    }
    var n = [0, 0], c = [0, 0];
    Object.keys(grp).forEach(function (kk) { n[grp[kk]] += 1; if (conv[kk]) c[grp[kk]] += 1; });
    var r0 = c[0] / n[0], r1 = c[1] / n[1], pp = (c[0] + c[1]) / (n[0] + n[1]);
    var se = Math.sqrt(pp * (1 - pp) * (1.0 / n[0] + 1.0 / n[1])), z = (r1 - r0) / se;
    var se2 = Math.sqrt(r0 * (1 - r0) / n[0] + r1 * (1 - r1) / n[1]), diff = 100.0 * (r1 - r0);
    return { n0: n[0], n1: n[1], c0: c[0], c1: c[1], rate0: 100.0 * r0, rate1: 100.0 * r1, diff: diff, z: z,
      p: 1.0 - phi(z), lo: diff - 100.0 * 1.959964 * se2, hi: diff + 100.0 * 1.959964 * se2 };
  }

  function checks(D, L) {
    var users = D.users, rows = D.rows, tz = D.meta.tz_offset_s, pl = D.meta.planted, seen = {}, signup = {}, daily = {},
      dup = 0, dbg = 0, den = 0, denUid = 0, utc = 0, nov = 0, novEst = 0, nov120 = 0, intra = 0, j;
    D.signup_t.forEach(function (a) { signup[a[0]] = a[1]; });
    for (j = 0; j < L.length; j++) if (L[j][1] === 0) daily[L[j][0]] = 1;
    for (j = 0; j < L.length; j++) {
      var i = L[j][0], tb = L[j][1], r = rows[i], u = users[r[0]], sk = tb + ":" + i;
      if (seen[sk]) dup += 1;
      seen[sk] = 1;
      if (u[6] === 1) dbg += 1;
      if (u[0] === "") { den += 1; if ((r[0] in signup) && r[1] >= signup[r[0]]) denUid += 1; }
      if (Math.floor((r[1] - tz) / 86400) !== Math.floor(r[1] / 86400)) utc += 1;
      if (r[2] === E_PU && r[4] < 0) { nov += 1; novEst += D.items[r[6]][3] * r[7]; if (u[1] === 1 && u[3] === "1.2.0") nov120 += 1; }
      if (tb === 1 && daily[i]) intra += 1;
    }
    var reinst = 0;
    rows.forEach(function (r) { if (r[2] === E_FO && r[3] > 0 && users[r[0]][6] === 0) reinst += 1; });
    return [
      { id: "dup", found: dup, planted: pl.duplicate_rows },
      { id: "debug", found: dbg, planted: pl.debug_rows },
      { id: "consent", found: den, planted: pl.consent_denied_rows, with_user_id: denUid },
      { id: "tz", found: utc, planted: pl.utc_date_differs_rows },
      { id: "novalue", found: nov, planted: pl.purchase_no_value_rows, ios_120: nov120, est_pence: novEst },
      { id: "intraday", found: intra, planted: pl.intraday_rows },
      { id: "reinstall", found: reinst, planted: pl.af_reinstall_rows }
    ];
  }

  function gap(D, L) {
    var users = D.users, rows = D.rows, rawFo = [0, 0], seen = {},
      parts = { af: D.meta.planted.af_installs, matched: 0, reinstall: 0, debug: 0, dup: 0, intraday: 0 };
    for (var j = 0; j < L.length; j++) {
      var i = L[j][0], tb = L[j][1], r = rows[i];
      if (r[2] !== E_FO) continue;
      var u = users[r[0]], sk = tb + ":" + i, firstCopy = !seen[sk];
      rawFo[u[1]] += 1; seen[sk] = 1;
      if (tb === 1) parts.intraday += 1;
      else if (!firstCopy) parts.dup += 1;
      else if (u[6] === 1) parts.debug += 1;
      else if (r[3] > 0) parts.reinstall += 1;
      else parts.matched += 1;
    }
    var ident = {};
    rows.forEach(function (r) { var u = users[r[0]]; if (r[2] === E_FO && r[3] === 0 && u[6] === 0 && u[0] !== "") ident[u[0]] = 1; });
    parts.raw_rows = rawFo[0] + rawFo[1]; parts.raw_android = rawFo[0]; parts.raw_ios = rawFo[1];
    parts.identified_new = Object.keys(ident).length; parts.consent_missing = parts.matched - parts.identified_new;
    return parts;
  }

  function changed(a, b) {
    var n = 0;
    (function walk(x, y) {
      if (x && typeof x === "object") { Object.keys(x).forEach(function (kk) { walk(x[kk], y[kk]); }); return; }
      if (x !== y && !(x !== null && y !== null && Math.abs(x - y) < 1e-9)) n += 1;
    })(a, b);
    return n;
  }

  function compute(D, rung, br, L) {
    L = L || delivered(D);
    var rows = rungRows(D, L, rung), m = metrics(D, rows, rung, br || {});
    m.ab = ab(D, rows, rung);
    m.rung = RUNGS[rung];
    return m;
  }

  function canon(D) {
    var L = delivered(D), out = { checks: checks(D, L), gap: gap(D, L), ladder: [] };
    RUNGS.forEach(function (name, k) {
      var rows = rungRows(D, L, k), m = metrics(D, rows, k, {});
      out.ladder.push({ rung: name, head: m.head, plat: m.plat, src: m.src, ab: ab(D, rows, k) });
    });
    var val = out.ladder[out.ladder.length - 1], rows5 = rungRows(D, L, 5);
    out.breaks = {};
    BREAKS.forEach(function (b) {
      var o = {}; o[b] = true;
      var m = metrics(D, rows5, 5, o);
      out.breaks[b] = { head: m.head, plat: m.plat, src: m.src,
        changed: changed({ head: val.head, plat: val.plat, src: val.src }, { head: m.head, plat: m.plat, src: m.src }) };
    });
    var rows0 = rungRows(D, L, 0), all = {};
    BREAKS.forEach(function (b) { all[b] = true; });
    var ma = metrics(D, rows0, 0, all);
    out.anti = { head: ma.head, plat: ma.plat, src: ma.src, ab: ab(D, rows0, 0) };
    return out;
  }

  var ENGINE = { RUNGS: RUNGS, BREAKS: BREAKS, delivered: delivered, compute: compute, checks: checks, gap: gap, canon: canon, phi: phi };
  if (typeof module !== "undefined" && module.exports) { module.exports = ENGINE; return; }
  root.FIREBASE_ENGINE = ENGINE;

  /* ------------------------------------------------------------------ widgets ------------------------------------------------------------------ */
  var D = root.FIREBASE_BENCH_DATA;
  if (!D || typeof document === "undefined") return;
  var L = delivered(D);
  var RUNG_LABEL = { raw: "Rows as delivered", dedup: "Deduplicated", debug: "Debug traffic removed", consent: "Consent-aware",
    tz: "Time zone aligned", intraday: "Intraday de-overlapped" };
  var RUNG_DOC = {
    raw: "events_202609* read with a wildcard: daily tables plus events_intraday_20260930",
    dedup: "exact copies inside one table dropped (same bundle, timestamp, name and params)",
    debug: "rows carrying debug_mode = 1 dropped (QA devices)",
    consent: "user-level numbers use only rows that carry a user_pseudo_id",
    tz: "days from event_date (property time zone), not the UTC date of event_timestamp",
    intraday: "events_intraday_20260930 dropped: events_20260930 already holds the day"
  };
  var BREAK_LABEL = { web_as_install: "Count web first_visit as installs", reinstall_as_new: "Count reinstalls as new users",
    mix_currency: "Add JPY values as if they were GBP" };
  var PLAT = ["Android", "iOS", "Web"];
  var SRC_DOC = { "google-play": "Android, no campaign tag", "(direct)": "iOS and untagged", "kettle_email": "tagged email links",
    "teabox_qr": "tagged QR on the tin insert", "brew_buddy_web": "web companion share links" };

  function gbp(p) { return p === null || p === undefined ? "n/a" : "£" + (p / 100).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function gbpu(v) { return v === null || v === undefined ? "n/a" : "£" + v.toFixed(2); }
  function pct(v) { return v === null || v === undefined ? "n/a" : v.toFixed(1) + "%"; }
  function pts(v) { return (v >= 0 ? "+" : "") + v.toFixed(1) + " pts"; }
  function num(v) { return v === null || v === undefined ? "n/a" : v.toLocaleString("en-GB"); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  var RAIL = "Rows are constructed for Kettle &amp; Co. Field names and documented behaviours follow Firebase and Google Analytics documentation as read on the date shown; a real property also applies thresholds and modelling that are not public.";
  var READ = "Documentation read 2026-12-12. Rows generated with seed " + D.meta.seed + ".";

  function abLine(a) {
    return "baseline " + num(a.c0) + " of " + num(a.n0) + " (" + pct(a.rate0) + "), variant " + num(a.c1) + " of " + num(a.n1) + " (" + pct(a.rate1) + "): " +
      pts(a.diff) + ", one-tailed p " + a.p.toFixed(3) + ", 95% interval " + pts(a.lo).replace(" pts", "") + " to " + pts(a.hi);
  }
  function abVerdict(a) { return a.p < 0.05 ? "variant reads as a winner (p below 0.05)" : "no winner: the difference is inside the noise"; }

  /* ---------- the full bench (b8) ---------- */
  var benchEl = document.getElementById("fb-bench");
  var BASE = { rung: 5, anti: false, web_as_install: false, reinstall_as_new: false, mix_currency: false };
  var state = JSON.parse(JSON.stringify(BASE));
  function br() { var o = {}; BREAKS.forEach(function (b) { if (state[b]) o[b] = true; }); return o; }
  function current() {
    if (state.anti) { var all = {}; BREAKS.forEach(function (b) { all[b] = true; }); return compute(D, 0, all, L); }
    return compute(D, state.rung, br(), L);
  }
  var API = {
    setRung: function (id) { var i = typeof id === "number" ? id : RUNGS.indexOf(id); if (i < 0) return null; state.rung = i; state.anti = false; return render(); },
    setLever: function (name, value) {
      if (name === "anti") { state.anti = !!value; return render(); }
      if (BREAKS.indexOf(name) >= 0) { state[name] = !!value; return render(); }
      if (name === "rung") return API.setRung(value);
      return null;
    },
    setBreak: function (name, on) { if (BREAKS.indexOf(name) < 0) return null; state[name] = !!on; return render(); },
    setAnti: function (on) { state.anti = !!on; return render(); },
    reset: function () { state = JSON.parse(JSON.stringify(BASE)); return render(); },
    state: function () { return JSON.parse(JSON.stringify(state)); },
    compute: function (rung, b) { return compute(D, typeof rung === "number" ? rung : RUNGS.indexOf(rung), b || {}, L); },
    canon: function () { return canon(D); }
  };
  root.FIREBASE_BENCH = API;

  function tile(label, value, sub) { return '<div class="fb-big"><b>' + value + "</b><span>" + label + (sub ? '<br><i class="fb-dim">' + sub + "</i>" : "") + "</span></div>"; }

  function sampleRow() {
    var i = -1;
    for (var j = 0; j < D.rows.length; j++) { if (D.rows[j][2] === E_PU && D.rows[j][4] === 0 && D.users[D.rows[j][0]][5] >= 0) { i = j; break; } }
    var r = D.rows[i], u = D.users[r[0]], it = D.items[r[6]];
    var t = Date.parse(D.meta.t0_utc) / 1000 + r[1];
    var local = new Date((t + D.meta.tz_offset_s) * 1000).toISOString().slice(0, 10).replace(/-/g, "");
    var nested = {
      event_date: local, event_timestamp: t * 1000000, event_name: "purchase",
      event_params: [{ key: "transaction_id", value: { string_value: "T" + ("00000" + r[3]).slice(-6) } },
        { key: "currency", value: { string_value: "GBP" } }, { key: "value", value: { double_value: r[5] / 100 } }],
      user_pseudo_id: u[0], user_properties: [{ key: "firebase_exp_3", value: { string_value: String(u[5]) } }],
      privacy_info: { analytics_storage: "Yes" }, platform: D.platforms[u[1]],
      items: [{ item_id: it[0], item_name: it[1], item_category: it[2], price: it[3] / 100, quantity: r[7] }]
    };
    var flat = [["event_date", local], ["event_name", "purchase"], ["user_pseudo_id", u[0]], ["transaction_id", nested.event_params[0].value.string_value],
      ["currency", "GBP"], ["value", (r[5] / 100).toFixed(2)], ["firebase_exp_3", String(u[5])], ["platform", D.platforms[u[1]]], ["item_id", it[0]], ["quantity", r[7]]];
    return { nested: nested, flat: flat };
  }

  function render() {
    var res = current();
    if (!benchEl) return res;
    var raw = compute(D, 0, {}, L), clean = compute(D, 5, {}, L), C = checks(D, L), G = gap(D, L), h = res.head, html = "";
    html += '<div class="fb-scope">' + RAIL + ' <span class="fb-dim">' + READ + "</span></div>";

    /* stage 1 */
    html += '<h3 class="fb-h">Stage 1 - Flatten and validate: rows found against rows planted</h3>';
    var S = sampleRow();
    html += '<details class="fb-pol"><summary>One exported row, nested, then flattened</summary><pre>' + esc(JSON.stringify(S.nested, null, 1)) + "</pre>";
    html += '<div class="fb-tablewrap"><table class="clean fb-cases"><thead><tr><th>Flat column</th><th>Value</th></tr></thead><tbody>';
    S.flat.forEach(function (f) { html += "<tr><td><code>" + esc(f[0]) + "</code></td><td>" + esc(f[1]) + "</td></tr>"; });
    html += "</tbody></table></div></details>";
    var CL = {
      dup: ["Exact duplicate rows inside one table", "same bundle, timestamp, name and params; the iOS 1.3.0 build re-sent bundles"],
      debug: ["Rows with debug_mode = 1 (developer traffic)", "the DebugView page warns these land in the daily export by default"],
      consent: ["Rows with no user_pseudo_id (analytics_storage denied)", "carrying a user_id anyway: " ],
      tz: ["Rows whose UTC date differs from event_date", "event_timestamp is UTC; event_date is the property time zone (UTC+1)"],
      novalue: ["purchase rows with no currency and no value", "all from iOS app version 1.2.0; item prices put the missing revenue near "],
      intraday: ["events_intraday_20260930 rows that events_20260930 already holds", "the docs say to query the daily table, not intraday"],
      reinstall: ["first_open rows with previous_first_open_count above 0 (reinstalls)", "AppsFlyer's Reinstalls report holds the same people"]
    };
    html += '<div class="fb-tablewrap"><table class="clean fb-cases" id="fb-checks"><thead><tr><th>Check on the delivered rows</th><th>Found</th><th>Planted</th><th>Verdict</th></tr></thead><tbody>';
    C.forEach(function (c) {
      var note = CL[c.id][1];
      if (c.id === "consent") note += num(c.with_user_id) + " rows (user_id is sent even when storage is denied)";
      if (c.id === "novalue") note += gbp(c.est_pence) + " (" + num(c.ios_120) + " of " + num(c.found) + " rows are iOS 1.2.0)";
      html += '<tr data-check="' + c.id + '"><td>' + esc(CL[c.id][0]) + '<span class="fb-doc">' + esc(note) + "</span></td><td><b>" + num(c.found) + "</b></td><td>" + num(c.planted) + "</td><td>" + (c.found === c.planted ? "all found" : "MISMATCH") + "</td></tr>";
    });
    html += "</tbody></table></div>";
    html += '<p class="fb-note">' + num(L.length) + " rows were delivered (" + num(D.rows.length) + " originals, " + num(D.dup.length) + " duplicate copies, " + num(D.intraday.length) + " intraday copies). The generator recorded how many of each defect it planted, so a check that finds fewer has a bug.</p>";

    html += '<h3 class="fb-h">first_open against AppsFlyer installs, September, Android and iOS</h3>';
    html += '<div class="fb-tablewrap"><table class="clean fb-cases" id="fb-gap"><tbody>';
    html += "<tr><td>AppsFlyer installs, deduplicated (the AppsFlyer course's canon)</td><td><b>" + num(G.af) + "</b></td></tr>";
    html += '<tr><td>plus reinstalls<span class="fb-doc">first_open fires "after installing or re-installing"; AppsFlyer does not count a reinstall inside its re-attribution window</span></td><td>+' + num(G.reinstall) + "</td></tr>";
    html += '<tr><td>plus QA debug devices<span class="fb-doc">reinstall loops on test phones, each a new app instance</span></td><td>+' + num(G.debug) + "</td></tr>";
    html += '<tr><td>plus duplicate first_open rows<span class="fb-doc">bundles re-sent by the iOS 1.3.0 build</span></td><td>+' + num(G.dup) + "</td></tr>";
    html += '<tr><td>plus intraday copies of 30 September<span class="fb-doc">the same events, read twice</span></td><td>+' + num(G.intraday) + "</td></tr>";
    html += "<tr><td><b>first_open rows as delivered</b> (Android " + num(G.raw_android) + ", iOS " + num(G.raw_ios) + ")</td><td><b>" + num(G.raw_rows) + "</b></td></tr>";
    html += '<tr><td>Matched installs counted as distinct user_pseudo_id<span class="fb-doc">' + num(G.consent_missing) + " first launches carry no identifier (analytics_storage denied), so a distinct count cannot see them</span></td><td><b>" + num(G.identified_new) + "</b></td></tr>";
    html += "</tbody></table></div>";
    html += '<p class="fb-note">Every row of the gap has a documented cause. The two tools are not wrong; they count different things, at different moments, with different identifiers.</p>';

    /* stage 2 */
    html += '<h3 class="fb-h">Stage 2 - Metrics: the same headline numbers on every rung</h3>';
    html += '<div class="fb-tablewrap"><table class="clean fb-costs" id="fb-ladder"><thead><tr><th>Rung</th><th>Rows</th><th>New users</th><th>Day 1</th><th>Day 7</th><th>Purchase conversion</th><th>Revenue</th><th>ARPU</th></tr></thead><tbody>';
    RUNGS.forEach(function (id, i) {
      var r = compute(D, i, {}, L).head;
      html += '<tr data-rung="' + id + '"' + (!state.anti && state.rung === i ? ' class="fb-on"' : "") + "><td><b>" + (i + 1) + ". " + RUNG_LABEL[id] + '</b><span class="fb-doc">' + RUNG_DOC[id] + "</span></td><td>" + num(r.rows) + "</td><td>" + num(r.new_users) + "</td><td>" + pct(r.ret1) + "</td><td>" + pct(r.ret7) + "</td><td>" + pct(r.conversion) + "</td><td>" + gbp(r.revenue) + "</td><td>" + gbpu(r.arpu) + "</td></tr>";
    });
    html += "</tbody></table></div>";
    html += '<p class="fb-note">Click a rung to select it. Each rung keeps the fixes of the rungs above it. Definitions (ours, where the docs give none): new users are first_open users with previous_first_open_count 0; day N retention is the share of them with a session_start on their first day plus N; purchase conversion is the share with at least one purchase; ARPU is revenue over active users; JPY converts at the constructed 1 GBP = 190 JPY.</p>';

    html += '<div class="fb-row"><button type="button" class="btn fb-anti' + (state.anti ? " is-on" : "") + '" id="fb-anti">Count every row, skip validation</button>';
    BREAKS.forEach(function (b) { html += '<button type="button" class="btn fb-break' + (state[b] ? " is-on" : "") + '" data-break="' + b + '">' + BREAK_LABEL[b] + "</button>"; });
    html += '<button type="button" class="btn" id="fb-reset">Reset</button></div>';

    var notes = [];
    if (state.anti) notes.push("Anti-lever on: every delivered row counts, reinstalls and web visits count as new users, and JPY is added as GBP. Revenue reads " + gbp(h.revenue) + " against a validated " + gbp(clean.head.revenue) + "; the experiment reads " + pts(res.ab.diff) + " (p " + res.ab.p.toFixed(3) + ") against a validated " + pts(clean.ab.diff) + " (p " + clean.ab.p.toFixed(3) + ").");
    BREAKS.forEach(function (b) {
      if (!state[b] || state.anti) return;
      var o = {}; o[b] = true;
      var base = compute(D, state.rung, {}, L), alone = compute(D, state.rung, o, L);
      var n = changed({ head: base.head, plat: base.plat, src: base.src }, { head: alone.head, plat: alone.plat, src: alone.src }), extra = "";
      if (b === "web_as_install") extra = "new users " + num(base.head.new_users) + " become " + num(alone.head.new_users) + ", day 7 " + pct(base.head.ret7) + " becomes " + pct(alone.head.ret7);
      if (b === "reinstall_as_new") extra = "new users " + num(base.head.new_users) + " become " + num(alone.head.new_users) + ", day 1 " + pct(base.head.ret1) + " becomes " + pct(alone.head.ret1);
      if (b === "mix_currency") extra = "revenue " + gbp(base.head.revenue) + " becomes " + gbp(alone.head.revenue) + ", ARPU " + gbpu(base.head.arpu) + " becomes " + gbpu(alone.head.arpu);
      notes.push(BREAK_LABEL[b] + ": " + n + " results change on this rung (" + extra + ").");
    });
    if (notes.length) html += '<div class="fb-stamp" id="fb-notes">' + notes.join("<br>") + "</div>";

    html += '<div class="fb-two" id="fb-head">';
    html += tile("Revenue as delivered", gbp(raw.head.revenue), "rung 1, no checks") + tile("Revenue, selected state", gbp(h.revenue), state.anti ? "anti-lever" : RUNG_LABEL[res.rung]);
    html += tile("New users", num(h.new_users), num(h.first_opens) + " first_open rows") + tile("Retention", pct(h.ret1) + " / " + pct(h.ret7), "day 1 / day 7");
    html += tile("Purchase conversion", pct(h.conversion), num(h.purchases) + " purchase rows") + tile("ARPU", gbpu(h.arpu), num(h.active_users) + " active users");
    html += "</div>";

    var lab = state.anti ? "anti-lever" : "rung " + (state.rung + 1) + ": " + RUNG_LABEL[res.rung].toLowerCase();
    html += '<h3 class="fb-h">By platform, ' + lab + "</h3>";
    html += '<div class="fb-tablewrap"><table class="clean fb-cases" id="fb-plat"><thead><tr><th>Platform</th><th>New users</th><th>Day 7</th><th>Purchase conversion</th><th>Purchases</th><th>Revenue</th><th>ARPU</th></tr></thead><tbody>';
    res.plat.forEach(function (a, i) {
      html += "<tr><td>" + PLAT[i] + (i === 2 && !(state.web_as_install || state.anti) ? '<span class="fb-doc">first_visit users, not installs</span>' : "") + (i === 1 ? '<span class="fb-doc">' + num(C[4].found) + " purchases arrive with no value</span>" : "") + "</td><td>" + num(a.new_users) + "</td><td>" + pct(a.ret7) + "</td><td>" + pct(a.conversion) + "</td><td>" + num(a.purchases) + "</td><td>" + gbp(a.revenue) + "</td><td>" + gbpu(a.arpu) + "</td></tr>";
    });
    html += "</tbody></table></div>";
    html += '<h3 class="fb-h">By first-touch source (traffic_source.source), ' + lab + "</h3>";
    html += '<div class="fb-tablewrap"><table class="clean fb-cases" id="fb-src"><thead><tr><th>Source</th><th>New users</th><th>Day 7</th><th>Purchase conversion</th><th>Revenue</th></tr></thead><tbody>';
    res.src.forEach(function (a, i) {
      html += "<tr><td><code>" + esc(D.sources[i]) + '</code><span class="fb-doc">' + SRC_DOC[D.sources[i]] + "</span></td><td>" + num(a.new_users) + "</td><td>" + pct(a.ret7) + "</td><td>" + pct(a.conversion) + "</td><td>" + gbp(a.revenue) + "</td></tr>";
    });
    html += "</tbody></table></div>";
    html += '<p class="fb-note">traffic_source holds the source that first acquired the user as Google Analytics saw it; the values here are constructed. It is not the AppsFlyer media source, so a source-level comparison between the two tools is not like for like.</p>';

    /* stage 3 */
    html += '<h3 class="fb-h">Stage 3 - A/B readout: Reorder reminder copy (firebase_exp_3), goal: purchase before 28 September</h3>';
    html += '<div class="fb-tablewrap"><table class="clean fb-costs" id="fb-ab"><thead><tr><th>Rung</th><th>Baseline</th><th>Variant</th><th>Difference</th><th>One-tailed p</th><th>95% interval</th></tr></thead><tbody>';
    RUNGS.forEach(function (id, i) {
      var a = compute(D, i, {}, L).ab;
      html += '<tr data-rung="' + id + '"' + (!state.anti && state.rung === i ? ' class="fb-on"' : "") + "><td><b>" + (i + 1) + ". " + RUNG_LABEL[id] + "</b></td><td>" + pct(a.rate0) + '<span class="fb-doc">' + num(a.c0) + " of " + num(a.n0) + "</span></td><td>" + pct(a.rate1) + '<span class="fb-doc">' + num(a.c1) + " of " + num(a.n1) + "</span></td><td><b>" + pts(a.diff) + "</b></td><td>" + a.p.toFixed(3) + "</td><td>" + pts(a.lo).replace(" pts", "") + " to " + pts(a.hi) + "</td></tr>";
    });
    html += "</tbody></table></div>";
    html += '<div class="fb-stamp" id="fb-abv">Selected: ' + abLine(res.ab) + ". " + abVerdict(res.ab) + ".</div>";
    html += '<p class="fb-note">Firebase A/B Testing documents frequentist inference with a 0.05 significance level, one-tailed p-values and a 95% interval; the arithmetic here (a two-proportion z test) is ours, so treat it as a teaching readout, not the console\'s number. The ' + num(raw.ab.n1 - clean.ab.n1) + " QA debug instances were all in the variant, and every one bought something.</p>";
    benchEl.innerHTML = html;

    benchEl.querySelectorAll("tr[data-rung]").forEach(function (tr) { tr.addEventListener("click", function () { API.setRung(tr.getAttribute("data-rung")); }); });
    document.getElementById("fb-anti").addEventListener("click", function () { API.setAnti(!state.anti); });
    document.getElementById("fb-reset").addEventListener("click", function () { API.reset(); });
    benchEl.querySelectorAll("button[data-break]").forEach(function (b) { b.addEventListener("click", function () { var kk = b.getAttribute("data-break"); API.setBreak(kk, !state[kk]); }); });
    return res;
  }
  if (benchEl) render();

  /* ---------- the mini A/B readout (a4) ---------- */
  var miniEl = document.getElementById("fb-ab-mini");
  if (miniEl) {
    var mini = { rung: 0 };
    var MINI = {
      set: function (id) { var i = typeof id === "number" ? id : RUNGS.indexOf(id); if (i < 0) return null; mini.rung = i; return drawMini(); },
      state: function () { return { rung: RUNGS[mini.rung] }; }
    };
    root.FIREBASE_AB = MINI;
    var drawMini = function () {
      var a = compute(D, mini.rung, {}, L).ab, html = '<div class="fb-scope">' + RAIL + "</div>";
      html += '<div class="fb-row"><button type="button" class="btn fb-break' + (mini.rung === 0 ? " is-on" : "") + '" data-r="raw">Read the rows as delivered</button>' +
        '<button type="button" class="btn fb-break' + (mini.rung === 5 ? " is-on" : "") + '" data-r="intraday">Read the validated rows</button></div>';
      html += '<div class="fb-two">' + tile("Baseline converts", pct(a.rate0), num(a.c0) + " of " + num(a.n0)) + tile("Variant converts", pct(a.rate1), num(a.c1) + " of " + num(a.n1)) +
        tile("Difference", pts(a.diff), "one-tailed p " + a.p.toFixed(3)) + "</div>";
      html += '<div class="fb-stamp">' + abVerdict(a) + ". 95% interval " + pts(a.lo).replace(" pts", "") + " to " + pts(a.hi) + ".</div>";
      miniEl.innerHTML = html;
      miniEl.querySelectorAll("button[data-r]").forEach(function (b) { b.addEventListener("click", function () { MINI.set(b.getAttribute("data-r")); }); });
      return a;
    };
    drawMini();
  }
})(typeof window !== "undefined" ? window : this);
