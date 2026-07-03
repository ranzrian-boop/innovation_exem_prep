/* ============================================================
   חדשנות טכנולוגית — עיצוב
   פלטת נייבי / טורקיז / ענבר · RTL · Frank Ruhl Libre + Heebo
   ============================================================ */

:root {
  /* palette */
  --bg: #eef2f6;
  --bg-2: #e4eaf0;
  --surface: #ffffff;
  --surface-2: #f6f9fb;
  --ink: #0e2438;
  --ink-2: #35506a;
  --muted: #6b7f92;
  --line: #d9e2ea;
  --line-strong: #c2d0dc;

  --teal: #0e8a8a;
  --teal-dark: #0a6d6d;
  --teal-soft: #d5ebeb;
  --navy: #123a5e;
  --navy-deep: #0e2c48;
  --amber: #e8833a;
  --amber-soft: #fbe6d3;

  --ok: #2e9e6b;
  --ok-soft: #d7efe3;
  --err: #d0463f;
  --err-soft: #f7dcda;

  --shadow-sm: 0 1px 2px rgba(14, 36, 56, 0.06), 0 1px 3px rgba(14, 36, 56, 0.05);
  --shadow-md: 0 4px 14px rgba(14, 36, 56, 0.10);
  --shadow-lg: 0 18px 50px rgba(14, 36, 56, 0.18);

  --radius: 14px;
  --radius-sm: 9px;

  --serif: 'Frank Ruhl Libre', Georgia, serif;
  --sans: 'Heebo', 'Assistant', system-ui, sans-serif;
}

* { box-sizing: border-box; }

html, body { margin: 0; padding: 0; }

body {
  font-family: var(--sans);
  color: var(--ink);
  background:
    radial-gradient(1200px 600px at 100% -10%, #dfeef0 0%, transparent 55%),
    radial-gradient(900px 500px at -10% 0%, #e7ecf6 0%, transparent 50%),
    var(--bg);
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  line-height: 1.6;
}

h1, h2, h3, h4 { font-family: var(--serif); line-height: 1.25; color: var(--navy-deep); margin: 0; }

button { font-family: inherit; cursor: pointer; }
a { color: var(--teal-dark); }

/* ---------- layout shell ---------- */
.app { max-width: 1120px; margin: 0 auto; padding: 0 20px 80px; }

.topbar {
  display: flex; align-items: center; gap: 18px;
  padding: 22px 4px 18px;
  border-bottom: 1px solid var(--line);
  margin-bottom: 26px;
  flex-wrap: wrap;
}
.brand { display: flex; align-items: center; gap: 13px; }
.brand-mark {
  width: 42px; height: 42px; border-radius: 11px; flex: none;
  background: linear-gradient(150deg, var(--teal) 0%, var(--navy) 100%);
  display: grid; place-items: center; color: #fff; box-shadow: var(--shadow-sm);
  position: relative; overflow: hidden;
}
.brand-mark svg { width: 24px; height: 24px; }
.brand-title { font-family: var(--serif); font-weight: 900; font-size: 20px; color: var(--navy-deep); letter-spacing: -0.2px; }
.brand-sub { font-size: 12.5px; color: var(--muted); font-weight: 500; }

.nav { display: flex; gap: 6px; margin-inline-start: auto; flex-wrap: wrap; }
.nav button {
  border: 1px solid transparent; background: transparent; color: var(--ink-2);
  padding: 9px 15px; border-radius: 10px; font-size: 15px; font-weight: 600;
  transition: background .15s, color .15s, border-color .15s;
}
.nav button:hover { background: var(--surface-2); color: var(--ink); }
.nav button.active { background: var(--navy-deep); color: #fff; box-shadow: var(--shadow-sm); }

/* ---------- generic ---------- */
.card {
  background: var(--surface); border: 1px solid var(--line);
  border-radius: var(--radius); box-shadow: var(--shadow-sm);
}
.eyebrow {
  font-size: 12.5px; font-weight: 700; letter-spacing: 1.5px;
  color: var(--teal-dark); text-transform: uppercase;
}
.section-lead { color: var(--ink-2); font-size: 16px; max-width: 62ch; }

.btn {
  border: 1px solid var(--line-strong); background: var(--surface); color: var(--ink);
  padding: 11px 20px; border-radius: 11px; font-size: 15px; font-weight: 600;
  transition: transform .05s, box-shadow .15s, background .15s;
}
.btn:hover { box-shadow: var(--shadow-sm); }
.btn:active { transform: translateY(1px); }
.btn.primary { background: var(--teal); border-color: var(--teal); color: #fff; }
.btn.primary:hover { background: var(--teal-dark); }
.btn.ghost { background: transparent; }
.btn.amber { background: var(--amber); border-color: var(--amber); color: #fff; }
.btn:disabled { opacity: .45; cursor: not-allowed; }

/* keyboard focus */
:focus-visible { outline: 3px solid var(--teal); outline-offset: 2px; border-radius: 6px; }

/* ---------- home / hero ---------- */
.hero {
  position: relative; overflow: hidden;
  background: linear-gradient(155deg, var(--navy-deep) 0%, #17466e 60%, var(--teal-dark) 130%);
  color: #fff; border-radius: 22px; padding: 44px 40px; box-shadow: var(--shadow-lg);
}
.hero::after {
  content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .5;
  background-image:
    linear-gradient(transparent 95%, rgba(255,255,255,.10) 95%),
    linear-gradient(90deg, transparent 95%, rgba(255,255,255,.10) 95%);
  background-size: 34px 34px;
  -webkit-mask-image: radial-gradient(560px 300px at 88% 12%, #000, transparent 75%);
          mask-image: radial-gradient(560px 300px at 88% 12%, #000, transparent 75%);
}
.hero .curve { position: absolute; inset-inline-end: 26px; top: 26px; width: 180px; height: 90px; opacity: .55; }
.hero h1 { color: #fff; font-size: 40px; font-weight: 900; letter-spacing: -0.5px; margin-bottom: 10px; position: relative; }
.hero p { color: #d6e6ee; font-size: 17px; max-width: 54ch; position: relative; margin: 0; }
.hero .course-tag {
  display: inline-block; font-size: 13px; font-weight: 700; letter-spacing: .5px;
  background: rgba(255,255,255,.14); border: 1px solid rgba(255,255,255,.22);
  padding: 6px 13px; border-radius: 999px; margin-bottom: 18px; position: relative;
}

.tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 18px; margin-top: 26px; }
.tile {
  text-align: start; padding: 24px 22px; border-radius: var(--radius);
  background: var(--surface); border: 1px solid var(--line); box-shadow: var(--shadow-sm);
  transition: transform .12s, box-shadow .15s, border-color .15s; display: flex; flex-direction: column; gap: 8px;
}
.tile:hover { transform: translateY(-3px); box-shadow: var(--shadow-md); border-color: var(--line-strong); }
.tile .tile-ic { width: 40px; height: 40px; border-radius: 10px; display: grid; place-items: center; color: #fff; margin-bottom: 6px; }
.tile h3 { font-size: 19px; }
.tile p { margin: 0; color: var(--ink-2); font-size: 14.5px; }
.tile .tile-meta { margin-top: auto; font-size: 13px; color: var(--muted); font-weight: 600; }

.exam-facts { display: flex; gap: 26px; flex-wrap: wrap; margin-top: 22px; }
.exam-fact { display: flex; flex-direction: column; }
.exam-fact b { font-family: var(--serif); font-size: 26px; color: var(--navy-deep); }
.exam-fact span { font-size: 13px; color: var(--muted); font-weight: 600; }

/* ---------- topic picker ---------- */
.topic-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px; margin-top: 22px; }
.topic-card { padding: 22px; border-radius: var(--radius); cursor: pointer; text-align: start;
  background: var(--surface); border: 1px solid var(--line); box-shadow: var(--shadow-sm);
  transition: transform .12s, box-shadow .15s, border-color .15s; display: flex; flex-direction: column; gap: 10px; }
.topic-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-md); border-color: var(--teal); }
.topic-num { font-family: var(--serif); font-weight: 900; font-size: 15px; color: var(--teal-dark);
  border: 1.5px solid var(--teal-soft); background: var(--teal-soft); width: fit-content; padding: 2px 10px; border-radius: 999px; }
.topic-card h3 { font-size: 21px; }
.topic-card .topic-desc { color: var(--ink-2); font-size: 14px; }
.topic-card .topic-foot { margin-top: auto; font-size: 13px; color: var(--muted); font-weight: 600; display: flex; justify-content: space-between; }

/* ---------- theory library ---------- */
.lib { display: grid; grid-template-columns: 250px 1fr; gap: 26px; align-items: start; }
.lib-side { position: sticky; top: 16px; }
.lib-side .card { padding: 8px; }
.lib-side .grp-title { font-size: 12px; font-weight: 800; letter-spacing: .8px; color: var(--muted);
  padding: 12px 12px 6px; text-transform: uppercase; }
.lib-side button { display: block; width: 100%; text-align: start; border: none; background: transparent;
  padding: 9px 12px; border-radius: 8px; font-size: 14.5px; color: var(--ink-2); font-weight: 500; transition: background .12s; }
.lib-side button:hover { background: var(--surface-2); }
.lib-side button.active { background: var(--navy-deep); color: #fff; font-weight: 600; }

.doc { max-width: 760px; }
.doc .sec { margin-bottom: 26px; scroll-margin-top: 16px; }
.doc h2 { font-size: 27px; margin-bottom: 4px; }
.doc h3 { font-size: 20px; color: var(--teal-dark); margin: 26px 0 10px; padding-bottom: 6px; border-bottom: 1px solid var(--line); }
.doc h4 { font-size: 16.5px; color: var(--navy); margin: 18px 0 6px; }
.doc p { margin: 10px 0; color: var(--ink); }
.doc ul { margin: 8px 0; padding-inline-start: 22px; }
.doc li { margin: 6px 0; }
.doc b, .doc strong { color: var(--navy-deep); }
.note { background: var(--amber-soft); border: 1px solid #f0cba7; border-inline-start: 4px solid var(--amber);
  border-radius: 10px; padding: 12px 15px; margin: 14px 0; font-size: 14.5px; color: #6b3a12; }
.note .note-tag { font-weight: 800; color: var(--amber); margin-inline-end: 4px; }
.formula { background: var(--navy-deep); color: #eaf5f5; font-family: var(--serif); font-size: 19px;
  text-align: center; padding: 14px; border-radius: 10px; margin: 14px 0; letter-spacing: .5px; }

table.tbl { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 14px; }
table.tbl th, table.tbl td { border: 1px solid var(--line); padding: 8px 11px; text-align: start; vertical-align: top; }
table.tbl th { background: var(--surface-2); color: var(--navy-deep); font-weight: 700; }
table.tbl tr:nth-child(even) td { background: #fbfcfe; }

/* ---------- questions ---------- */
.q-head { display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; margin-bottom: 16px; }
.q-progress-wrap { flex: 1; min-width: 180px; }
.q-progress { height: 8px; background: var(--line); border-radius: 999px; overflow: hidden; }
.q-progress > span { display: block; height: 100%; background: linear-gradient(90deg, var(--teal), var(--amber)); transition: width .3s; }
.q-counter { font-size: 14px; font-weight: 700; color: var(--ink-2); white-space: nowrap; }

.diff { font-size: 12px; font-weight: 800; letter-spacing: .5px; padding: 4px 11px; border-radius: 999px; white-space: nowrap; }
.diff.d1 { background: var(--ok-soft); color: #1c6c47; }
.diff.d2 { background: var(--amber-soft); color: #a85a1e; }
.diff.d3 { background: var(--err-soft); color: #a5322c; }

.q-card { padding: 26px; }
.q-topic-label { font-size: 12.5px; font-weight: 700; color: var(--muted); }
.q-stem { font-size: 20px; font-family: var(--serif); font-weight: 700; color: var(--navy-deep); margin: 8px 0 18px; line-height: 1.5; }

.opts { display: flex; flex-direction: column; gap: 10px; }
.opt {
  display: flex; align-items: flex-start; gap: 12px; text-align: start; width: 100%;
  border: 1.5px solid var(--line); background: var(--surface); color: var(--ink);
  padding: 13px 15px; border-radius: 11px; font-size: 15.5px; transition: border-color .12s, background .12s;
}
.opt:hover:not(:disabled) { border-color: var(--teal); background: var(--surface-2); }
.opt .mark { flex: none; width: 26px; height: 26px; border-radius: 7px; display: grid; place-items: center;
  border: 1.5px solid var(--line-strong); font-weight: 800; font-size: 14px; color: var(--ink-2); background: var(--surface-2); }
.opt.correct { border-color: var(--ok); background: var(--ok-soft); }
.opt.correct .mark { background: var(--ok); border-color: var(--ok); color: #fff; }
.opt.wrong { border-color: var(--err); background: var(--err-soft); }
.opt.wrong .mark { background: var(--err); border-color: var(--err); color: #fff; }
.opt.chosen { border-color: var(--navy); }
.opt:disabled { cursor: default; }

.explain { margin-top: 18px; border-radius: 11px; padding: 15px 17px; font-size: 15px;
  border: 1px solid var(--line); border-inline-start: 4px solid var(--teal); background: var(--surface-2); }
.explain.good { border-inline-start-color: var(--ok); }
.explain.bad { border-inline-start-color: var(--err); }
.explain .ex-title { font-weight: 800; margin-bottom: 4px; color: var(--navy-deep); }

.q-actions { display: flex; gap: 10px; justify-content: space-between; margin-top: 22px; flex-wrap: wrap; }
.q-actions .grow { flex: 1; }

/* ---------- results ---------- */
.result { text-align: center; padding: 40px 26px; }
.result .score-ring { width: 150px; height: 150px; margin: 0 auto 18px; }
.result h2 { font-size: 30px; }
.result .score-line { font-size: 18px; color: var(--ink-2); margin-top: 6px; }
.review-list { margin-top: 26px; text-align: start; display: flex; flex-direction: column; gap: 12px; }
.review-item { border: 1px solid var(--line); border-radius: 11px; padding: 15px; background: var(--surface); }
.review-item .ri-head { display: flex; gap: 10px; align-items: flex-start; }
.ri-badge { flex: none; width: 24px; height: 24px; border-radius: 7px; display: grid; place-items: center; color: #fff; font-weight: 800; font-size: 13px; }
.ri-badge.ok { background: var(--ok); }
.ri-badge.no { background: var(--err); }

/* ---------- exam intro / timer ---------- */
.exam-intro { padding: 34px; max-width: 640px; margin: 0 auto; }
.exam-intro h2 { font-size: 28px; margin-bottom: 8px; }
.choice-row { display: flex; gap: 12px; margin: 16px 0 6px; flex-wrap: wrap; }
.choice {
  flex: 1; min-width: 180px; border: 1.5px solid var(--line); border-radius: 12px; padding: 16px; background: var(--surface);
  text-align: start; transition: border-color .12s, box-shadow .12s;
}
.choice.sel { border-color: var(--teal); box-shadow: 0 0 0 3px var(--teal-soft); }
.choice b { display: block; font-size: 16px; margin-bottom: 3px; color: var(--navy-deep); font-family: var(--serif); }
.choice span { font-size: 13.5px; color: var(--muted); }

.timer { font-family: var(--serif); font-weight: 700; font-size: 19px; padding: 7px 15px; border-radius: 10px;
  background: var(--navy-deep); color: #fff; letter-spacing: 1px; }
.timer.warn { background: var(--amber); }
.timer.danger { background: var(--err); animation: pulse 1s infinite; }
@keyframes pulse { 50% { opacity: .6; } }

.exam-grid { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 4px; }
.exam-dot { width: 30px; height: 30px; border-radius: 8px; border: 1.5px solid var(--line-strong); background: var(--surface);
  font-size: 13px; font-weight: 700; color: var(--ink-2); }
.exam-dot.done { background: var(--navy-deep); color: #fff; border-color: var(--navy-deep); }
.exam-dot.current { border-color: var(--teal); box-shadow: 0 0 0 2px var(--teal-soft); }

.hint { font-size: 13.5px; color: var(--muted); }

/* ---------- responsive ---------- */
@media (max-width: 820px) {
  .lib { grid-template-columns: 1fr; }
  .lib-side { position: static; }
  .lib-side .card { display: flex; flex-wrap: wrap; gap: 4px; }
  .lib-side .grp-title { width: 100%; }
  .hero { padding: 32px 24px; }
  .hero h1 { font-size: 30px; }
  .hero .curve { display: none; }
}
@media (max-width: 560px) {
  .app { padding: 0 14px 60px; }
  .nav { width: 100%; margin-inline-start: 0; }
  .q-card, .q-stem { }
  .q-stem { font-size: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
