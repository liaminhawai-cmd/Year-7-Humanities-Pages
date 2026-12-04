/* ======================================================================= */
/*@@CFG@@*/
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const cap1 = t => t[0].toUpperCase() + t.slice(1);
const KEY = CFG.key;
const STOPS = CFG.stops;
const EXTRA = CFG.extra;                         /* going further, or a bonus; may be absent */
const EXTRA_ITEMS = EXTRA ? EXTRA.items : [];
const ALLQ = STOPS.flatMap(st => st.qs).concat(EXTRA_ITEMS);
const BASEQ = ALLQ.filter(q => !q.bonus);
const BASE = BASEQ.reduce((n, q) => n + q.m, 0), BONUS = ALLQ.filter(q => q.bonus).reduce((n, q) => n + q.m, 0);
/* 2.4: each group writes about the source of its own tradition. CFG.pick = { levels: {sourceId: checklist}, stems: {sourceId: {row: [...]}}, labels: {sourceId: text} }. */
const PICK = CFG.pick || null;
const curSource = () => PICK ? (SOURCES.find(s => s.id === A.src) || null) : null;
const srcQ = () => PICK ? (curSource() ? curSource().inquiry : "") : CFG.srcQ;
const curCheck = () => PICK ? ((curSource() && PICK.levels[curSource().id]) || {}) : CFG.levels;
const curFacts = () => PICK ? (curSource() ? curSource().facts : []) : FACTS;
const srcList = () => PICK ? (curSource() ? [curSource()] : []) : SOURCES;
const stemsFor = k => (PICK && PICK.stems && curSource() && PICK.stems[curSource().id] && PICK.stems[curSource().id][k]) || CFG.stems[k];
const srcLabel = () => PICK && curSource() ? (PICK.labels[curSource().id] || curSource().tab) : "";
/* The rubric rows come from the wall's own content.js, so the words are the wall's words. */
const ROWS = CRITERIA.map(c => [c.key, c.name.replace(/&amp;/g, "&"), c.glyph, CFG.stems[c.key]]);
const LEVELS_SA = [5, 6, 7, 8, 9];
const CRIT = Object.fromEntries(CRITERIA.map(c => [c.key, c]));
/* the checklist: level -> items {id, k, t, adv}; one set, or one per source when students choose */
const ITEM = {}; (PICK ? Object.values(PICK.levels) : [CFG.levels]).forEach(ch => LEVELS_SA.forEach(L => (ch[L] || []).forEach(it => { ITEM[it.id] = Object.assign({ L }, it); })));
const WORDS = CFG.words;
(function(){
  const s = document.createElement("style");
  s.textContent = CRITERIA.map(c => ".g-" + c.key + " .big{border-color:" + c.ink + ";border-style:" + (c.underline === "dotted" ? "dotted" : c.underline === "dashed" ? "dashed" : "solid") + (c.underline === "double" ? ";border-width:5px" : "") + "}.g-" + c.key + " .lab{color:" + c.ink + "}").join("")
    + ".g-answer .big{border-color:#555}.g-answer .lab{color:#333}"
    + "main:has(.hubcard){padding:0;overflow:hidden}.wrap:has(.hubcard){max-width:none;height:100%;zoom:1}.card.hubcard{display:flex;flex-direction:column;padding:0;overflow:hidden;height:100%;min-height:360px;border:0;border-radius:0}.hubframe{flex:1 1 auto;width:100%;height:100%;border:0;background:#fff}"
    + ".qa .q p,.key{-webkit-user-select:none;user-select:none}"
    + ".nocopy{-webkit-user-select:none;user-select:none}.tbsrc{border-left:6px solid #176b87;padding:2px 12px;margin:8px 0}.tbsrc ul{margin:4px 0;padding-left:1.2em}.pastenote{color:#8a1c1c;font-weight:700;margin:4px 0}"
    + "main:has(.bumpcard){padding:0;overflow:hidden}.wrap:has(.bumpcard){max-width:none;height:100%;zoom:1}.card.bumpcard{display:flex;flex-direction:column;height:100%;min-height:360px;border:0;border-radius:0;padding:8px 12px}.bumpcard>.task{margin:0 0 4px}.bswap{margin:0 0 8px;align-items:center}.bswap .task{margin:0 12px 0 0}.bpane{flex:1 1 auto;min-height:0}.bpane[hidden]{display:none}.wallframe{width:100%;height:100%;border:0;border-radius:10px;background:#111}.anspane{overflow:auto;max-width:980px;width:100%;margin:0 auto}.anspane textarea{min-height:200px}"
    + ".wrap:has(.tbwide){max-width:1760px}.tbwide .two{grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:16px}.tbsay{margin:0 0 8px}.tbtext{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}"
    + ".tbpages{display:flex;flex-direction:column;gap:10px}.tbpage{padding:0;border:2px solid var(--line);border-radius:10px;background:#fff;cursor:zoom-in;overflow:hidden}.tbpage img{display:block;width:100%;height:auto;-webkit-user-select:none;user-select:none}.bigpage{position:fixed;inset:0;z-index:60;background:rgba(20,20,20,.92);overflow:auto;text-align:center;padding:0 0 24px}.bigpage[hidden]{display:none}.bigbar{position:sticky;top:0;padding:10px;text-align:right}.bigpage img{width:min(96vw,1150px);height:auto;background:#fff;border-radius:6px}"
    + ".readbox{background:#fff;border:2px solid var(--line);border-radius:12px;padding:6px 16px;font-size:1.08em;line-height:1.6}"
    + ".facts,.parts{margin:8px 0 0;padding-left:1.3em}.facts li{margin:0 0 8px;list-style:none;padding:0}.plain{font-style:italic;color:#333;margin:2px 0 10px 12px;border-left:4px solid #bbb;padding-left:10px}"
    + ".psg{border-left:6px solid #176b87;background:#fff;border-radius:8px;padding:8px 14px;margin:8px 0}.src{max-width:100%;height:auto;border-radius:10px}img.tall{max-height:70vh;width:auto}.lnk{display:inline-block;margin-top:6px}.bandrow{margin:0 0 18px}";
  document.head.appendChild(s);
})();

let A = { name:"", src:"", txt:{}, chk:{}, mk:{}, self:{}, sa:{ phase:"write", orig:"", lvl:5, items:{}, done:false }, step:0, zoom:1, rate:.9, tint:"cream",
          sup:{ big:false, read:false, mic:false }, used:{}, started:0, secs:0, log:[] };
try { const x = JSON.parse(localStorage.getItem(KEY)); if (x) A = Object.assign(A, x); } catch (e) {}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(A)); } catch (e) {} }
A.sa = Object.assign({ phase:"write", orig:"", lvl:5, items:{}, done:false }, A.sa || {});
if (!A.started) { A.started = Date.now(); save(); }
setInterval(() => { if (document.visibilityState === "visible" && A.step > 0) { A.secs += 15; save(); } }, 15000);
let lastTap = 0;
function steady(){ const n = Date.now(); if (n - lastTap < 400) return false; lastTap = n; return true; }
const wc = t => (t || "").trim() ? t.trim().split(/\s+/).length : 0;

/*@@SPEECH@@*/

/* ---------- the pages ---------- */
const STEPS = [{ id:"start", label:"Start" }].concat(CFG.hub ? [{ id:"hub", label:"Word builder" }] : [])
  .concat(STOPS.map(st => ({ id:"stop", n:st.n, label:(st.read ? "Read " : "Stop ") + st.n })))
  .concat(EXTRA ? [{ id:"extra", label:EXTRA.label }] : [])
  .concat([{ id:"source", label:"Source analysis" }, { id:"bump", label:"Bump it up" }, { id:"check", label:"Check it" }, { id:"bump2", label:"Levels 7 to 10" }, { id:"hand", label:"Hand in" }]);
const qDone = q => q.a ? !!A.chk[q.id] : wc(A.txt[q.id]) >= q.min;
const jotDone = () => ALLQ.filter(qDone).length;
function stepDone(s){
  if (s.id === "stop") return STOPS[s.n - 1].qs.every(qDone);
  if (s.id === "extra") return EXTRA_ITEMS.every(qDone);
  if (s.id === "source") return A.sa.phase === "check" || wc(A.txt.para) >= 30;
  if (s.id === "check") return !!A.sa.done;
  if (s.id === "bump") return A.sa.phase === "check";
  if (s.id === "bump2") return !!A.sa.fin;
  return false;
}
function drawStrip(){
  $("strip").innerHTML = STEPS.map((s, i) => '<button type="button" data-step="' + i + '" class="' + (stepDone(s) ? "ok" : "") + '"' + (i === A.step ? ' aria-current="true"' : "") + ">" + esc(s.label) + "</button>").join("");
  $("strip").querySelectorAll("button").forEach(b => b.onclick = () => { if (steady()) go(+b.dataset.step); });
}
function go(k){ A.step = Math.max(0, Math.min(STEPS.length - 1, k)); if (A.step !== 0) armLock(); save(); render(); $("screen").parentElement.scrollTop = 0; }
/*@@LOCK@@*/
$("back").onclick = () => { if (steady()) go(A.step - 1); };
$("next").onclick = () => { if (steady()) go(A.step + 1); };

/*@@ZOOM@@*/
function render(){
  stopReading(); stopMic();
  drawStrip();
  const s = STEPS[A.step];
  $("back").disabled = A.step === 0;
  $("next").hidden = A.step === STEPS.length - 1;
  $("screen").innerHTML = { start:startScreen, hub:hubScreen, bump:bumpScreen, bump2:bump2Screen, stop:() => stopScreen(STOPS[s.n - 1]), extra:extraScreen, source:sourceScreen, check:checkScreen, hand:handScreen }[s.id]();
  wire();
}

/*@@SUPPORTS@@*/
function startScreen(){
  return `<div class="card"><p class="task">Ancient China ${esc(CFG.id)}</p><h1>${esc(CFG.title)}</h1>
    <p class="rd">${esc(CFG.intro)}</p>
    <div class="row" style="margin-top:16px"><label for="nm" style="font-weight:800">NAME</label><input id="nm" type="text" autocomplete="off" value="${esc(A.name)}"></div>
    <div class="looks" role="group" aria-label="Supports"><span class="lbl">Supports</span>
      <button type="button" class="big sup" data-sup="big" aria-pressed="${A.sup.big}">Big buttons</button>
      <button type="button" class="big sup" data-sup="read" aria-pressed="${A.sup.read}" ${TTS ? "" : "disabled"}>🔊 Read to me${TTS ? "" : " (not in this browser)"}</button>
      <button type="button" class="big sup" data-sup="mic" aria-pressed="${A.sup.mic}" ${SR ? "" : "disabled"}>🎤 Voice typing${SR ? "" : " (not in this browser)"}</button></div>
    ${SR && A.sup.mic ? `<p class="note" id="micNote" aria-live="polite">${esc(micMsg)}</p>` : ""}
    ${TTS && A.sup.read ? `<div class="looks" role="group" aria-label="Reading speed"><span class="lbl">Reading speed</span>${[[.75, "Slower"], [.9, "Normal"]].map(([r, t]) => `<button type="button" class="big" data-rate="${r}" aria-pressed="${(A.rate || .9) === r}">${t}</button>`).join("")}</div>` : ""}
    <div class="looks" role="group" aria-label="Background"><span class="lbl">Background</span>${TINTS.map(t => `<button type="button" class="big" data-tint="${t}" aria-pressed="${(A.tint || "cream") === t}">${cap1(t)}</button>`).join("")}</div>
    <h2 style="margin-top:18px">Words for this lesson</h2>
    <dl class="words">${WORDS.map(([w, d]) => `<div><span class="rd"><dt>${esc(cap1(w))}</dt><dd>${esc(d)}</dd></span>${readBtn("Read this word")}</div>`).join("")}</dl>
    <p class="note">More practice: <a href='../china/vocab-hub.html#${esc(CFG.id)}' target='_blank' rel='noopener'>the Ancient China vocab hub, lesson ${esc(CFG.id)}</a>. Open it before you start.</p>
    <p class="note">Your work saves on this device as you go.</p>
    <p class="note">${FS ? "When you leave Start, the lesson goes full screen. If you leave full screen or the page, it is written in your lesson log." : "This browser cannot go full screen."}</p></div>`;
}

/* ---------- the vocab hub, inside the lesson ---------- */
function hubScreen(){
  return `<div class="card hubcard">
    <iframe class="hubframe" title="Word builder, lesson ${esc(CFG.hub)}" src="../china/vocab-hub.html?only=build#${esc(CFG.hub)}"></iframe></div>`;
}

/* ---------- the stops ---------- */
const secs = t => { const p = t.split(":").map(Number); return p[0] * 60 + p[1]; };
function vid(from, label, v){
  const V = CFG.videos[v || "main"];
  return `<div><iframe class="vid" title="${esc(V.title)}" src="https://www.youtube-nocookie.com/embed/${V.id}?start=${secs(from)}&rel=0&modestbranding=1" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
    <p class="note rd">${esc(label)}</p>
    <a class="lnk" href="https://youtu.be/${V.id}?t=${secs(from)}" target="_blank" rel="noopener">If the video does not play, open it on YouTube</a></div>`;
}
const needNote = q => "Write at least " + q.min + " word" + (q.min > 1 ? "s" : "") + " first.";
function qBox(q){
  const t = A.txt[q.id] || "", ok = wc(t) >= q.min, shown = !!A.chk[q.id];
  return `<div class="qa" id="qa_${q.id}">
    <div class="q"><p>${esc(q.q)}</p>${readBtn("Read the question")}</div>
    <span class="marks">${q.m} ${q.bonus ? "bonus " : ""}mark${q.m > 1 ? "s" : ""}${q.kind === "link" ? ": say what, then link it to a cause or a result" : q.kind === "weigh" ? ": give a reason, then weigh both" : ": a key detail"}</span>
    <div class="stems" role="group" aria-label="Sentence starters">${q.stems.map((x, k) => `<button type="button" class="big" data-stem="${q.id}" data-k="${k}">${esc(x.trim())} …</button>`).join("")}</div>
    <textarea class="short" data-key="${q.id}" aria-label="Your answer">${esc(t)}</textarea>
    <div class="row" style="margin-top:8px">${micBtn(q.id)}<button type="button" class="big" data-undo="${q.id}">↶ Undo</button><button type="button" class="big" data-sayans="${q.id}">🔊 Read my answer</button>
      ${q.a ? `<button type="button" class="big" style="background:var(--sel);color:#fff;border-color:var(--sel)" data-check="${q.id}" ${ok ? "" : "disabled"}>Check my answer</button>` : ""}</div>
    <p class="note" id="cn_${q.id}">${ok ? "" : needNote(q)}</p>
    <div id="k_${q.id}" ${shown || !q.a ? "" : "hidden"}>
      ${q.a ? `<div class="key rd"><b>Model answer</b>\n${esc(q.a)}</div>` : `<p class="note">No model answer here: your group's reading decides. Mark yourself against it.</p>`}
      <div class="selfm" role="group" aria-label="My marks"><b>My marks:</b> ${Array.from({ length:q.m + 1 }, (_, v) => `<button type="button" class="big" data-mk="${q.id}" data-v="${v}" aria-pressed="${A.mk[q.id] === v}">${v}</button>`).join("")}</div></div></div>`;
}
/* a reading stop: the textbook section to read, and a plain retelling that can be read aloud */
/* ---------- the textbook text, for the class only ----------
   textbook.enc.js holds the textbook sections encrypted. The key comes only in the class link, after the #
   (#k=...), and is then kept on this device, so a reload or the hub's link still works. Without it the page
   says where to read in the book, as before. */
let TB = null;
(async () => {
  if (!window.TB_ENC || !(window.crypto && crypto.subtle)) return;
  const m = location.hash.match(/k=([A-Za-z0-9_-]{20,})/), LK = "y7h.tb." + CFG.id;
  let k = m ? m[1] : null;
  try { if (k) localStorage.setItem(LK, k); else k = localStorage.getItem(LK); } catch (e) {}
  if (!k) return;
  const b = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), c => c.charCodeAt(0));
  try {
    const key = await crypto.subtle.importKey("raw", b(k), "AES-GCM", false, ["decrypt"]);
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b(TB_ENC.iv) }, key, b(TB_ENC.ct));
    TB = JSON.parse(new TextDecoder().decode(pt)); render();
  } catch (e) { try { localStorage.removeItem(LK); } catch (e2) {} }
})();
function pagesHtml(st){
  if (!st.pages || !st.pages.length) return "";
  const words = st.tbRead && st.tbRead.length ? `${TTS ? `<button type="button" class="big tbsay" data-readtb="1">🔊 Read the textbook to me</button>` : ""}<div class="tbtext" aria-label="The words on the textbook page">${st.tbRead.map(p => `<p class="rd">${esc(p)}</p>`).join("")}</div>` : "";
  return words + `<div class="tbpages nocopy">${st.pages.map(f => { const n = (f.match(/p(\d+)/) || [])[1] || "";
      return `<button type="button" class="tbpage" data-bigpage="${esc(f)}" aria-label="Open textbook page ${n} big"><img src="${esc(f)}" alt="Textbook page ${n}" draggable="false"></button>`; }).join("")}</div>
    <p class="note">Tap a page to open it big.</p>${CFG.pagesCite ? `<p class="cap">${esc(CFG.pagesCite)}</p>` : ""}`;
}
function openBigPage(f){
  let o = $("bigpage");
  if (!o) { o = document.createElement("div"); o.id = "bigpage"; o.className = "bigpage nocopy"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "Textbook page");
    o.innerHTML = '<div class="bigbar"><button type="button" class="big" id="bigClose">Close</button></div><img alt="" draggable="false">';
    document.body.appendChild(o);
    o.querySelector("#bigClose").onclick = () => { o.hidden = true; };
    o.addEventListener("keydown", e => { if (e.key === "Escape") o.hidden = true; });
    ["copy", "contextmenu", "dragstart"].forEach(ev => o.addEventListener(ev, e => e.preventDefault())); }
  const im = o.querySelector("img"); im.src = f; im.alt = "Textbook page " + ((f.match(/p(\d+)/) || [])[1] || "");
  o.hidden = false; o.scrollTop = 0; o.querySelector("#bigClose").focus();
}
function tbHtml(st){
  const sec = TB && TB.sections[st.heading]; if (!sec) return "";
  return `<div class="readbox nocopy"><h3 class="rd">${esc(st.heading)}</h3>${sec.map(p => typeof p === "string"
      ? (p.startsWith("##") ? `<h3 class="rd">${esc(p.slice(2))}</h3>` : `<p class="rd">${esc(p)}</p>`)
      : `<div class="tbsrc"><p class="rd"><b>${esc(p.title)}</b></p><ul>${p.items.map(i => `<li class="rd">${esc(i)}</li>`).join("")}</ul><p class="cap rd">${esc(p.caption)}</p></div>`).join("")}
    <p class="cap">${esc(TB.cite)}</p></div>${readBtn("Read this to me")}`;
}

/* The textbook is the default. The short version (simpler English) is one tap away and the choice is remembered. */
function readPanel(st){
  const short = A.rv === "short";
  const where = st.ref ? esc(st.ref) + " in your textbook" : "\"" + esc(st.heading) + "\" in your textbook, page " + st.page;
  return `<div><div class="looks" role="group" aria-label="What to read"><span class="lbl">Read</span>
      <button type="button" class="big" data-rv="book" aria-pressed="${!short}">Textbook</button>
      <button type="button" class="big" data-rv="short" aria-pressed="${short}">Short version</button></div>
    ${short
      ? `<p class="note">A shorter version of ${where}, in simpler English:</p>
    <div class="readbox">${st.read.map(p => `<p class="rd">${esc(p)}</p>`).join("")}</div>${readBtn("Read this to me")}`
      : (pagesHtml(st) || tbHtml(st) || `<div class="readbox"><p class="rd">Read ${where}.</p></div>`)}</div>`;
}
function stopScreen(st){
  return `<div class="card${st.pages && st.pages.length && A.rv !== "short" ? " tbwide" : ""}"><p class="task">${st.read ? "Read and jot" : "Stop and jot"} · ${st.n} of ${STOPS.length}</p><h2 class="rd">${esc(st.title)}</h2>
    <div class="two">${st.read ? readPanel(st) : vid(st.from, "Watch from " + st.from + " to " + st.at + ". Pause the video at " + st.at + ", then jot your answers.", st.v)}
    <div>${st.qs.map(qBox).join("")}</div></div></div>`;
}
function extraScreen(){
  const v = EXTRA.video;
  return `<div class="card"><p class="task">${esc(EXTRA.task)}</p><h2 class="rd">${esc(EXTRA.title)}</h2>
    ${EXTRA.intro ? `<p class="rd">${esc(EXTRA.intro)}</p>` : ""}
    ${v ? `<div class="two">${vid(v.from, v.label, v.v)}<div>${EXTRA_ITEMS.map(qBox).join("")}</div></div>` : EXTRA_ITEMS.map(qBox).join("")}</div>`;
}

/* ---------- source analysis, with stems ---------- */
const factList = list => `<ul class="facts">${list.map(([h, t]) => `<li><span class="rd">${h ? `<b>${esc(h)}.</b> ` : ""}${esc(t)}</span>${readBtn("Read this")}</li>`).join("")}</ul>`;
const paraNote = () => { const n = wc(A.txt.para); return n < 30 ? n + " words so far. Aim for 30 or more, and use every colour." : n + " words. Now read it back and add what the source cannot tell us."; };
function sourceBlock(S){
  if (S.kind === "text"){
    return `<div class="srcblk"><h3>${esc(S.tab)}</h3>
      ${S.paragraphs.map((p, k) => `<div class="psg rd">${esc(p)}</div>${readBtn("Read this extract")}${S.plain && S.plain[k] ? `<p class="plain rd">In plain English: ${esc(S.plain[k])}</p>` : ""}`).join("")}
      <p class="cap rd">${esc(S.cite)}</p>
      <ul class="parts">${S.hotspots.map(h => `<li class="rd"><b>${esc(h.label)}.</b> ${esc(h.text)}</li>`).join("")}</ul></div>`;
  }
  return `<div class="srcblk"><h3>${esc(S.tab)}</h3>
    <img class="src tall" src="${S.file}" alt="${esc(S.alt)}"><p class="cap rd">${esc(S.cite)}</p>
    <ul class="parts">${S.hotspots.map(h => `<li class="rd"><b>${esc(h.label)}.</b> ${esc(h.text)}</li>`).join("")}</ul></div>`;
}
function pickScreen(){
  return `<div class="card"><p class="task">Source analysis</p><h2 class="rd">Which source is yours?</h2>
    <p class="rd">Choose the source for the tradition your group read about. You write about this one source.</p>
    <div class="row" style="margin-top:12px" role="group" aria-label="My source">${SOURCES.filter(s => PICK.levels[s.id]).map(s => `<button type="button" class="big go" data-pick="${s.id}">${esc(PICK.labels[s.id] || s.tab)}</button>`).join("")}</div>
    <p class="note">You can change your mind until you press Check my answer.</p></div>`;
}
function sourceScreen(){
  if (PICK && !curSource()) return pickScreen();
  return `<div class="card"><p class="task">Source analysis${PICK ? " · " + esc(srcLabel()) : ""}</p>
    <div class="q"><p>${esc(srcQ())}</p>${readBtn("Read the question")}</div>
    ${PICK && A.sa.phase !== "check" ? `<div class="row"><button type="button" class="big" data-unpick="1">Choose a different source</button></div>` : ""}
    <div class="two"><div>
      ${srcList().map(sourceBlock).join("")}
      <h3 style="margin-top:12px">What you need to know</h3>${factList(curFacts())}
    </div><div>
      <p class="note">Tap a starter to add it to your answer, then finish the sentence. Use every colour.</p>
      ${ROWS.map(r => `<div class="grp g-${r[0]}"><p class="lab">${r[2]} ${esc(r[1])}</p><div class="stems">${stemsFor(r[0]).map((x, i) => `<button type="button" class="big" data-sstem="${r[0]}" data-k="${i}">${esc(x.trim())} …</button>`).join("")}</div></div>`).join("")}
      ${CFG.answerStems ? `<div class="grp g-answer"><p class="lab">My answer to the question</p><div class="stems">${CFG.answerStems.map((x, i) => `<button type="button" class="big" data-sstem="answer" data-k="${i}">${esc(x.trim())} …</button>`).join("")}</div></div>` : ""}
      ${A.sa.phase === "check" ? `<p class="note"><b>Your first answer is saved.</b> Go to Check it to see what you included.</p>` : ""}
      <textarea data-key="para" style="margin-top:14px" aria-label="Your answer to the question" ${A.sa.phase === "check" ? "readonly" : ""}>${esc(A.txt.para || "")}</textarea>
      <div class="row" style="margin-top:8px">${A.sa.phase === "check" ? "" : micBtn("para") + `<button type="button" class="big" data-undo="para">↶ Undo</button>`}<button type="button" class="big" data-sayans="para">🔊 Read my answer</button>
        ${A.sa.phase === "check" ? `<button type="button" class="big" data-gostep="check">Go to Check it</button>` : `<button type="button" class="big" id="toBump" style="background:var(--sel);color:#fff;border-color:var(--sel)" ${wc(A.txt.para) >= 30 ? "" : "disabled"}>Done: look at Bump it up</button>`}</div>
      <p class="note" id="paraN" aria-live="polite">${A.sa.phase === "check" ? "" : paraNote()}</p>
    </div></div></div>`;
}

/* ---------- check it: what did I include? Level by level, with the words highlighted ----------
   The 2.3 module's way: the student writes first, with no list in front of them. Then they check the
   answer against each level's list. A tick needs words highlighted in their own answer. "Not yet" lets
   them add it in their own words (kept, and shown as added after seeing the list) or skip it. Highlighting
   is two taps on words, first and last, so it works by touch, keyboard and switch, not only by dragging.
   Nothing here judges the writing: the ticks and the highlights are the student's own. */
let SEL = null, NOTYET = null, SAMSG = "";
const aWords = () => (A.txt.para || "").trim().split(/\s+/).filter(Boolean);
const origCount = () => (A.sa.orig || "").trim().split(/\s+/).filter(Boolean).length;
const itemState = id => A.sa.items[id] || null;
const ulStyle = c => c.underline === "double" ? "double" : c.underline === "dotted" ? "dotted" : c.underline === "dashed" ? "dashed" : "solid";
function hlMap(){                                     /* word number -> rubric row of the latest mark on it */
  const m = {};
  Object.entries(A.sa.items).forEach(([id, st]) => { if (st.hl && ITEM[id]) for (let w = st.hl[0]; w <= st.hl[1]; w++) m[w] = ITEM[id].k; });
  return m;
}
const snippet = st => (st && st.hl) ? aWords().slice(st.hl[0], st.hl[1] + 1).join(" ") : "";
function markedAnswer(tap){
  const text = A.txt.para || "", map = hlMap(), oc = origCount();
  let w = 0, out = "";
  text.replace(/(\S+)(\s*)/g, (m, word, sp) => {
    const k = map[w], c = k && CRIT[k], added = w >= oc && A.sa.phase === "check";
    const sel = tap && SEL && w >= SEL.a && w <= SEL.b;
    const style = c ? ` style="background:${c.lamp}88;border-bottom:3px ${ulStyle(c)} ${c.ink}"` : "";
    out += tap ? `<span class="w${sel ? " sel" : ""}${added ? " added" : ""}" role="button" tabindex="0" data-w="${w}"${style} aria-pressed="${!!sel}">${esc(word)}</span>${esc(sp)}`
               : `<span class="${added ? "added" : ""}"${style}>${esc(word)}</span>${esc(sp)}`;
    w++; return m;
  });
  return out;
}
const legend = () => `<p class="legend">${CRITERIA.map(c => `<span class="lg" style="background:${c.lamp}88;border-bottom:3px ${ulStyle(c)} ${c.ink}">${c.glyph} ${esc(c.name.replace(/&amp;/g, "&"))}</span>`).join(" ")} <span class="lg added">Italic with a dashed top line: words I added after seeing the list</span></p>`;
/* the highest level a row reached: every item of that row at that level and below ticked. */
function rowLevel(k, withAdds){
  let lvl = 0;
  for (const L of LEVELS_SA){
    const its = (curCheck()[L] || []).filter(it => it.k === k);
    if (!its.length) continue;
    const okAll = its.every(it => { const st = itemState(it.id); return st && ((st.s === "got" && (withAdds || !st.inAdded)) || (withAdds && st.s === "add")); });
    if (!okAll) break;
    lvl = L;
  }
  return lvl;
}
const lvlText = n => n ? "Level " + n : "below Level 5";
const tagOf = st => !st ? "Not checked" : st.s === "got" ? (st.inAdded ? "In words I added" : "In my first answer") : st.s === "add" ? "Added after seeing the list" : "Skipped";
const itemRows = () => LEVELS_SA.flatMap(L => (curCheck()[L] || []).map(it => ({ L, it, st: itemState(it.id) })));

function itemBox(it){
  const st = itemState(it.id), c = CRIT[it.k], id = it.id;
  let ctl;
  if (NOTYET === id) {
    ctl = `<p class="note rd">${esc(it.adv)}</p><p class="note">Add it now, in your own words, about this source. Or skip it. Your report shows it was added after you saw the list.</p>
      <textarea class="short" data-key="add_${id}" aria-label="Add it in my own words">${esc(A.txt["add_" + id] || "")}</textarea>
      <div class="row" style="margin-top:8px">${micBtn("add_" + id)}<button type="button" class="big go" data-addgo="${id}">Add to my answer</button><button type="button" class="big" data-skip="${id}">Skip it</button><button type="button" class="big" data-cancelnot="1">Cancel</button></div>`;
  } else if (st) {
    ctl = `<p class="note"><b>${esc(tagOf(st))}.</b>${st.hl ? ` Highlighted: “${esc(snippet(st))}”` : ""}</p>${st.s === "add" ? "" : `<div class="row"><button type="button" class="big" data-undoitem="${id}">Change it</button></div>`}`;
  } else {
    ctl = `<div class="row"><button type="button" class="big go" style="background:var(--sel);color:#fff;border-color:var(--sel)" data-mark="${id}">Mark it in my answer</button><button type="button" class="big" data-notyet="${id}">Not yet</button></div>`;
  }
  return `<div class="qa g-${it.k}" style="border-color:${c.ink}"><p class="lab">${c.glyph} ${esc(c.name.replace(/&amp;/g, "&"))}</p><div class="q"><p>${esc(it.t)}</p>${readBtn("Read this")}</div>${ctl}</div>`;
}
function checkScreen(){
  if (A.sa.phase !== "check") return `<div class="card"><p class="task">Check it</p><h2 class="rd">Write your answer first.</h2>
    <p class="rd">Write your source analysis (at least 30 words). Look at Bump it up and make it better. Then press Done: check what I included.</p><div class="row"><button type="button" class="big" data-gostep="bump">Go to Bump it up</button></div></div>`;
  if (A.sa.done) return `<div class="card"><p class="task">Check it</p><h2 class="rd">You have checked every level.</h2>
    <ul class="parts">${ROWS.map(r => `<li class="rd"><b>${r[2]} ${esc(r[1])}:</b> my first answer reached ${esc(lvlText(rowLevel(r[0], false)))}; with what I added, ${esc(lvlText(rowLevel(r[0], true)))}.</li>`).join("")}</ul>
    <p class="note">These come from your own ticks. The page did not judge your writing.</p>
    <div class="row"><button type="button" class="big go" style="background:var(--sel);color:#fff;border-color:var(--sel)" data-gostep="bump2">Next: Levels 7 to 10</button><button type="button" class="big" data-relevel="1">Look at the levels again</button></div></div>`;
  const L = A.sa.lvl, its = curCheck()[L] || [], all = its.every(it => itemState(it.id));
  return `<div class="card"><p class="task">Check it · Level ${L} of 9</p><h2 class="rd">What did I include?</h2>
    <p class="note">Choose the part of your answer that shows it: tap the first word and then the last word, or drag across the words. To take a whole sentence, tap a word and press Select the sentence. Then press Mark it. Your first answer is locked. Anything you add is shown in italics.</p>
    ${legend()}
    <div class="two"><div><div class="ansbox rd" id="ans" aria-label="My answer">${markedAnswer(true)}</div>
      <div class="row" style="margin-top:8px"><button type="button" class="big" data-selsent="1">Select the sentence</button><button type="button" class="big" data-selall="1">Select all of my answer</button><button type="button" class="big" data-selclear="1">Clear</button></div>
      <p class="note" id="selNote" aria-live="polite">${SEL ? "Selected: “" + esc(aWords().slice(SEL.a, SEL.b + 1).join(" ")) + "”" : "Nothing selected."}</p>
      ${SAMSG ? `<p class="note" role="alert"><b>${esc(SAMSG)}</b></p>` : ""}</div>
    <div>${its.map(itemBox).join("")}
      <div class="row" style="margin-top:12px">${L > 5 ? `<button type="button" class="big" data-prevlvl="1">Back: Level ${L - 1}</button>` : ""}
        <button type="button" class="big go" style="background:var(--sel);color:#fff;border-color:var(--sel)" data-nextlvl="1" ${all ? "" : "disabled"}>${L < 9 ? "Next: Level " + (L + 1) : "Finish"}</button></div>
      ${all ? "" : `<p class="note">Mark each one, or choose Not yet, to go on.</p>`}</div></div></div>`;
}
function refreshSel(){
  document.querySelectorAll("#ans [data-w]").forEach(el => { const i = +el.dataset.w, on = !!(SEL && i >= SEL.a && i <= SEL.b); el.classList.toggle("sel", on); el.setAttribute("aria-pressed", on); });
  const n = $("selNote"); if (n) n.textContent = SEL ? "Selected: “" + aWords().slice(SEL.a, SEL.b + 1).join(" ") + "”" : "Nothing selected.";
}
function tapWord(i){
  if (SEL && SEL.open) SEL = { a: Math.min(SEL.a, i), b: Math.max(SEL.a, i), open: false };
  else if (SEL && !SEL.open && (i < SEL.a || i > SEL.b)) SEL = { a: Math.min(SEL.a, i), b: Math.max(SEL.b, i), open: false };   /* grow the range */
  else SEL = { a: i, b: i, open: true };
  SAMSG = ""; refreshSel();
}
/* sentences: a word that ends in . ? or ! (maybe followed by a quote or bracket) ends a sentence */
const endsSentence = w => /[.?!]["\u201d')\]]*$/.test(w);
function sentenceBounds(a, b){
  const ws = aWords(); let x = a, y = b;
  while (x > 0 && !endsSentence(ws[x - 1])) x--;
  while (y < ws.length - 1 && !endsSentence(ws[y])) y++;
  return [x, y];
}
/* touch handles: read the browser's own selection and turn it into a word range */
function selFromNative(){
  const sel = window.getSelection(), ans = $("ans");
  if (!sel || !ans || sel.isCollapsed || !sel.rangeCount) return null;
  const r = sel.getRangeAt(0), total = ans.textContent.length;
  const offOf = (node, o) => {
    if (!ans.contains(node)) return (ans.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) ? total : 0;
    const p = document.createRange(); p.selectNodeContents(ans); p.setEnd(node, o); return p.toString().length;
  };
  const from = offOf(r.startContainer, r.startOffset), to = offOf(r.endContainer, r.endOffset);
  if (to <= from) return null;
  let pos = 0, a = -1, b = -1;
  ans.childNodes.forEach(n => {
    const len = n.textContent.length;
    if (n.dataset && n.dataset.w !== undefined && pos < to && pos + len > from) { const w = +n.dataset.w; if (a < 0) a = w; b = w; }
    pos += len;
  });
  return a < 0 ? null : { a, b, open: false };
}
/* mouse: press on a word, drag over others, let go. A press and release on one word is a tap. */
let DRAG = null, SUPPRESS = false;
document.addEventListener("mousemove", e => {
  if (!DRAG) return;
  const t = document.elementFromPoint(e.clientX, e.clientY), w = t && t.closest ? t.closest("#ans [data-w]") : null;
  if (!w) return;
  const i = +w.dataset.w;
  if (i === DRAG.s && !DRAG.moved) return;
  DRAG.moved = true; SEL = { a: Math.min(DRAG.s, i), b: Math.max(DRAG.s, i), open: false }; SAMSG = ""; refreshSel();
});
document.addEventListener("mouseup", () => {
  if (!DRAG) return;
  if (DRAG.moved) { SUPPRESS = true; setTimeout(() => { SUPPRESS = false; }, 0); }
  DRAG = null;
});
document.addEventListener("selectionchange", () => {
  const n = selFromNative(); if (!n) return;
  SEL = n; SAMSG = ""; refreshSel();
});
/* the report: the answer with each highlight in its row's colour, then every item against its highlight */
function reportHTML(){
  if (A.sa.phase !== "check") return `<p class="rd">(The check was not done.)</p>`;
  const done = itemRows();
  return `<table class="rep"><tr><th>Rubric row</th><th>My first answer reached</th><th>With what I added</th></tr>
      ${ROWS.map(r => `<tr><td>${r[2]} ${esc(r[1])}</td><td>${esc(lvlText(rowLevel(r[0], false)))}</td><td>${esc(lvlText(rowLevel(r[0], true)))}</td></tr>`).join("")}</table>
    ${legend()}<div class="ans ansbox">${markedAnswer(false)}</div>
    <table class="rep"><tr><th>Level</th><th>What I checked</th><th>Result</th><th>The words I highlighted</th></tr>
      ${done.map(({ L, it, st }) => `<tr><td>${L}</td><td>${CRIT[it.k].glyph} ${esc(it.t)}</td><td>${esc(tagOf(st))}</td><td>${st && st.hl ? esc(snippet(st)) : st && st.s === "skip" ? "(skipped)" : ""}</td></tr>`).join("")}</table>`;
}

/* ---------- hand in ---------- */
const jotMarks = () => ALLQ.reduce((n, q) => n + (A.mk[q.id] || 0), 0);
const marksLine = () => jotMarks() + " out of " + BASE + (BONUS ? " (plus up to " + BONUS + " bonus)" : "");
/* ---------- Bump it up: the wall, then my answer ----------
   One step before Check it (the wall's worked examples up to Level 6; Levels 7 to 10 stay closed) and one
   after it (Levels 7 to 10 open, by the message the wall listens for). The wall and the answer each get the
   whole page; a toggle swaps them and the wall stays loaded, so the student keeps their place on it. */
const finNote = () => { const a = wc(A.txt.final), b = wc(A.sa.base3 || ""); return a + " words" + (a > b ? ", " + (a - b) + " more than when Check it finished." : ". Use Levels 7 to 10 to make it better."); };
function wallPanes(open, ansHtml, label){
  const v = (A.bview || {})[STEPS[A.step].id] || "wall";
  return `<div class="looks bswap" role="group" aria-label="What to show"><span class="task">${label}</span><button type="button" class="big" data-bview="wall" aria-pressed="${v === "wall"}">🧱 The wall</button><button type="button" class="big" data-bview="ans" aria-pressed="${v === "ans"}">✏️ My answer</button></div>
    <div class="bpane wallpane" data-pane="wall" ${v === "wall" ? "" : "hidden"}><iframe id="wallF" class="wallframe" data-open="${open ? 1 : 0}" title="Bump it up wall" src="bump-it-up.html"></iframe></div>
    <div class="bpane anspane" data-pane="ans" ${v === "ans" ? "" : "hidden"}>${ansHtml}</div>`;
}
function bumpScreen(){
  const locked = A.sa.phase === "check";
  const ans = `<div class="q"><p>${esc(srcQ())}</p>${readBtn("Read the question")}</div>
    <p class="note">${locked ? "<b>This answer is locked for Check it.</b> You can change it again after Check it, at Levels 7 to 10." : "Look at the wall up to Level 6. Then make your answer better here: add, fix, explain more."}</p>
    <textarea data-key="para" aria-label="My answer" ${locked ? "readonly" : ""}>${esc(A.txt.para || "")}</textarea>
    <div class="row" style="margin-top:8px">${locked ? "" : micBtn("para") + `<button type="button" class="big" data-undo="para">↶ Undo</button>`}<button type="button" class="big" data-sayans="para">🔊 Read my answer</button>
      ${locked ? `<button type="button" class="big" data-gostep="check">Go to Check it</button>` : `<button type="button" class="big" id="startCheck" style="background:var(--sel);color:#fff;border-color:var(--sel)" ${wc(A.txt.para) >= 30 ? "" : "disabled"}>Done: check what I included</button>`}</div>
    <p class="note" id="paraN" aria-live="polite">${locked ? "" : paraNote()}</p>`;
  return `<div class="card bumpcard">${wallPanes(false, ans, "Bump it up · Foundation to Level 6")}</div>`;
}
function bump2Screen(){
  if (!A.sa.done) return `<div class="card"><p class="task">Levels 7 to 10</p><h2 class="rd">Finish Check it first.</h2>
    <p class="rd">When you have checked every level, Levels 7 to 10 open on the wall here, and you can change your answer again.</p>
    <div class="row"><button type="button" class="big" data-gostep="check">Go to Check it</button></div></div>`;
  if (A.txt.final === undefined) { A.txt.final = A.txt.para || ""; A.sa.base3 = A.txt.final; save(); }
  const ans = `<div class="q"><p>${esc(srcQ())}</p>${readBtn("Read the question")}</div>
    <p class="note">Levels 7 to 10 are open on the wall. Make your answer better a third time. Your teacher reads this one first.</p>
    <textarea data-key="final" aria-label="My final answer">${esc(A.txt.final || "")}</textarea>
    <div class="row" style="margin-top:8px">${micBtn("final")}<button type="button" class="big" data-undo="final">↶ Undo</button><button type="button" class="big" data-sayans="final">🔊 Read my answer</button>
      <button type="button" class="big" id="finBtn" style="background:var(--sel);color:#fff;border-color:var(--sel)">Finished: go to Hand in</button></div>
    <p class="note" id="finN" aria-live="polite">${finNote()}</p>`;
  return `<div class="card bumpcard">${wallPanes(true, ans, "Bump it up · Levels 7 to 10 open")}</div>`;
}
const draftsHTML = () => (A.sa.d1 || A.txt.final !== undefined) ? `<h3>My first draft</h3><p class="rd" style="white-space:pre-wrap">${esc(A.sa.d1 || "(not kept)")}</p>${A.txt.final !== undefined ? `<h3>My final answer, after Levels 7 to 10</h3><p class="rd" style="white-space:pre-wrap">${esc(A.txt.final || "(nothing written)")}</p>` : ""}<h3>My answer as I checked it</h3>` : "";

function handScreen(){
  return `<div class="card"><p class="task">Hand in</p><h2 class="rd">Stop and jot</h2>
    <p class="tot">${marksLine()}, by my own marking. ${jotDone()} of ${ALLQ.length} questions checked.</p>
    <h2 class="rd">Source analysis: what I included${PICK && curSource() ? " (" + esc(srcLabel()) + ")" : ""}</h2>${PICK ? `<p class="rd"><b>${esc(srcQ())}</b></p>` : ""}<div class="rep">${draftsHTML()}${A.sa.phase === "check" ? reportHTML() : `<p class="rd" style="white-space:pre-wrap">${esc(A.txt.para || "(nothing written)")}</p><p class="note">The check was not done, so there are no highlights.</p>`}</div>
    <div class="row" style="margin-top:16px"><button type="button" class="big go" style="background:var(--sel);color:#fff;border-color:var(--sel)" id="printBtn">Print</button>
    <button type="button" class="big" id="copyBtn">Copy my work</button>
    <button type="button" class="big" id="rowBtn">Copy a row for the class sheet</button><span id="copied" role="status"></span></div>
    <p class="note">The marks and the levels are your own. Nothing on this page judged your writing. Your teacher marks it.</p></div>`;
}

/*@@CARET@@*/
function noteFor(key){
  const q = ALLQ.find(x => x.id === key);
  if (q){
    const ok = wc(A.txt[key]) >= q.min, b = document.querySelector('[data-check="' + key + '"]'), n = $("cn_" + key);
    if (b) b.disabled = !ok;
    if (n) n.textContent = ok ? "" : needNote(q);
  }
  if (key === "para"){ const n = $("paraN"); if (n) n.textContent = paraNote(); ["startCheck", "toBump"].forEach(id => { const c = $(id); if (c) c.disabled = wc(A.txt.para) < 30; }); }
  if (key === "final"){ const n = $("finN"); if (n) n.textContent = finNote(); }
}
function wire(){
  const S = $("screen");
  const nm = $("nm"); if (nm) nm.addEventListener("input", () => { A.name = nm.value; save(); });
  S.querySelectorAll("textarea[data-key]").forEach(ta => ta.addEventListener("input", () => { A.txt[ta.dataset.key] = ta.value; save(); noteFor(ta.dataset.key); drawStrip(); }));
  /* answers are typed or spoken, not pasted; the report counts tries */
  /* answers are typed or spoken: no paste, and no dragging words in from the page (drag was the way round the
     paste block, from the checklist wording into "add it"). The report counts tries. */
  S.querySelectorAll("textarea[data-key]").forEach(ta => {
    const refuse = e => {
      e.preventDefault(); A.pastes = (A.pastes || 0) + 1; save();
      let n = ta.nextElementSibling; if (!n || !n.classList.contains("pastenote")) { n = document.createElement("p"); n.className = "pastenote"; n.setAttribute("role", "status"); ta.after(n); }
      n.textContent = "Pasting and dragging words in are off. Type it in your own words, or use Voice typing.";
    };
    ta.addEventListener("paste", refuse);
    ta.addEventListener("drop", refuse);
    ta.addEventListener("dragover", e => { e.preventDefault(); if (e.dataTransfer) e.dataTransfer.dropEffect = "none"; });
    ta.addEventListener("beforeinput", e => { if (/^insertFrom(Paste|Drop|Yank|PasteAsQuotation)/.test(e.inputType || "")) refuse(e); });
  });
  S.querySelectorAll("[data-readtb]").forEach(b => b.onclick = () => { if (!steady()) return; if (reading) stopReading(); else readEls([...S.querySelectorAll(".tbtext .rd")]); });
  S.querySelectorAll("[data-bigpage]").forEach(b => b.onclick = () => { if (steady()) openBigPage(b.dataset.bigpage); });
  S.querySelectorAll(".nocopy").forEach(el => ["copy", "cut", "contextmenu", "dragstart"].forEach(ev => el.addEventListener(ev, e => e.preventDefault())));
  S.querySelectorAll("[data-readel]").forEach(b => b.onclick = () => (b.previousElementSibling && b.previousElementSibling.matches(".readbox")) ? readEls([...b.previousElementSibling.querySelectorAll(".rd")]) : readEls([b.previousElementSibling && b.previousElementSibling.matches(".psg") ? b.previousElementSibling : b.parentElement.querySelector(".rd, p")]));
  S.querySelectorAll("[data-sayans]").forEach(b => b.onclick = () => speak(A.txt[b.dataset.sayans] || "Nothing written yet."));
  S.querySelectorAll("[data-mic]").forEach(b => {
    b.addEventListener("pointerdown", e => e.preventDefault());
    b.onclick = () => { if (!steady()) return; if (recKey === b.dataset.mic) stopMic(); else startMic(b.dataset.mic); };
  });
  S.querySelectorAll("[data-rate]").forEach(b => b.onclick = () => { if (!steady()) return; A.rate = +b.dataset.rate; save(); render(); speak("This is the reading speed."); });
  S.querySelectorAll("[data-rv]").forEach(b => b.onclick = () => { if (!steady()) return; A.rv = b.dataset.rv; if (A.rv === "short") A.used.short = true; save(); render(); });
  S.querySelectorAll("[data-sup]").forEach(b => b.onclick = () => {
    if (!steady()) return;
    const k = b.dataset.sup; A.sup[k] = !A.sup[k]; if (A.sup[k]) A.used[k] = true;
    save(); applySupports(); render();
    if (k === "mic" && A.sup.mic) openMic();
  });
  S.querySelectorAll("[data-tint]").forEach(b => b.onclick = () => { if (!steady()) return; A.tint = b.dataset.tint; save(); applyTint(); render(); });
  S.querySelectorAll("[data-stem],[data-sstem]").forEach(b => b.addEventListener("pointerdown", e => e.preventDefault()));
  S.querySelectorAll("[data-stem]").forEach(b => b.onclick = () => { if (!steady()) return; const q = ALLQ.find(x => x.id === b.dataset.stem); caretInsert(q.id, q.stems[+b.dataset.k]); });
  S.querySelectorAll("[data-sstem]").forEach(b => b.onclick = () => {
    if (!steady()) return; const k = b.dataset.sstem;
    if (k === "answer") return caretInsert("para", CFG.answerStems[+b.dataset.k]);
    caretInsert("para", stemsFor(k)[+b.dataset.k]);
  });
  S.querySelectorAll("[data-undo]").forEach(b => {
    b.addEventListener("pointerdown", e => e.preventDefault());
    b.onclick = () => {
      if (!steady()) return;
      const key = b.dataset.undo, ta = document.querySelector('textarea[data-key="' + key + '"]');
      if (!ta || !undo[key] || !undo[key].length) return;
      ta.value = undo[key].pop(); A.txt[key] = ta.value; save(); noteFor(key); drawStrip(); ta.focus();
    };
  });
  /* checking an answer opens the model in place, with no re-render, so the video keeps its place */
  S.querySelectorAll("[data-check]").forEach(b => b.onclick = () => { if (!steady()) return; A.chk[b.dataset.check] = true; save(); const k = $("k_" + b.dataset.check); if (k) k.hidden = false; drawStrip(); });
  S.querySelectorAll("[data-mk]").forEach(b => b.onclick = () => {
    if (!steady()) return; const id = b.dataset.mk; A.mk[id] = +b.dataset.v; save();
    S.querySelectorAll('[data-mk="' + id + '"]').forEach(x => x.setAttribute("aria-pressed", +x.dataset.v === A.mk[id]));
  });
  S.querySelectorAll("[data-gostep]").forEach(b => b.onclick = () => { if (!steady()) return; go(STEPS.findIndex(x => x.id === b.dataset.gostep)); });
  S.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => { if (!steady()) return; A.src = b.dataset.pick; save(); render(); });
  S.querySelectorAll("[data-unpick]").forEach(b => b.onclick = () => { if (!steady() || A.sa.phase === "check") return; A.src = ""; save(); render(); });
  const tb = $("toBump"); if (tb) tb.onclick = () => { if (!steady() || wc(A.txt.para) < 30) return; if (!A.sa.d1) A.sa.d1 = A.txt.para; save(); go(STEPS.findIndex(x => x.id === "bump")); };
  S.querySelectorAll("[data-bview]").forEach(b => b.onclick = () => { if (!steady()) return; const v = b.dataset.bview; A.bview = Object.assign(A.bview || {}, { [STEPS[A.step].id]: v }); save();
    S.querySelectorAll("[data-bview]").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.bview === v))); S.querySelectorAll(".bpane").forEach(p => p.hidden = p.dataset.pane !== v); });
  const wf = $("wallF"); if (wf && wf.dataset.open === "1") { const openUp = () => { try { wf.contentWindow.postMessage({ y7hTeacher: true }, "*"); } catch (e) {} }; wf.addEventListener("load", openUp); openUp(); }
  const fin = $("finBtn"); if (fin) fin.onclick = () => { if (!steady()) return; A.sa.fin = true; A.sa.finAt = Date.now(); save(); go(STEPS.findIndex(x => x.id === "hand")); };
  const sc = $("startCheck"); if (sc) sc.onclick = () => { if (!steady() || wc(A.txt.para) < 30 || (PICK && !curSource())) return; A.sa.orig = A.txt.para || ""; A.sa.d1 = A.sa.d1 || A.sa.orig; A.sa.phase = "check"; A.sa.lvl = 5; A.sa.done = false; A.sa.checkedAt = Date.now(); SEL = null; NOTYET = null; SAMSG = ""; save(); go(STEPS.findIndex(x => x.id === "check")); };
  S.querySelectorAll("[data-selsent]").forEach(b => b.onclick = () => {
    if (!SEL) { SAMSG = "Tap a word first, then press Select the sentence."; render(); return; }
    const [x, y] = sentenceBounds(SEL.a, SEL.b); SEL = { a: x, b: y, open: false }; SAMSG = ""; refreshSel();
  });
  S.querySelectorAll("[data-selall]").forEach(b => b.onclick = () => { SEL = { a: 0, b: Math.max(0, aWords().length - 1), open: false }; SAMSG = ""; refreshSel(); });
  S.querySelectorAll("[data-selclear]").forEach(b => b.onclick = () => { SEL = null; SAMSG = ""; window.getSelection().removeAllRanges(); refreshSel(); });
  S.querySelectorAll("#ans [data-w]").forEach(el => {
    el.onmousedown = e => { if (e.button !== 0) return; e.preventDefault(); window.getSelection().removeAllRanges(); DRAG = { s: +el.dataset.w, moved: false }; };
    el.onclick = () => { if (SUPPRESS) { SUPPRESS = false; return; } if (String(window.getSelection()).trim()) return; tapWord(+el.dataset.w); };
    el.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tapWord(+el.dataset.w); } };
  });
  S.querySelectorAll("[data-mark]").forEach(b => b.onclick = () => {
    if (!steady()) return;
    if (!SEL) { SAMSG = "Tap the words in your answer first, then press Mark it."; render(); return; }
    A.sa.items[b.dataset.mark] = { s:"got", hl:[SEL.a, SEL.b], inAdded: SEL.b >= origCount(), at: Date.now() };
    SEL = null; SAMSG = ""; save(); render();
  });
  S.querySelectorAll("[data-notyet]").forEach(b => b.onclick = () => { if (!steady()) return; NOTYET = b.dataset.notyet; SAMSG = ""; render(); });
  S.querySelectorAll("[data-cancelnot]").forEach(b => b.onclick = () => { if (!steady()) return; NOTYET = null; SAMSG = ""; render(); });
  S.querySelectorAll("[data-skip]").forEach(b => b.onclick = () => { if (!steady()) return; A.sa.items[b.dataset.skip] = { s:"skip", at: Date.now() }; NOTYET = null; save(); render(); });
  S.querySelectorAll("[data-addgo]").forEach(b => b.onclick = () => {
    if (!steady()) return; const id = b.dataset.addgo, t = (A.txt["add_" + id] || "").trim();
    if (wc(t) < 3) { SAMSG = "Write at least 3 words, or choose Skip it."; render(); return; }
    const start = aWords().length; A.txt.para = (A.txt.para || "").trim() + " " + t;
    A.sa.items[id] = { s:"add", text:t, hl:[start, aWords().length - 1], at: Date.now() };
    delete A.txt["add_" + id]; NOTYET = null; SAMSG = ""; save(); render();
  });
  S.querySelectorAll("[data-undoitem]").forEach(b => b.onclick = () => { if (!steady()) return; delete A.sa.items[b.dataset.undoitem]; save(); render(); });
  S.querySelectorAll("[data-nextlvl]").forEach(b => b.onclick = () => { if (!steady()) return; if (A.sa.lvl < 9) A.sa.lvl++; else A.sa.done = true; NOTYET = null; SEL = null; SAMSG = ""; save(); render(); drawStrip(); });
  S.querySelectorAll("[data-prevlvl]").forEach(b => b.onclick = () => { if (!steady()) return; A.sa.lvl = Math.max(5, A.sa.lvl - 1); NOTYET = null; SEL = null; save(); render(); });
  S.querySelectorAll("[data-relevel]").forEach(b => b.onclick = () => { if (!steady()) return; A.sa.done = false; A.sa.lvl = 5; save(); render(); drawStrip(); });
  const pr = $("printBtn"); if (pr) pr.onclick = () => { graceUntil = Date.now() + 120000; buildPrint(); window.print(); graceUntil = Date.now() + 3000; };
  const copy = async t => { try { await navigator.clipboard.writeText(t); $("copied").textContent = "Copied."; } catch (e) { $("copied").textContent = "Copy did not work here. Use Print instead."; } };
  const cp = $("copyBtn"); if (cp) cp.onclick = () => copy(plainText());
  const rw = $("rowBtn"); if (rw) rw.onclick = () => copy(classRow());
}

/* ---------- the printed copy, the class row ---------- */
const mins = () => Math.round((A.secs || 0) / 60);
function buildPrint(){
  $("print").innerHTML = `
    <h1>Ancient China ${esc(CFG.id)} · ${esc(CFG.title)}</h1>
    <p><b>Name:</b> ${esc(A.name || "")} &nbsp; <b>Printed:</b> ${new Date().toLocaleDateString("en-AU")} &nbsp; <i>Done on the accessible online version.</i></p>
    <p><b>Supports used:</b> ${esc(supportsUsed())} &nbsp; <b>Time on the page:</b> about ${mins()} minutes</p>
    <h2>Stop and jot (my own marks: ${marksLine()})</h2>
    <table><tr><th>Question</th><th>My answer</th><th>Marks</th></tr>${ALLQ.map(q => `<tr><td>${esc(q.q)}</td><td>${esc(A.txt[q.id] || "")}</td><td>${A.mk[q.id] === undefined ? "" : A.mk[q.id] + " / " + q.m}</td></tr>`).join("")}</table>
    <h2>${esc(srcQ())}${PICK && curSource() ? " (" + esc(srcLabel()) + ")" : ""}</h2>${draftsHTML()}${A.sa.phase === "check" ? reportHTML() : `<div class="ans">${esc(A.txt.para || "(nothing written)")}</div><p>The check was not done.</p>`}
    <h2>Lesson log</h2><p>${FS ? `Left full screen or the page ${exits()} time${exits() === 1 ? "" : "s"}.` : "This browser has no full screen, so the lesson was not locked."}</p>
    ${exits() ? `<p>${logLines().map(esc).join("<br>")}</p>` : ""}
    <p style="font-size:9pt;color:#555">The marks and the levels are the student's own. Nothing on the page judged the writing.</p>`;
}
function plainText(){
  return ["Ancient China " + CFG.id + ": " + CFG.title, "Name: " + A.name, "Supports used: " + supportsUsed(), "Time on the page: about " + mins() + " minutes", "",
    "Stop and jot, my own marks " + marksLine()]
    .concat(ALLQ.map(q => q.q + "\n  " + (A.txt[q.id] || "(nothing written)") + "\n  Marks: " + (A.mk[q.id] === undefined ? "not marked" : A.mk[q.id] + " / " + q.m)))
    .concat(["", srcQ() + (PICK && curSource() ? " (" + srcLabel() + ")" : "")])
    .concat(A.sa.d1 ? ["First draft:", A.sa.d1] : []).concat(A.txt.final !== undefined ? ["Final answer, after Levels 7 to 10:", A.txt.final || "(nothing written)"] : [])
    .concat(["Answer as checked:", A.txt.para || "(nothing written)", ""])
    .concat(A.sa.phase === "check" ? ROWS.map(r => r[1] + ": first answer " + lvlText(rowLevel(r[0], false)) + "; with what I added " + lvlText(rowLevel(r[0], true))) : ["The check was not done."])
    .concat(A.sa.phase === "check" ? [""].concat(itemRows().map(({ L, it, st }) => "Level " + L + " | " + it.t + " | " + tagOf(st) + (st && st.hl ? " | highlighted: " + snippet(st) : ""))) : [])
    .concat(["Left full screen or the page: " + (FS ? exits() + " times" : "no full screen in this browser")]).concat(logLines()).join("\n");
}
/* One tab-separated row for a shared sheet. Columns: name, date, minutes on the page, my marks for each
   stop-and-jot question, their total, (when students choose, the source they chose), words in the source answer, for each rubric row the level the first
   answer reached and the level with additions (by the student's own ticks), items added, items skipped,
   times out of full screen, the answer as checked; then words in the first draft, words in the final answer, the
   first draft and the final answer (at the end, so older sheets keep their columns). It cannot tell you whether any of it is good. */
function classRow(){
  const clean = t => String(t || "").replace(/[\t\r\n]+/g, " ").trim();
  return [clean(A.name), new Date().toLocaleDateString("en-AU"), mins()].concat(ALLQ.map(q => A.mk[q.id] === undefined ? "" : A.mk[q.id]))
    .concat([jotMarks()]).concat(PICK ? [A.src || ""] : []).concat([wc(A.txt.para)]).concat(ROWS.flatMap(r => A.sa.phase === "check" ? [rowLevel(r[0], false) || "<5", rowLevel(r[0], true) || "<5"] : ["", ""]))
    .concat([Object.values(A.sa.items).filter(x => x.s === "add").length, Object.values(A.sa.items).filter(x => x.s === "skip").length, FS ? exits() : "no lock", clean(A.txt.para), wc(A.sa.d1), A.txt.final === undefined ? "" : wc(A.txt.final), clean(A.sa.d1), clean(A.txt.final)]).join("\t");
}

$("readPage").onclick = () => { if (!steady()) return; if (reading) stopReading(); else readEls(readPageEls()); };
A.sup = Object.assign({ big:false, read:false, mic:false }, A.sup); A.used = A.used || {}; A.chk = A.chk || {}; A.mk = A.mk || {};
if (typeof SUPPORT_NAMES === "object") SUPPORT_NAMES.short = "Short reading version";
setZoom(A.zoom); applyTint(); applySupports(); setReadUI();
render();
if (A.sup.mic && SR) openMic();
if (A.step !== 0 && FS && !document.fullscreenElement) { $("lockH").textContent = "Back to the lesson"; $("lock").hidden = false; }
