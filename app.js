(function(){
"use strict";
var DTE = new Date(2027,2,7);
var KEY = "dte-estudio-v1";
var DEF = {srs:{},log:{},stats:{},settings:{rate:0.95,newPerDay:12,mode:"prod",voice_ja:"",voice_en:"",theme:"system",palette:"clasica",customA:"#c8402f",customB:"#24407a",furi:false,gLvl:"N5",rLvl:"N5",rId:"",goalMin:150,romaji:true,viaFuri:true,navOpen:{}},readDone:{},keigo:{},lessons:{},sims:{},notes:{script:"",talkMin:15},timerStart:0};
var S;
try { S = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch(e) { S = {}; }
Object.keys(DEF).forEach(function(k){ if (S[k] === undefined) S[k] = JSON.parse(JSON.stringify(DEF[k])); });
Object.keys(DEF.settings).forEach(function(k){ if (S.settings[k] === undefined) S.settings[k] = DEF.settings[k]; });
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) {} }

// ---------- Apariencia: tema y paleta ----------
// l = colores en tema claro, d = en tema oscuro: [acento principal, acento secundario]
var PALETTES = {
  clasica:{n:"Clásica", l:["#c8402f","#24407a"], d:["#e2604e","#7ea0e6"]},
  oceano:{n:"Océano", l:["#0b7a83","#1f5f99"], d:["#3cc2cc","#79a9e8"]},
  bosque:{n:"Bosque", l:["#b5601a","#2e6b4e"], d:["#e39a55","#6cc29a"]},
  sakura:{n:"Sakura", l:["#c2185b","#6a3d9a"], d:["#f06292","#b39ddb"]},
  grafito:{n:"Grafito", l:["#d24a0f","#3b4a56"], d:["#ff8a50","#a9bccb"]}
};
var darkMQ = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
function isDark(){ var t = S.settings.theme; return t === "dark" || (t !== "light" && !!(darkMQ && darkMQ.matches)); }
function themeColors(){ var st = S.settings; if (st.palette === "custom") return [st.customA, st.customB]; var p = PALETTES[st.palette] || PALETTES.clasica; return isDark() ? p.d : p.l; }
function applyTheme(){
  var root = document.documentElement, t = S.settings.theme;
  if (t === "light" || t === "dark") root.setAttribute("data-theme", t); else root.removeAttribute("data-theme");
  var c = themeColors(); root.style.setProperty("--accent", c[0]); root.style.setProperty("--accent2", c[1]);
}
if (darkMQ){ var onMQ = function(){ if (S.settings.theme === "system") applyTheme(); }; if (darkMQ.addEventListener) darkMQ.addEventListener("change", onMQ); else if (darkMQ.addListener) darkMQ.addListener(onMQ); }
applyTheme();

var $ = function(s, el){ return (el || document).querySelector(s); };
var $$ = function(s, el){ return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]; }); }
function pad(n){ return String(n).padStart(2,"0"); }
function dkey(d){ d = d || new Date(); return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate()); }
function day(k){ k = k || dkey(); if (!S.log[k]) S.log[k] = {min:0,done:{},nw:{}}; return S.log[k]; }
function toast(t){ var el = $("#toast"); el.textContent = t; el.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(function(){ el.classList.remove("show"); }, 1800); }
function rng(seed){ var a = 0; for (var i=0;i<seed.length;i++) a = (a*31 + seed.charCodeAt(i)) >>> 0; return function(){ a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function shuffle(arr, r){ r = r || Math.random; var a = arr.slice(); for (var i=a.length-1;i>0;i--){ var j = Math.floor(r()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function fmt(s){ s = Math.max(0, Math.round(s)); return Math.floor(s/60)+":"+pad(s%60); }
function rec(area, ok, n){ var st = S.stats[area] || (S.stats[area] = {q:0,ok:0}); st.q += n; st.ok += ok; save(); }
function norm(s){ return String(s).replace(/[\s　、。，．,.!！?？「」]/g,"").replace(/[Ａ-Ｚａ-ｚ０-９]/g, function(c){ return String.fromCharCode(c.charCodeAt(0)-0xFEE0); }); }

// ---------- Voz ----------
var voices = [];
function loadVoices(){ voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; }
if (window.speechSynthesis){ loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function pickVoice(lang){ var two = lang.slice(0,2), pref = S.settings["voice_"+two]; var list = voices.filter(function(v){ return v.lang.toLowerCase().replace("_","-").indexOf(two) === 0; }); return list.find(function(v){ return v.name === pref; }) || list[0]; }
function speak(t, lang, rate){
  if (!window.speechSynthesis){ toast("Este navegador no tiene voz sintética"); return; }
  var u = new SpeechSynthesisUtterance(String(t).replace(/[〜＿]/g,"").replace(/\n/g,"。"));
  u.lang = lang; var v = pickVoice(lang); if (v) u.voice = v; else if (lang === "ja-JP") toast("No hay voz japonesa instalada (ver Progreso → Ajustes)");
  u.rate = rate || S.settings.rate; speechSynthesis.cancel(); speechSynthesis.speak(u);
}
function sayBtn(t, lang, label){ return '<button class="say" data-say="'+esc(t)+'" data-lang="'+(lang||"ja-JP")+'">'+(label||"▶")+'</button>'; }
document.addEventListener("click", function(e){ var b = e.target.closest(".say"); if (b){ speak(b.dataset.say, b.dataset.lang, b.dataset.rate ? +b.dataset.rate : null); } });
function beep(){ try { var c = new (window.AudioContext||window.webkitAudioContext)(), o = c.createOscillator(), g = c.createGain(); o.connect(g); g.connect(c.destination); o.frequency.value = 880; g.gain.value = .15; o.start(); setTimeout(function(){ o.stop(); c.close(); }, 450); } catch(e){} }

// ---------- Temporizadores y grabadora ----------
var live = [];
function every(fn, ms){ var id = setInterval(fn, ms); live.push(id); return id; }
function countdown(el, secs){
  var left = secs, id = null;
  el.innerHTML = '<span class="big t">'+fmt(secs)+'</span> <button class="btn go">Iniciar</button> <button class="btn ghost rs">Reiniciar</button>';
  var t = $(".t", el), go = $(".go", el);
  go.onclick = function(){ if (id){ clearInterval(id); id = null; go.textContent = "Continuar"; return; } go.textContent = "Pausar"; id = every(function(){ left--; t.textContent = fmt(left); if (left <= 0){ clearInterval(id); id = null; go.textContent = "Iniciar"; beep(); toast("¡Tiempo!"); } }, 1000); };
  $(".rs", el).onclick = function(){ clearInterval(id); id = null; left = secs; t.textContent = fmt(left); go.textContent = "Iniciar"; };
}
function stopwatch(el, targetMin){
  var start = 0, acc = 0, id = null;
  el.innerHTML = '<span class="big t">0:00</span> <span class="muted small">objetivo '+targetMin+' min</span> <button class="btn go">Iniciar</button> <button class="btn ghost rs">Reiniciar</button>';
  var t = $(".t", el), go = $(".go", el);
  function cur(){ return acc + (start ? (Date.now()-start)/1000 : 0); }
  go.onclick = function(){ if (start){ acc = cur(); start = 0; clearInterval(id); go.textContent = "Continuar"; return; } start = Date.now(); go.textContent = "Pausar"; id = every(function(){ var s = cur(); t.textContent = fmt(s); t.style.color = s > targetMin*60 ? "var(--bad)" : ""; }, 500); };
  $(".rs", el).onclick = function(){ clearInterval(id); start = 0; acc = 0; t.textContent = "0:00"; t.style.color=""; go.textContent = "Iniciar"; };
}
function recorder(el){
  el.innerHTML = '<button class="btn ghost rec">● Grabarme</button> <audio controls class="hide"></audio> <span class="muted small msg"></span>';
  var b = $(".rec", el), au = $("audio", el), msg = $(".msg", el), mr = null, chunks = [];
  b.onclick = function(){
    if (mr && mr.state === "recording"){ mr.stop(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder){ msg.textContent = "Grabación no disponible en este navegador."; return; }
    navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){
      mr = new MediaRecorder(st); chunks = [];
      mr.ondataavailable = function(e){ chunks.push(e.data); };
      mr.onstop = function(){ st.getTracks().forEach(function(t){ t.stop(); }); au.src = URL.createObjectURL(new Blob(chunks, {type: mr.mimeType})); au.classList.remove("hide"); b.textContent = "● Grabar de nuevo"; b.classList.remove("on"); };
      mr.start(); b.textContent = "■ Detener"; b.classList.add("on"); msg.textContent = "";
    }).catch(function(){ msg.textContent = "No se pudo usar el micrófono. Permítelo en el navegador o abre la app con iniciar.bat."; });
  };
}

// ---------- Sesión de estudio (cronómetro global) ----------
function sessionTick(){
  var d = day(), running = !!S.timerStart, extra = running ? (Date.now()-S.timerStart)/60000 : 0;
  $("#tmin").textContent = Math.floor(d.min + extra) + " min hoy";
  $("#tbtn").textContent = running ? "Pausar sesión" : "Iniciar sesión";
  $("#tbtn").classList.toggle("on", running);
  if (window.updateSide) updateSide();
}
$("#tbtn").onclick = function(){
  if (S.timerStart){ var m = (Date.now()-S.timerStart)/60000; day(dkey(new Date(S.timerStart))).min += Math.min(m, 240); S.timerStart = 0; toast("Sesión guardada"); }
  else { S.timerStart = Date.now(); toast("¡A estudiar! がんばって"); }
  save(); sessionTick();
};
setInterval(sessionTick, 15000);

// ---------- Repaso espaciado ----------
var DECKS = {
  "ja-vocab":{name:"Vocabulario técnico",lang:"ja-JP",cards:JA.vocab.map(function(v,i){ return {id:"jv"+i, jp:v[0], read:v[1], es:v[2]}; })},
  "ja-frases":{name:"Frases de networking",lang:"ja-JP",cards:JA.phrases.map(function(p,i){ return {id:"jp"+i, jp:p[1], es:p[2], tag:p[0]}; })},
  "ja-keigo":{name:"Verbos keigo",lang:"ja-JP",cards:JA.verbs.map(function(v,i){ return {id:"jk"+i, jp:"尊敬語: "+v[1]+"\n謙譲語: "+v[2], es:"Formas keigo de 「"+v[0]+"」", note:v[3]}; })},
  "en-vocab":{name:"Academic vocabulary",lang:"en-US",cards:EN.vocab.map(function(v,i){ return {id:"ev"+i, jp:v[0], es:v[1], ex:v[2]}; })}
};
// Mazos de vocabulario JLPT por nivel (data-vocab.js)
["N5","N4","N3","N2","N1"].forEach(function(l){ if (window.VOCAB && VOCAB[l]) DECKS["jlpt-"+l.toLowerCase()] = {name:"Vocabulario "+l, lang:"ja-JP", cards:VOCAB[l].map(function(w,i){ var p = w.split("|"); return p[3] ? null : {id:"v"+l+"-"+i, jp:p[0], read:p[1] === p[0] ? "" : p[1], es:p[2]}; }).filter(Boolean)}; });
function srsRate(id, q){
  var c = S.srs[id] || {ef:2.5, iv:0, reps:0, due:0}, now = Date.now();
  if (q === 0){ c.reps = 0; c.iv = 0; c.due = now + 10*60000; c.ef = Math.max(1.3, c.ef - .2); }
  else {
    c.reps++;
    if (c.reps === 1) c.iv = q === 3 ? 3 : 1;
    else if (c.reps === 2) c.iv = q === 1 ? 2 : (q === 3 ? 6 : 4);
    else c.iv = Math.max(c.iv+1, Math.round(c.iv * (q === 1 ? 1.2 : q === 2 ? c.ef : c.ef*1.3)));
    c.ef = Math.max(1.3, c.ef + (q === 3 ? .15 : q === 1 ? -.15 : 0));
    var dd = new Date(); dd.setDate(dd.getDate()+c.iv); dd.setHours(4,0,0,0); c.due = dd.getTime();
  }
  S.srs[id] = c; save();
}
function deckInfo(id){ var now = Date.now(), d = DECKS[id], n = 0, due = 0, lr = 0; d.cards.forEach(function(c){ var s = S.srs[c.id]; if (!s) n++; else if (s.due <= now) due++; else lr++; }); return {nuevo:n, due:due, aprendidas:lr}; }
function buildQueue(id){
  var d = DECKS[id], now = Date.now(), nw = day().nw;
  var due = shuffle(d.cards.filter(function(c){ return S.srs[c.id] && S.srs[c.id].due <= now; }));
  var room = Math.max(0, S.settings.newPerDay - (nw[id] || 0));
  return due.concat(d.cards.filter(function(c){ return !S.srs[c.id]; }).slice(0, room));
}

// ---------- Quiz genérico ----------
// st (opcional) guarda {i, ok}: si viene de S, el avance se conserva al salir y volver. end() se llama al terminar.
function quiz(el, items, area, done, st, end){
  st = st || {i:0, ok:0};
  function show(){
    if (st.i >= items.length){
      if (!st.done){ st.done = 1; rec(area, st.ok, items.length); if (end) end(st.ok, items.length); }
      el.innerHTML = '<div class="card"><div class="big">'+st.ok+' / '+items.length+'</div><p class="muted">'+(st.ok === items.length ? "¡Perfecto! 完璧！" : st.ok >= items.length*.7 ? "Muy bien. Repasa los fallos mañana." : "Vuelve a intentarlo: la repetición es la clave.")+'</p><button class="btn again">Otra ronda</button></div>';
      $(".again", el).onclick = function(){ if (done) done(); else { st.i = 0; st.ok = 0; st.done = 0; items = shuffle(items); save(); show(); } };
      return;
    }
    var it = items[st.i];
    el.innerHTML = '<div class="card"><div class="muted small">'+(st.i+1)+' / '+items.length+'</div><div class="q">'+it.q+'</div><div class="opts">'+it.o.map(function(o,k){ return '<button class="opt" data-k="'+k+'">'+esc(o)+'</button>'; }).join("")+'</div><div class="fb"></div></div>';
    $$(".opt", el).forEach(function(b){ b.onclick = function(){
      var k = +b.dataset.k; $$(".opt", el).forEach(function(x,j){ x.disabled = true; if (j === it.a) x.classList.add("right"); else if (j === k) x.classList.add("wrong"); });
      var good = k === it.a;
      $(".fb", el).innerHTML = (good ? '<b class="good">¡Correcto!</b> ' : '<b class="bad">No exactamente.</b> ') + (it.e || "") + '<div class="row"><button class="btn nx">Siguiente →</button></div>';
      $(".nx", el).onclick = function(){ if (good) st.ok++; st.i++; save(); show(); };
    }; });
  }
  show();
}

// ---------- Japonés con furigana: 漢字{かんじ} y [parte clave] ----------
var GL = ["N5","N4","N3","N2","N1"];
function gram(l){ return (window.GRAM && window.GRAM[l]) || []; }
function gramById(id){ for (var i=0;i<GL.length;i++){ var g = gram(GL[i]); for (var j=0;j<g.length;j++) if (g[j].id === id) return {g:g[j], lvl:GL[i]}; } return null; }
function plainJa(s){ return String(s).replace(/\{[^}]*\}/g,"").replace(/[\[\]]/g,""); }
function jaHtml(s){ return rubyHtml(s).replace(/\[/g,'<b class="gk">').replace(/\]/g,'</b>'); }
function structHtml(s){ return jaHtml(s); }
function mixOpts(o, a){ var idx = shuffle(o.map(function(_,k){ return k; })); return {o:idx.map(function(k){ return o[k]; }), a:idx.indexOf(a)}; }
function readCount(g){ var n = 0; (g.r||[]).forEach(function(_,k){ if (S.readDone[g.id+"-"+k]) n++; }); return n; }

// ---------- Plan nocturno ----------
var FOCUS = [
  {n:"Domingo · repaso ligero", a:["Repaso ligero de la semana (tarjetas)","#ja-vocab"], b:["Lectura N2 a tu ritmo (Sō-matome N2 読解)","#rec-libros"], c:"#en-vocab"},
  {n:"Lunes · keigo", a:["Keigo: transformar 10 frases","#ja-keigo"], b:["Simulación: tarjetas y presentación personal","#ja-rol"], c:"#en-pres"},
  {n:"Martes · gramática", a:["Gramática: siguiente lección de tu nivel","#ja-lect"], b:["Libro: Shin Kanzen Master N3, una unidad","#rec-libros"], c:"#en-qa"},
  {n:"Miércoles · vocabulario técnico", a:["Tarjetas nuevas de vocabulario técnico","#ja-vocab"], b:["Lección del día: estudio, práctica y lectura","#ja-lect"], c:"#en-vocab"},
  {n:"Jueves · keigo y preguntas", a:["Keigo: detectar errores","#ja-keigo"], b:["Simulación: preguntas tras tu charla","#ja-rol"], c:"#en-qa"},
  {n:"Viernes · pronunciación", a:["Pronunciación: 特殊拍 y shadowing","#ja-pron"], b:["Simulación: recepción y correo de seguimiento","#ja-rol"], c:"#en-err"},
  {n:"Sábado · ensayo", a:["Ensayo completo de tu presentación (inglés)","#en-pres"], b:["Autopresentación en japonés grabada (2 min)","#ja-frases"], c:"#en-pron"}
];
function phase(d){ var k = dkey(d); if (k <= "2026-12-31") return "Fase 1 · Fundamentos"; if (k <= "2027-01-31") return "Fase 2 · Vocabulario y simulación"; if (k <= "2027-03-06") return "Fase 3 · Ensayo final"; return "¡DTE en Yokohama!"; }
function blocks(d){ var f = FOCUS[d.getDay()]; return [
  ["b1","21:00–21:10","Calentamiento: shadowing de 5 frases de networking","#ja-frases"],
  ["b2","21:10–21:35","Repaso espaciado: tarjetas pendientes de japonés","#ja-vocab"],
  ["b3","21:35–22:00",f.a[0],f.a[1]],
  ["p1","22:00–22:10","Pausa: agua, estiramientos, nada de pantallas",""],
  ["b4","22:10–22:50",f.b[0],f.b[1]],
  ["p2","22:50–23:00","Pausa",""],
  ["b5","23:00–23:20","Inglés: frases de presentación y Q&A",f.c],
  ["b6","23:20–23:40","Inglés: speaking cronometrado con grabación","#en-speak"],
  ["b7","23:40–23:50","Cierre: anota dudas y detén el cronómetro","#progreso"]
]; }
function active(l){ return l && (l.min >= 1 || Object.keys(l.done).length > 0); }
function streak(){ var n = 0, d = new Date(); if (!active(S.log[dkey(d)])) d.setDate(d.getDate()-1); while (active(S.log[dkey(d)])){ n++; d.setDate(d.getDate()-1); } return n; }
var V = {};

// ---------- Vistas: Hoy y japonés ----------
V["hoy"] = function(el){
  var now = new Date(), d = day(), left = Math.ceil((DTE - new Date(now.getFullYear(),now.getMonth(),now.getDate()))/864e5), f = FOCUS[now.getDay()], r = rng(dkey());
  var dr = JA.drills[Math.floor(r()*JA.drills.length)], gl = S.settings.gLvl || "N5", gg = gEntries(gl), g = gg[Math.floor(r()*gg.length)], hq = EN.hard[Math.floor(r()*EN.hard.length)];
  var due = Object.keys(DECKS).reduce(function(a,k){ return a + deckInfo(k).due; }, 0);
  el.innerHTML =
   '<div class="card hero"><div class="muted">'+now.toLocaleDateString("es-CO",{weekday:"long",day:"numeric",month:"long"})+' · '+phase(now)+'</div><div class="big">'+(left > 0 ? "Faltan "+left+" días" : "¡Es la semana de DTE!")+'</div><div>para DTE en Yokohama (7 de marzo de 2027). Enfoque de hoy: <b>'+f.n+'</b></div></div>'+
   '<div class="grid"><div class="stat"><span class="muted small">Racha</span><b>'+streak()+' días</b></div><div class="stat"><span class="muted small">Minutos hoy</span><b>'+Math.floor(d.min)+'</b></div><div class="stat"><span class="muted small">Tarjetas pendientes</span><b>'+due+'</b></div></div>'+
   '<div class="card"><h3 style="margin-top:0">Plan de esta noche (21:00 – 23:50)</h3><div id="blocks"></div><p class="muted small">Pulsa «Iniciar sesión» arriba al empezar y páusalo al terminar para registrar tus minutos.</p></div>'+
   '<div class="card"><h3 style="margin-top:0">Reto rápido del día</h3>'+
   '<p><span class="pill">Keigo</span> <span class="jp">'+esc(dr.s)+'</span><br><span class="muted small">'+esc(dr.c)+'</span></p><details><summary>Ver respuesta</summary><p class="jp">'+esc(dr.a[0])+sayBtn(dr.a[0])+'</p><p class="muted">'+esc(dr.e)+'</p></details>'+
   (g ? '<p><span class="pill">Gramática '+gl+'</span> <b class="jp">'+esc(g.p)+'</b> — '+esc(g.m)+'<br><span class="jp'+(S.settings.furi?"":" nofuri")+'">'+jaHtml(g.x)+'</span>'+sayBtn(plainJa(g.x))+'<br><span class="muted small">'+esc(g.t)+'</span></p>' : '')+
   '<p><span class="pill">Q&amp;A</span> Responde en voz alta en 45 s: <b>'+esc(hq)+'</b>'+sayBtn(hq,"en-US")+'</p><div id="cd"></div></div>';
  $("#blocks").innerHTML = blocks(now).map(function(b){ var p = b[0][0] === "p", on = !!d.done[b[0]]; return '<div class="block'+(p?" pause":"")+(on?" done":"")+'">'+(p ? '<span style="width:20px"></span>' : '<input type="checkbox" data-b="'+b[0]+'"'+(on?" checked":"")+'>')+'<span class="h">'+b[1]+'</span><span class="d">'+esc(b[2])+'</span>'+(b[3] ? '<a class="btn ghost" href="'+b[3]+'">Ir</a>' : "")+'</div>'; }).join("");
  $$("#blocks input").forEach(function(c){ c.onchange = function(){ if (c.checked) d.done[c.dataset.b] = 1; else delete d.done[c.dataset.b]; save(); c.closest(".block").classList.toggle("done", c.checked); updateSide(); }; });
  countdown($("#cd"), 45);
};

V["ja-keigo"] = function(el){
  var K = S.keigo || (S.keigo = {});
  el.innerHTML = '<div class="chips"><button class="chip" data-t="tr">Transformar</button><button class="chip" data-t="er">Detectar errores</button><button class="chip" data-t="tb">Tabla de verbos</button></div><p class="muted small">Tu avance en «Transformar» y «Detectar errores» se guarda: puedes salir y seguir después donde ibas.</p><div id="kz"></div>';
  var z = $("#kz");
  function tab(t){ K.tab = t; save(); $$(".chips .chip", el).forEach(function(c){ c.classList.toggle("on", c.dataset.t === t); }); if (t === "tb") table(); else if (t === "er") errors(); else drill(); }
  $$(".chips .chip", el).forEach(function(c){ c.onclick = function(){ tab(c.dataset.t); }; });
  function table(){ z.innerHTML = '<div class="card"><table><tr><th>Verbo</th><th>尊敬語 (el otro)</th><th>謙譲語 (yo)</th><th>Nota</th></tr>'+JA.verbs.map(function(v){ return '<tr><td class="jp">'+esc(v[0])+'</td><td class="jp">'+esc(v[1])+sayBtn(v[1].split(" / ")[0])+'</td><td class="jp">'+esc(v[2])+sayBtn(v[2].split(" / ")[0])+'</td><td class="small">'+esc(v[3])+'</td></tr>'; }).join("")+'</table></div>'; }
  function order(n, r){ var a = []; for (var k=0;k<n;k++) a.push(k); return shuffle(a, r); }
  function errors(fresh){
    var st = K.er;
    if (fresh || !st || !st.ids || st.ids.some(function(k){ return !JA.errors[k]; })) st = K.er = {ids:order(JA.errors.length), i:0, ok:0};
    save();
    quiz(z, st.ids.map(function(k){ var x = JA.errors[k]; return {q:esc(x.q), o:x.o, a:x.a, e:esc(x.e)}; }), "keigo-err", function(){ errors(true); }, st);
  }
  function drill(){
    var st = K.tr;
    if (!st || !st.ids || st.ids.some(function(k){ return !JA.drills[k]; }) || (st.i >= st.ids.length && st.date !== dkey())) st = K.tr = {ids:order(JA.drills.length, rng(dkey()+"k")).slice(0,10), i:0, ok:0, date:dkey()};
    save();
    function fresh(){ st = K.tr = {ids:order(JA.drills.length).slice(0,10), i:0, ok:0, date:dkey()}; save(); show(); }
    function show(){
      var n = st.ids.length;
      if (st.i >= n){ if (!st.done){ st.done = 1; rec("keigo-tr", st.ok, n); } z.innerHTML = '<div class="card"><div class="big">'+st.ok+' / '+n+'</div><button class="btn r">Otra tanda (aleatoria)</button></div>'; $(".r", z).onclick = fresh; return; }
      var it = JA.drills[st.ids[st.i]];
      z.innerHTML = '<div class="card"><div class="muted small">'+(st.i+1)+' / '+n+' · '+esc(it.c)+' · '+st.ok+' correctas hasta ahora</div><p class="jp big">'+esc(it.s)+'</p><input type="text" id="ans" placeholder="Escribe la versión en keigo (usa el teclado japonés)" autocomplete="off"><div class="row"><button class="btn ck">Comprobar</button><button class="btn ghost sh">No sé, mostrar</button><button class="btn ghost rs" title="Descarta el avance de esta tanda">Empezar tanda nueva</button></div><div class="fb"></div></div>';
      var inp = $("#ans", z); inp.focus();
      function reveal(user){
        var good = !!user && it.a.some(function(a){ return norm(a) === norm(user); });
        $(".fb", z).innerHTML = (good ? '<b class="good">¡Exacto!</b>' : (user ? '<b class="bad">No coincide con las respuestas guardadas.</b> Si tu versión es equivalente, márcala como correcta.' : '')) +
          '<p>'+it.a.map(function(a){ return '<span class="jp">'+esc(a)+'</span>'+sayBtn(a); }).join("<br>")+'</p><p class="muted">'+esc(it.e)+'</p><div class="row">'+(good ? '<button class="btn nx" data-ok="1">Siguiente →</button>' : '<button class="btn nx" data-ok="1">La tenía bien</button><button class="btn ghost nx" data-ok="0">Fallé, siguiente</button>')+'</div>';
        $$(".nx", z).forEach(function(b){ b.onclick = function(){ if (b.dataset.ok === "1") st.ok++; st.i++; save(); show(); }; });
      }
      $(".ck", z).onclick = function(){ reveal(inp.value.trim()); };
      inp.onkeydown = function(e){ if (e.key === "Enter" && !e.isComposing) reveal(inp.value.trim()); };
      $(".sh", z).onclick = function(){ reveal(""); };
      $(".rs", z).onclick = function(){ if (confirm("¿Descartar el avance de esta tanda y empezar otra?")) fresh(); };
    }
    show();
  }
  tab(K.tab || (new Date().getDay() === 4 ? "er" : "tr"));
};

V["ja-frases"] = function(el){
  var cats = []; JA.phrases.forEach(function(p){ if (cats.indexOf(p[0]) < 0) cats.push(p[0]); });
  var cur = "Todas", practice = false;
  el.innerHTML = '<div class="card"><b>Cómo usarlo:</b> escucha (▶), repite en voz alta imitando el ritmo (shadowing), y luego activa el modo práctica: ves el español y dices el japonés antes de revelarlo. Los sábados, grábate haciendo tu autopresentación completa.<div class="row"><label><input type="checkbox" id="pm"> Modo práctica (español → japonés)</label></div><div class="row" id="rc"></div></div><div class="chips" id="fc"></div><div id="fl"></div>';
  recorder($("#rc"));
  function draw(){
    $("#fc").innerHTML = ["Todas"].concat(cats).map(function(c){ return '<button class="chip'+(c===cur?" on":"")+'" data-c="'+esc(c)+'">'+esc(c)+'</button>'; }).join("");
    $$("#fc .chip").forEach(function(b){ b.onclick = function(){ cur = b.dataset.c; draw(); }; });
    $("#fl").innerHTML = JA.phrases.filter(function(p){ return cur === "Todas" || p[0] === cur; }).map(function(p){
      return '<div class="card">'+(practice ? '<div>'+esc(p[2])+'</div><details><summary>Revelar japonés</summary><div class="jp">'+esc(p[1])+'</div></details>' : '<div class="jp">'+esc(p[1])+'</div><div class="muted small">'+esc(p[2])+'</div>')+'<div class="row">'+sayBtn(p[1],"ja-JP","▶ Normal")+'<button class="say" data-say="'+esc(p[1])+'" data-lang="ja-JP" data-rate="0.7">▶ Lento</button></div></div>';
    }).join("");
  }
  $("#pm").onchange = function(){ practice = this.checked; draw(); };
  draw();
};

function flashView(el, deckIds){
  var id = deckIds[0];
  el.innerHTML = '<div class="chips" id="dk"></div><div class="row"><label class="small"><input type="radio" name="md" value="prod"> Producir (desde el español)</label><label class="small"><input type="radio" name="md" value="rec"> Reconocer (hacia el español)</label></div><div id="fz"></div>';
  $$('input[name=md]', el).forEach(function(r){ r.checked = r.value === S.settings.mode; r.onchange = function(){ S.settings.mode = r.value; save(); start(); }; });
  function chips(){ $("#dk").innerHTML = deckIds.map(function(k){ var i = deckInfo(k); return '<button class="chip'+(k===id?" on":"")+'" data-k="'+k+'">'+esc(DECKS[k].name)+' · '+i.due+' pend. · '+i.nuevo+' sin ver</button>'; }).join(""); $$("#dk .chip").forEach(function(b){ b.onclick = function(){ id = b.dataset.k; start(); }; }); }
  var q = [];
  function start(){ chips(); q = buildQueue(id); next(); }
  function spoken(c){ return c.jp.split("\n")[0].replace(/^.*?: /,"").split(" / ")[0]; }
  function next(){
    var z = $("#fz"), d = DECKS[id], isJa = d.lang === "ja-JP";
    if (!q.length){ z.innerHTML = '<div class="card flash"><div class="big">お疲れさまでした</div><p class="muted">No quedan tarjetas para hoy en este mazo. Vuelve mañana o sube el límite de tarjetas nuevas en Ajustes.</p></div>'; chips(); return; }
    var c = q[0], prod = S.settings.mode === "prod";
    var front = prod ? '<div style="font-size:20px">'+esc(c.es)+'</div>' : '<div class="'+(isJa?"jp big":"big")+'" style="white-space:pre-line">'+esc(c.jp)+'</div>';
    var back = (prod ? '<div class="'+(isJa?"jp":"big")+' back">'+esc(c.jp)+'</div>' : '<div style="font-size:18px">'+esc(c.es)+'</div>')+(c.read ? '<div class="read">'+esc(c.read)+'</div>' : '')+(c.ex ? '<div class="muted small">'+esc(c.ex)+'</div>' : '')+(c.note ? '<div class="muted small">'+esc(c.note)+'</div>' : '')+'<div>'+sayBtn(spoken(c), d.lang)+(c.ex ? sayBtn(c.ex,"en-US","▶ ejemplo") : "")+'</div>';
    z.innerHTML = '<div class="card flash"><div class="muted small">Quedan '+q.length+'</div>'+front+'<div class="bk hide">'+back+'</div><div class="row"><button class="btn sh">Mostrar respuesta</button></div><div class="row rt hide"><button class="btn red" data-q="0">Otra vez</button><button class="btn ghost" data-q="1">Difícil</button><button class="btn" data-q="2">Bien</button><button class="btn ghost" data-q="3">Fácil</button></div></div>';
    $(".sh", z).onclick = function(){ $(".bk", z).classList.remove("hide"); $(".rt", z).classList.remove("hide"); this.classList.add("hide"); speak(spoken(c), d.lang); };
    $$(".rt button", z).forEach(function(b){ b.onclick = function(){ var r = +b.dataset.q; if (!S.srs[c.id]){ var nw = day().nw; nw[id] = (nw[id]||0)+1; } srsRate(c.id, r); q.shift(); if (r === 0) q.push(c); rec("srs-"+id, r>0?1:0, 1); next(); }; });
  }
  start();
}
V["ja-vocab"] = function(el){ flashView(el, ["ja-vocab","ja-frases","ja-keigo","jlpt-n5","jlpt-n4","jlpt-n3","jlpt-n2","jlpt-n1"]); };
V["en-vocab"] = function(el){ flashView(el, ["en-vocab"]); };

// ---------- Gramática completa (jlptsensei) y lecciones ----------
// Cada nivel tiene su lista completa ordenada por curva de aprendizaje (data-gl-nX.js) dividida en 20 lecciones.
var GCACHE = {};
function bounds(l, k){ var N = gList(l).length; return [Math.round(k*N/20), Math.round((k+1)*N/20)]; }
function gList(l){ return (window.GLIST && window.GLIST[l]) || []; }
function lessonOf(l, i){ for (var k=0;k<20;k++){ var b = bounds(l,k); if (i >= b[0] && i < b[1]) return k; } return 19; }
function gEntries(l){
  if (GCACHE[l]) return GCACHE[l];
  return (GCACHE[l] = gList(l).map(function(s, i){
    var p = s.split("|"), ref = (p[6]||"").replace("*",""), d = ref ? gramById(ref) : null, g = d ? d.g : null;
    return {i:i, lvl:l, id:l+"-"+i, p:p[0], m:p[1] || (g && g.m) || "", u:p[2] ? [p[2]] : (g ? g.u : []), f:p[3] || (g && g.f) || "", x:p[4] || (g && g.x) || "", t:p[5] || (g && g.t) || "", g:g, extra:/\*$/.test(p[6]||""), les:lessonOf(l, i)};
  }));
}
function lessonEntries(l, k){ var b = bounds(l, k); return gEntries(l).slice(b[0], b[1]); }
function lesState(l, k){ var a = S.lessons[l] || (S.lessons[l] = {}); return a[k] || (a[k] = {}); }
function lesDone(l, k){ return !!(S.lessons[l] && S.lessons[l][k] && S.lessons[l][k].done); }
function lesOpen(l, k){ return k === 0 || lesDone(l, k-1) || !!(S.settings.free && S.settings.free[l]); }
function lesCount(l){ var n = 0; for (var k=0;k<20;k++) if (lesDone(l,k)) n++; return n; }
function gExpl(e){ return '<b class="jp">'+esc(e.p)+'</b>: '+esc(e.m)+'.<br><span class="jp">'+jaHtml(e.x)+'</span>'+sayBtn(plainJa(e.x))+'<br><span class="muted small">'+esc(e.t)+'</span>'; }
function marksOf(x){ return (x.match(/\[[^\]]+\]/g) || []).map(function(s){ return plainJa(s); }); }
// Pregunta de completar: se oculta la parte clave del ejemplo; las opciones salen de otras estructuras del mismo nivel
function clozeItem(e){
  if (e.g && e.g.q && e.g.o){ var m = mixOpts(e.g.o, e.g.a); return {q:'<p class="jp big">'+esc(e.g.q)+'</p>', o:m.o, a:m.a, e:gExpl(e)}; }
  var mk = marksOf(e.x); if (!mk.length) return null;
  var ans = mk.join("…"), pool = shuffle(gEntries(e.lvl)), opts = [];
  [true, false].forEach(function(same){ pool.forEach(function(o){ if (opts.length >= 3 || o === e) return; var om = marksOf(o.x); if (!om.length || (same && om.length !== mk.length)) return; var s = om.join("…"); if (s !== ans && opts.indexOf(s) < 0) opts.push(s); }); });
  var o = shuffle([ans].concat(opts));
  return {q:'<p class="jp big">'+jaHtml(e.x.replace(/\[[^\]]+\]/g, "＿＿"))+'</p><p class="muted small">'+esc(e.t)+'</p>', o:o, a:o.indexOf(ans), e:gExpl(e)};
}
function gCard(e){
  return '<details class="card g-card"><summary><span class="muted small">'+(e.i+1)+'.</span> <span class="jp">'+esc(e.p)+'</span> <span class="pill">'+e.lvl+' · L'+(e.les+1)+'</span>'+(e.extra ? ' <span class="pill">extra</span>' : '')+' <span class="muted">'+esc(e.m)+'</span>'+(lesDone(e.lvl, e.les) ? ' <span class="good">✓</span>' : '')+'</summary>'+
    '<div class="g-sec"><h4>Usos</h4><ul>'+e.u.map(function(u){ return '<li>'+esc(u)+'</li>'; }).join("")+'</ul></div>'+
    '<div class="g-sec"><h4>Estructura básica</h4><p class="jp g-f">'+structHtml(e.f)+'</p></div>'+
    '<div class="g-sec"><h4>Ejemplo</h4><p class="jp g-x">'+jaHtml(e.x)+sayBtn(plainJa(e.x))+'</p><p class="muted">'+esc(e.t)+'</p></div>'+
    (e.g && e.g.r ? '<details class="g-sec"><summary class="small">Mini lecturas de práctica ('+e.g.r.length+')</summary>'+e.g.r.map(function(r){ return '<div class="g-mini"><b class="jp">'+esc(r.t)+'</b><p class="jp">'+jaHtml(r.f)+sayBtn(plainJa(r.f))+'</p><p class="muted small">'+esc(r.e)+'</p></div>'; }).join("")+'</details>' : '')+
    '<div class="row"><button class="btn ghost" data-les="'+e.lvl+':'+e.les+'">Ir a la lección '+(e.les+1)+' →</button><a class="btn ghost" target="_blank" href="https://jlptsensei.com/jlpt-'+e.lvl.toLowerCase()+'-grammar-list/">Lista '+e.lvl+' en jlptsensei</a></div></details>';
}
function goLesson(l, k){ if (!lesOpen(l, k)){ toast("Lección bloqueada: termina la anterior"); return; } S.settings.rLvl = l; S.settings.lesK = k; save(); if (location.hash === "#ja-lect") route(); else location.hash = "#ja-lect"; }

V["ja-gram"] = function(el){
  el.innerHTML = '<div class="chips" id="gv"></div><div class="row"><input type="text" id="g-find" placeholder="Buscar estructura o significado…" style="max-width:340px"><button class="btn qz">Quiz del día (8)</button><button class="btn ghost qa">Quiz aleatorio</button><label class="switch"><input type="checkbox" id="g-furi"'+(S.settings.furi?" checked":"")+'> Furigana</label></div><p class="muted small" id="g-info"></p><div id="gw"'+(S.settings.furi?"":' class="nofuri"')+'><div id="gz"></div><div id="gl"></div></div>';
  $("#g-furi").onchange = function(){ S.settings.furi = this.checked; save(); $("#gw").classList.toggle("nofuri", !this.checked); };
  $("#gl").onclick = function(ev){ var b = ev.target.closest("[data-les]"); if (b){ var p = b.dataset.les.split(":"); goLesson(p[0], +p[1]); } };
  function draw(){
    var lv = S.settings.gLvl || "N5", E = gEntries(lv), q = $("#g-find").value.trim().toLowerCase();
    $("#gv").innerHTML = GL.map(function(l){ return '<button class="chip'+(l===lv?" on":"")+'" data-l="'+l+'">'+l+' <span class="small">('+gList(l).length+')</span></button>'; }).join("");
    $$("#gv .chip").forEach(function(b){ b.onclick = function(){ S.settings.gLvl = b.dataset.l; save(); $("#gz").innerHTML = ""; draw(); }; });
    $("#g-info").innerHTML = 'Las '+E.length+' estructuras de '+lv+' según <a href="https://jlptsensei.com/jlpt-'+lv.toLowerCase()+'-grammar-list/" target="_blank">jlptsensei.com</a>, en el orden recomendado de aprendizaje y repartidas en 20 lecciones (pestaña Lecciones). La <b class="gk">parte clave</b> de cada estructura va en color.';
    var list = q ? E.filter(function(e){ return (e.p+" "+e.m).toLowerCase().indexOf(q) >= 0; }) : E;
    $("#gl").innerHTML = list.length ? list.map(gCard).join("") : '<p class="muted">Sin resultados.</p>';
    $(".qz", el).onclick = function(){ quiz($("#gz"), shuffle(E, rng(dkey()+"g"+lv)).slice(0,8).map(clozeItem).filter(Boolean), "grammar"); };
    $(".qa", el).onclick = function(){ quiz($("#gz"), shuffle(E).slice(0,8).map(clozeItem).filter(Boolean), "grammar"); };
  }
  $("#g-find").oninput = draw;
  draw();
};

// ---------- Lecturas por estructura (data-lx-nX.js) ----------
// Texto con [texto@clave]: la clave es el nombre de la estructura en data-gl-nX.js; al hacer clic se abre el panel lateral.
// Los kanji del nivel (data-kanji.js) se resaltan y también abren su ficha en el panel.
var KINFO = null;
function kanjiInfo(c){
  if (!KINFO){ KINFO = {}; var K = (window.JLPT && JLPT.kanji) || {}, U = (window.JLPT && JLPT.kanjiUso) || {nombre:"", arcaico:""};
    GL.forEach(function(l){ (K[l] || []).forEach(function(s){ var p = s.split("|"); KINFO[p[0]] = {c:p[0], on:p[1], kun:p[2], m:p[3], lvl:l, ex:p[4] ? p[4].split("^").map(function(e){ return e.split("~"); }) : [], uso:U.arcaico.indexOf(p[0]) >= 0 ? "arcaico" : U.nombre.indexOf(p[0]) >= 0 ? "nombre" : "comun"}; }); }); }
  return KINFO[c];
}
function lxKanjiSet(l){ var o = {}; ((window.JLPT && JLPT.kanji && JLPT.kanji[l]) || []).forEach(function(s){ o[s.charAt(0)] = 1; }); return o; }
function lxRuby(s, ks){
  function hl(t){ return t.split("").map(function(ch){ return ks[ch] ? '<span class="lx-k" data-k="'+ch+'">'+ch+'</span>' : ch; }).join(""); }
  return esc(s).replace(/([一-鿿々〆ヶ]+)\{([^}]+)\}|([一-鿿々〆ヶ])/g, function(m, k, r, one){ return one ? hl(one) : '<ruby>'+hl(k)+'<rt>'+r+'</rt></ruby>'; });
}
function lxHtml(f, ks){
  var out = "", last = 0, re = /\[([^\]@]+)@([^\]]+)\]/g, m;
  while ((m = re.exec(f))){ out += lxRuby(f.slice(last, m.index), ks) + '<span class="lx-g" data-g="'+esc(m[2])+'">'+lxRuby(m[1], ks)+'</span>'; last = re.lastIndex; }
  return out + lxRuby(f.slice(last), ks);
}
function lxPlain(f){ return plainJa(f.replace(/\[([^\]@]+)@[^\]]+\]/g, "$1")); }
function gFind(key, l){ var order = [l].concat(GL.filter(function(x){ return x !== l; })); for (var i=0;i<order.length;i++){ var E = gEntries(order[i]); for (var j=0;j<E.length;j++) if (E[j].p === key) return E[j]; } return null; }
function drawer(){ var d = $("#lx-drawer"); if (!d){ d = document.createElement("aside"); d.id = "lx-drawer"; d.className = "drawer"; document.body.appendChild(d); d.addEventListener("click", function(ev){ if (ev.target.closest(".x")) closeDrawer(); var b = ev.target.closest("[data-les]"); if (b){ var p = b.dataset.les.split(":"); closeDrawer(); goLesson(p[0], +p[1]); } }); } return d; }
function closeDrawer(){ var d = $("#lx-drawer"); if (d) d.classList.remove("open"); $$(".lx-g.on").forEach(function(x){ x.classList.remove("on"); }); }
function showGram(e){
  var d = drawer();
  d.innerHTML = '<button class="x" title="Cerrar">×</button><span class="pill">'+e.lvl+' · Lección '+(e.les+1)+'</span><h3>'+esc(e.p)+'</h3><p><b>'+esc(e.m)+'</b></p>'+
    (e.u.length ? '<div class="g-sec"><h4>Uso</h4><ul>'+e.u.map(function(u){ return '<li>'+esc(u)+'</li>'; }).join("")+'</ul></div>' : '')+
    (e.f ? '<div class="g-sec"><h4>Estructura básica</h4><p class="jp g-f">'+structHtml(e.f)+'</p></div>' : '')+
    (e.x ? '<div class="g-sec"><h4>Ejemplo</h4><p class="jp g-x">'+jaHtml(e.x)+sayBtn(plainJa(e.x))+'</p><p class="muted">'+esc(e.t)+'</p></div>' : '')+
    '<div class="row"><button class="btn ghost" data-les="'+e.lvl+':'+e.les+'">Ir a la lección '+(e.les+1)+' →</button><a class="btn ghost" target="_blank" href="https://jlptsensei.com/jlpt-'+e.lvl.toLowerCase()+'-grammar-list/">Lista '+e.lvl+' en jlptsensei</a></div>';
  d.classList.add("open"); d.scrollTop = 0;
}
function showKanji(k){
  var d = drawer(), U = {comun:"Uso común", nombre:"Nombre propio", arcaico:"Arcaico / raro"};
  d.innerHTML = '<button class="x" title="Cerrar">×</button><span class="pill">Kanji '+k.lvl+'</span> <span class="pill uso-'+k.uso+'">'+U[k.uso]+'</span><div class="jp" style="font-size:64px;line-height:1.2;margin:8px 0">'+esc(k.c)+'</div><p><b>'+esc(k.m)+'</b></p><p class="jp" style="font-size:16px">音: '+esc(k.on)+'<br>訓: '+esc(k.kun)+'</p>'+
    (k.ex.length ? '<div class="g-sec"><h4>Palabras</h4>'+k.ex.map(function(x){ return '<div><span class="jp" style="font-size:17px">'+esc(x[0])+'</span> <span class="read">'+esc(x[1])+'</span>'+sayBtn(x[1])+'<div class="muted small">'+esc(x[2])+'</div></div>'; }).join("")+'</div>' : '');
  d.classList.add("open"); d.scrollTop = 0;
}
V["ja-lx"] = function(el){
  el.innerHTML = '<p class="muted small">Cinco lecturas por nivel. Las <span class="lx-g">estructuras gramaticales</span> están resaltadas: haz clic para ver su estructura y uso en el panel lateral. Los <b class="lx-k">kanji del nivel</b> van en color; haz clic para ver su ficha.</p>'+
    '<div class="chips" id="xv"></div><div class="chips" id="xl"></div><div class="row"><label class="switch"><input type="checkbox" id="x-furi"'+(S.settings.furi?" checked":"")+'> Furigana</label><label class="switch"><input type="checkbox" id="x-kan"'+(S.settings.lxNoK?"":" checked")+'> Resaltar kanji del nivel</label><label class="switch"><input type="checkbox" id="x-tr"> Traducción</label></div><div id="xz"></div><div id="xq"></div>';
  function draw(){
    var l = S.settings.lxLvl || "N5", R = (window.LECTX && LECTX[l]) || [], k = Math.min(S.settings.lxK || 0, R.length - 1), r = R[k], ks = lxKanjiSet(l);
    closeDrawer();
    $("#xv").innerHTML = GL.map(function(x){ var n = ((window.LECTX && LECTX[x]) || []).filter(function(_, i){ return S.readDone["lx-"+x+"-"+i]; }).length; return '<button class="chip'+(x===l?" on":"")+'" data-l="'+x+'">'+x+' <span class="small">'+n+'/5</span></button>'; }).join("");
    $$("#xv .chip").forEach(function(b){ b.onclick = function(){ S.settings.lxLvl = b.dataset.l; S.settings.lxK = 0; save(); draw(); }; });
    $("#xl").innerHTML = R.map(function(x, i){ return '<button class="chip'+(i===k?" on":"")+'" data-i="'+i+'">'+(S.readDone["lx-"+l+"-"+i]?"✓ ":"")+(i+1)+'. <span class="jp" style="font-size:14px">'+esc(x.t)+'</span></button>'; }).join("");
    $$("#xl .chip").forEach(function(b){ b.onclick = function(){ S.settings.lxK = +b.dataset.i; save(); draw(); }; });
    if (!r){ $("#xz").innerHTML = '<p class="muted">Sin lecturas para este nivel.</p>'; $("#xq").innerHTML = ""; return; }
    var used = {}; r.p.forEach(function(p){ (p.match(/@[^\]]+\]/g) || []).forEach(function(m){ used[m.slice(1, -1)] = 1; }); });
    $("#xz").innerHTML = '<div class="card"><h3 class="jp" style="margin-top:0;font-size:24px">'+esc(r.t)+'</h3><div class="lx-legend"><span>'+Object.keys(used).length+' estructuras '+l+'</span><span>'+r.p.length+' párrafos</span><button class="say" data-say="'+esc(r.p.map(lxPlain).join(""))+'" data-lang="ja-JP">▶ Leer todo</button></div>'+
      '<div class="rd-text lx-text'+(S.settings.furi?"":" nofuri")+(S.settings.lxNoK?" nok":"")+'">'+r.p.map(function(p, i){ return '<p>'+lxHtml(p, ks)+sayBtn(lxPlain(p))+'<span class="lx-tr muted small'+($("#x-tr").checked?"":" hide")+'" style="display:block;font-family:system-ui;line-height:1.5;margin-top:4px">'+esc(r.e[i] || "")+'</span></p>'; }).join("")+'</div></div>';
    $("#xq").innerHTML = '<div class="row"><button class="btn" id="x-go">Preguntas de comprensión ('+r.q.length+')</button></div><div id="xqz"></div>';
    $("#x-go").onclick = function(){ quiz($("#xqz"), r.q.map(function(x){ var m = mixOpts(x.slice(1, 4), x[4]); return {q:'<p><b>'+esc(x[0])+'</b></p>', o:m.o, a:m.a}; }), "reading", null, null, function(ok, n){ if (ok >= Math.ceil(n/2) && !S.readDone["lx-"+l+"-"+k]){ S.readDone["lx-"+l+"-"+k] = 1; save(); toast("Lectura completada"); } }); };
    $(".lx-text", el).onclick = function(ev){
      var g = ev.target.closest(".lx-g"), kk = ev.target.closest(".lx-k");
      if (!g && kk && !S.settings.lxNoK){ var info = kanjiInfo(kk.dataset.k); if (info) showKanji(info); return; }
      if (g){ var e = gFind(g.dataset.g, l); $$(".lx-g.on").forEach(function(x){ x.classList.remove("on"); }); if (e){ g.classList.add("on"); showGram(e); } }
    };
  }
  $("#x-furi").onchange = function(){ S.settings.furi = this.checked; save(); $(".lx-text", el) && $(".lx-text", el).classList.toggle("nofuri", !this.checked); };
  $("#x-kan").onchange = function(){ S.settings.lxNoK = !this.checked; save(); $(".lx-text", el) && $(".lx-text", el).classList.toggle("nok", !this.checked); };
  $("#x-tr").onchange = function(){ var on = this.checked; $$(".lx-tr", el).forEach(function(x){ x.classList.toggle("hide", !on); }); };
  draw();
};

V["ja-rol"] = function(el){
  el.innerHTML = '<p class="muted small">Elige la respuesta más adecuada. Después repite la escena en voz alta sin mirar y grábate.</p><div class="chips" id="rl"></div><div id="rz"></div>';
  $("#rl").innerHTML = JA.roles.map(function(r,i){ return '<button class="chip" data-i="'+i+'">'+esc(r.t)+'</button>'; }).join("");
  $$("#rl .chip").forEach(function(b){ b.onclick = function(){ $$("#rl .chip").forEach(function(x){ x.classList.toggle("on", x===b); }); play(JA.roles[+b.dataset.i]); }; });
  function play(r){
    var s = 0, ok = 0, z = $("#rz");
    function step(){
      if (s >= r.steps.length){ rec("roleplay", ok, r.steps.length); z.innerHTML = '<div class="card"><div class="big">'+ok+' / '+r.steps.length+' al primer intento</div><p>Ahora repite la escena en voz alta sin mirar las opciones y grábate.</p><div id="rr"></div></div>'; recorder($("#rr")); return; }
      var st = r.steps[s], first = true;
      z.innerHTML = '<div class="card"><div class="muted small">'+esc(r.s)+' · paso '+(s+1)+'/'+r.steps.length+'</div><p><span class="bubble jp">'+esc(st.n)+'</span>'+sayBtn(st.n)+'</p><div class="opts">'+shuffle(st.o.map(function(o,k){ return [o,k]; })).map(function(x){ return '<button class="opt" data-k="'+x[1]+'">'+esc(x[0][0])+'</button>'; }).join("")+'</div><div class="fb"></div></div>';
      $$(".opt", z).forEach(function(b){ b.onclick = function(){
        var o = st.o[+b.dataset.k];
        if (o[1]){ if (first) ok++; $$(".opt", z).forEach(function(x){ x.disabled = true; }); b.classList.add("right"); $(".fb", z).innerHTML = '<b class="good">Bien.</b> '+esc(o[2])+' '+sayBtn(o[0])+'<div class="row"><button class="btn nx">Continuar →</button></div>'; $(".nx", z).onclick = function(){ s++; step(); }; }
        else { first = false; b.classList.add("wrong"); b.disabled = true; $(".fb", z).innerHTML = '<b class="bad">Mejor no.</b> '+esc(o[2])+' Prueba otra opción.'; }
      }; });
    }
    step();
  }
  $("#rl .chip").click();
};

// Lectura: furigana activable, reproducción frase por frase y grabación de la lectura propia
function sentences(t){ return t.match(/[^。！？]+[。！？]*/g) || [t]; }
function rubyHtml(f){ return esc(f).replace(/([^\s{}、。「」（）・]+?)\{([^}]+)\}/g, function(m, k, r){ var kk = k.match(/[一-鿿々〆ヶ]+$/); if (!kk) return m; var pre = k.slice(0, k.length - kk[0].length); return pre+'<ruby>'+kk[0]+'<rt>'+r+'</rt></ruby>'; }); }
// Curva de aprendizaje: horas orientativas acumuladas (encuestas a estudiantes recogidas en Wikibooks «JLPT Guide»)
var CURVE = {
  N5:{h:"250–450 h (325–600 h sin base de kanji)", pace:"1 lección cada 2 días · unas 6 semanas", how:"Orden de manual (Genki / Minna no Nihongo): cópula y partículas, existencia, verbos en ます, adjetivos, forma て y formas simples."},
  N4:{h:"400–700 h acumuladas", pace:"1 lección cada 3 días · unos 2 meses", how:"Forma て y potencial, intención, condicionales, dar/recibir, aspecto, apariencia, obligación, pasiva/causativa y keigo básico."},
  N3:{h:"700–1100 h acumuladas", pace:"2 lecciones por semana · unos 2,5 meses", how:"Partículas compuestas y juicio del hablante primero; luego verbos compuestos, grado, condiciones, apariencia y registro formal; adverbios al final."},
  N2:{h:"1150–1800 h acumuladas", pace:"2 lecciones por semana · unos 2,5 meses", how:"Partículas formales y de alcance, causa y juicio, もの／こと, obligación y probabilidad, secuencia y contraste, matices y conectores."},
  N1:{h:"1700–2600 h (3000–4800 h sin base de kanji)", pace:"1–2 lecciones por semana · 3–4 meses", how:"Partículas formales de tiempo y ocasión, alcance, causa, concesión, valoración, obligación, hipótesis, pares paralelos y registro literario."}
};
V["ja-lect"] = function(el){
  el.innerHTML = '<div class="chips" id="lv"></div><div id="lhead"></div><div class="chips" id="ll"></div><div id="lz"></div>';
  var token = 0;
  function stop(){ token++; if (window.speechSynthesis) speechSynthesis.cancel(); $$(".rd-s.on").forEach(function(x){ x.classList.remove("on"); }); var pb = $("#rd-play"); if (pb) pb.textContent = "▶ Leer todo"; }
  function levels(){
    var cur = S.settings.rLvl || "N5";
    $("#lv").innerHTML = '<button class="chip'+(cur==="CG"?" on":"")+'" data-l="CG">Congreso</button>'+GL.map(function(l){ return '<button class="chip'+(l===cur?" on":"")+'" data-l="'+l+'">'+l+' <span class="small">'+lesCount(l)+'/20</span></button>'; }).join("");
    $$("#lv .chip").forEach(function(b){ b.onclick = function(){ S.settings.rLvl = b.dataset.l; S.settings.lesK = null; save(); mode(); }; });
  }
  function mode(){
    levels(); stop(); live.forEach(clearInterval); live = [];
    var cur = S.settings.rLvl || "N5"; $("#ll").innerHTML = ""; $("#lz").innerHTML = "";
    if (cur === "CG"){
      $("#lhead").innerHTML = '<p class="muted small">Lecturas largas sobre el congreso y la investigación (nivel N2).</p>';
      $("#ll").innerHTML = JA.readings.map(function(r,i){ return '<button class="chip" data-i="'+i+'">'+esc(r.t)+'</button>'; }).join("");
      $$("#ll .chip").forEach(function(b){ b.onclick = function(){ $$("#ll .chip").forEach(function(x){ x.classList.toggle("on", x===b); }); var i = +b.dataset.i, r = JA.readings[i], furi = JA.furi && JA.furi[i] ? sentences(JA.furi[i]) : null, plain = sentences(r.j);
        show($("#lz"), {id:"cg-"+i, t:r.t, plain:plain, furi:(furi && furi.length === plain.length) ? furi : null, e:r.e, q:r.q.map(function(x){ return {q:'<p class="jp">'+esc(x.q)+'</p>', o:x.o, a:x.a}; })}); }; });
      $("#ll .chip").click(); return;
    }
    if (S.settings.lesK != null && lesOpen(cur, S.settings.lesK)) lesson(cur, S.settings.lesK); else list(cur);
  }
  function list(l){
    S.settings.lesK = null; save();
    var n = lesCount(l), E = gEntries(l), studied = 0; E.forEach(function(e){ if (lesDone(l, e.les)) studied++; });
    var c = CURVE[l], free = !!(S.settings.free && S.settings.free[l]);
    $("#lhead").innerHTML = '<div class="card"><div class="row" style="margin-top:0;justify-content:space-between"><b>Avance '+l+': '+n+' / 20 lecciones · '+studied+' / '+E.length+' estructuras</b><span class="muted small">'+Math.round(n/20*100)+'%</span></div><div class="pbar"><i style="width:'+(n/20*100)+'%"></i></div>'+
      '<details style="margin-top:10px"><summary class="small">Curva de aprendizaje y ritmo recomendado</summary><p class="small"><b>Orden de las estructuras:</b> '+esc(c.how)+'</p><p class="small"><b>Horas de estudio orientativas para llegar a '+l+':</b> '+esc(c.h)+'. <b>Ritmo sugerido:</b> '+esc(c.pace)+'.</p><p class="small"><b>Cómo avanza cada lección:</b> 1) estudias sus estructuras; 2) práctica de completar con repaso de lecciones anteriores (necesitas 70 %); 3) lectura que combina todas las estructuras de la lección, con preguntas (necesitas la mitad). Al terminar se desbloquea la siguiente. Las lecturas se alargan a lo largo del nivel.</p>'+
      '<div class="row"><label class="switch"><input type="checkbox" id="l-free"'+(free?" checked":"")+'> Desbloquear todas (ya domino este nivel)</label></div></details></div>';
    $("#l-free").onchange = function(){ if (this.checked && !confirm("¿Desbloquear todas las lecciones de "+l+"? Úsalo solo si ya dominas el nivel.")){ this.checked = false; return; } S.settings.free = S.settings.free || {}; S.settings.free[l] = this.checked; save(); list(l); };
    var L = (window.LESSONS && LESSONS[l]) || [];
    $("#lz").innerHTML = '<div class="les-grid">'+L.map(function(r, k){ var open = lesOpen(l,k), d = lesDone(l,k), st = (S.lessons[l] && S.lessons[l][k]) || {};
      return '<button class="les'+(d?" done":"")+(open?"":" locked")+'" data-k="'+k+'"><span class="small muted">Lección '+(k+1)+(d?" · ✓ completada":open?" · disponible":" · 🔒 bloqueada")+'</span><b class="jp">'+esc(r.t)+'</b><span class="les-g">'+lessonEntries(l,k).map(function(e){ return esc(e.p); }).join(" · ")+'</span>'+(open && !d ? '<span class="small muted">'+(st.study?"✓ estudio ":"")+(st.prac>=0.7?"✓ práctica ":"")+'</span>' : '')+'</button>'; }).join("")+'</div>';
    $$("#lz .les").forEach(function(b){ b.onclick = function(){ var k = +b.dataset.k; if (!lesOpen(l, k)){ toast("Termina la lección anterior para desbloquearla"); return; } lesson(l, k); }; });
  }
  function lesson(l, k){
    S.settings.lesK = k; save(); stop();
    var r = LESSONS[l][k], E = lessonEntries(l, k), st = lesState(l, k);
    $("#lhead").innerHTML = '<div class="row" style="margin-top:0"><button class="btn ghost" id="l-back">← Lecciones '+l+'</button><b class="jp">Lección '+(k+1)+' · '+esc(r.t)+'</b>'+(st.done?' <span class="good">✓</span>':'')+'</div><div class="chips" id="l-steps"></div>';
    $("#l-back").onclick = function(){ list(l); };
    function steps(cur){ $("#l-steps").innerHTML = [["s","1 · Estudiar",st.study],["p","2 · Práctica",st.prac>=0.7],["r","3 · Lectura",st.read]].map(function(x){ return '<button class="chip'+(x[0]===cur?" on":"")+'" data-s="'+x[0]+'">'+(x[2]?"✓ ":"")+x[1]+'</button>'; }).join(""); $$("#l-steps .chip").forEach(function(b){ b.onclick = function(){ go(b.dataset.s); }; }); }
    function finish(){ if (st.prac >= 0.7 && st.read && !st.done){ st.done = 1; save(); levels(); toast(k < 19 ? "¡Lección completada! Se desbloqueó la lección "+(k+2) : "¡Completaste las 20 lecciones de "+l+"!"); } }
    function go(s){
      stop(); live.forEach(clearInterval); live = []; steps(s); var z = $("#lz");
      if (s === "s"){
        z.innerHTML = '<p class="muted small">Estructuras de esta lección. Ábrelas, escucha los ejemplos y fíjate en la parte en color.</p><div'+(S.settings.furi?"":' class="nofuri"')+'>'+E.map(gCard).join("")+'</div><div class="row"><button class="btn" id="l-ok">Ya las estudié → Práctica</button></div>';
        z.onclick = function(ev){ var b = ev.target.closest("[data-les]"); if (b) ev.preventDefault(); };
        $("#l-ok").onclick = function(){ st.study = 1; save(); go("p"); };
      } else if (s === "p"){
        if (!st.study){ z.innerHTML = '<div class="card">Primero estudia las estructuras de la lección.</div>'; return; }
        var prev = []; for (var j=0;j<k;j++) prev = prev.concat(lessonEntries(l, j));
        var items = shuffle(E.map(clozeItem).concat(shuffle(prev).slice(0, Math.min(4, prev.length)).map(clozeItem)).filter(Boolean));
        z.innerHTML = '<p class="muted small">Completa la parte que falta. Incluye '+Math.min(4, prev.length)+' preguntas de repaso de lecciones anteriores. Necesitas 70 % para aprobar.</p><div id="l-q"></div>';
        quiz($("#l-q"), items, "grammar", function(){ go("p"); }, null, function(ok, n){
          var pass = ok/n >= 0.7; if (ok/n > (st.prac||0)) st.prac = ok/n; save(); finish();
          setTimeout(function(){ var c = $("#l-q .card"); if (c) c.insertAdjacentHTML("beforeend", pass ? '<p class="good"><b>Aprobada.</b> Sigue con la lectura.</p><div class="row"><button class="btn" id="l-to-r">Ir a la lectura →</button></div>' : '<p class="bad"><b>Necesitas al menos 70 %.</b> Repasa las estructuras y vuelve a intentarlo.</p>'); var b = $("#l-to-r"); if (b) b.onclick = function(){ go("r"); }; }, 0);
        });
      } else {
        if (!(st.prac >= 0.7)){ z.innerHTML = '<div class="card">Aprueba primero la práctica (70 %) para abrir la lectura.</div>'; return; }
        var plain = sentences(plainJa(r.f)), furi = sentences(r.f);
        show(z, {id:"les-"+l+"-"+k, t:r.t, plain:plain, furi:furi.length === plain.length ? furi : null, e:r.e, tags:E,
          q:r.q.map(function(x){ var m = mixOpts(x.slice(1,4), x[4]); return {q:'<p>'+esc(x[0])+'</p>', o:m.o, a:m.a}; }),
          end:function(ok, n){ if (ok/n >= 0.5){ st.read = 1; save(); finish(); setTimeout(function(){ var c = $("#lq .card"); if (c) c.insertAdjacentHTML("beforeend", '<p class="good"><b>Lección completada.</b></p>'+(k < 19 ? '<div class="row"><button class="btn" id="l-next">Lección '+(k+2)+' →</button></div>' : '')); var b = $("#l-next"); if (b) b.onclick = function(){ lesson(l, k+1); }; }, 0); }
            else setTimeout(function(){ var c = $("#lq .card"); if (c) c.insertAdjacentHTML("beforeend", '<p class="bad">Vuelve a leer el texto (puedes ver la traducción) e inténtalo otra vez.</p>'); }, 0); }});
      }
    }
    go(!st.study ? "s" : !(st.prac >= 0.7) ? "p" : "r");
  }
  function show(z, rd){
    live.forEach(clearInterval); live = []; stop();
    var plain = rd.plain, furi = rd.furi;
    z.innerHTML = '<div class="card"><h3 class="jp" style="margin-top:0">'+esc(rd.t)+'</h3>'+
      (rd.tags ? '<p class="small">Estructuras: '+rd.tags.map(function(e){ return '<b class="jp gk">'+esc(e.p)+'</b>'; }).join(" · ")+' <span class="muted">(en color dentro del texto)</span></p>' : '')+
      '<div class="row" style="margin-top:0"><label class="switch"><input type="checkbox" id="rd-furi"'+(S.settings.furi?" checked":"")+(furi?"":" disabled")+'> Furigana</label>'+
      '<label class="switch"><input type="checkbox" id="rd-slow"> Lento</label></div>'+
      '<div class="rd-text'+(S.settings.furi?"":" nofuri")+'" id="rd-text">'+plain.map(function(p,k){ return '<span class="rd-s" data-k="'+k+'" title="Toca para escuchar esta frase">'+(furi ? jaHtml(furi[k]) : esc(p))+'</span>'; }).join("")+'</div>'+
      '<p class="muted small">Toca una frase para escucharla sola.</p>'+
      '<div class="row"><button class="btn" id="rd-play">▶ Leer todo</button><button class="btn ghost" id="rd-stop">■ Detener</button></div>'+
      '<details style="margin-top:12px"><summary>Traducción</summary><p class="muted">'+esc(rd.e)+'</p></details></div>'+
      '<div class="card"><b>Graba tu lectura.</b> Lee el texto en voz alta, escucha tu grabación y compárala con la lectura de la app. Fíjate en las vocales largas, las consonantes dobles (っ) y las pausas en cada 「、」.<div class="row" id="rd-rec"></div></div>'+
      '<div id="lq"></div><div class="card"><b>Después:</b> resume el texto en voz alta en japonés'+(rd.tags ? ' usando al menos tres de sus estructuras' : ' en 3 frases')+' (60 s).<div class="row" id="lc"></div><div class="row" id="lr"></div></div>';
    $("#rd-furi").onchange = function(){ S.settings.furi = this.checked; save(); $("#rd-text").classList.toggle("nofuri", !this.checked); };
    function say1(k, tk, next){
      if (!window.speechSynthesis){ toast("Este navegador no tiene voz sintética"); return; }
      $$(".rd-s").forEach(function(x){ x.classList.toggle("on", +x.dataset.k === k); });
      var u = new SpeechSynthesisUtterance(plain[k]); u.lang = "ja-JP"; var v = pickVoice("ja-JP"); if (v) u.voice = v; else toast("No hay voz japonesa instalada (ver Progreso → Ajustes)");
      u.rate = $("#rd-slow").checked ? 0.7 : S.settings.rate;
      u.onend = function(){ if (tk !== token) return; if (next && k+1 < plain.length) say1(k+1, tk, true); else stop(); };
      speechSynthesis.speak(u);
    }
    $("#rd-play").onclick = function(){ stop(); this.textContent = "▶ Leyendo…"; say1(0, token, true); };
    $("#rd-stop").onclick = stop;
    $$(".rd-s").forEach(function(x){ x.onclick = function(){ stop(); say1(+x.dataset.k, token, false); }; });
    recorder($("#rd-rec"));
    quiz($("#lq"), rd.q, "reading", null, null, function(ok, n){ if (!S.readDone[rd.id]){ S.readDone[rd.id] = 1; save(); } if (rd.end) rd.end(ok, n); });
    countdown($("#lc"), 60); recorder($("#lr"));
  }
  mode();
};

V["ja-pron"] = function(el){
  el.innerHTML = '<div class="card"><b>Escucha y elige.</b> Practica las moras especiales (vocal larga, っ, ん), clave para sonar claro. Basado en el enfoque de <a href="https://aiueo.cc/pages_v2/ja/pronounce.php" target="_blank">aiueo.cc</a> (allí tienes audio nativo y acento tonal).<div id="pz"></div></div><div class="card"><h3 style="margin-top:0">Todos los pares</h3><table>'+JA.pron.map(function(p){ return '<tr><td class="small muted">'+esc(p.t)+'</td>'+p.p.map(function(w){ return '<td class="jp">'+esc(w[0])+sayBtn(w[0])+'<div class="muted small">'+esc(w[1])+'</div></td>'; }).join("")+'</tr>'; }).join("")+'</table></div>';
  var n = 0, ok = 0;
  function round(){
    var p = JA.pron[Math.floor(Math.random()*JA.pron.length)], k = Math.random() < .5 ? 0 : 1, z = $("#pz");
    z.innerHTML = '<p class="muted small">Ronda '+(n+1)+' · aciertos '+ok+'</p><button class="btn pl">▶ Reproducir</button><div class="opts">'+p.p.map(function(w,i){ return '<button class="opt" data-i="'+i+'">'+esc(w[0])+' — '+esc(w[1])+'</button>'; }).join("")+'</div><div class="fb"></div>';
    var play = function(){ speak(p.p[k][0], "ja-JP", .85); }; $(".pl", z).onclick = play; play();
    $$(".opt", z).forEach(function(b){ b.onclick = function(){ var i = +b.dataset.i; $$(".opt", z).forEach(function(x,j){ x.disabled = true; if (j===k) x.classList.add("right"); else if (j===i) x.classList.add("wrong"); }); if (i===k) ok++; n++; rec("pron-ja", i===k?1:0, 1); $(".fb", z).innerHTML = '<div class="row"><button class="btn nx">Siguiente →</button></div>'; $(".nx", z).onclick = round; }; });
  }
  round();
};

// ---------- Recursos: libros y sitios por tema ----------
function siteTable(list){ return '<table>'+list.map(function(r){ return '<tr><td><a href="'+r[1]+'" target="_blank">'+esc(r[0])+'</a></td><td class="small">'+esc(r[2])+'</td></tr>'; }).join("")+'</table>'; }
V["rec-libros"] = function(el){
  el.innerHTML = '<div class="card"><h3 style="margin-top:0">Tus libros (carpeta Japones)</h3><p class="muted small">Se abren en el navegador porque la app está dentro de la misma carpeta.</p><table>'+JA.books.map(function(b){ return '<tr><td><a href="../'+encodeURIComponent(b[0])+'" target="_blank">'+esc(b[0].replace(/^\(日本語総まとめ\).*? - /,""))+'</a></td><td class="small">'+esc(b[1])+'</td></tr>'; }).join("")+'</table></div>';
};
V["ja-rec"] = function(el){
  el.innerHTML = '<div class="card"><h3 style="margin-top:0">Sitios de japonés y JLPT</h3>'+siteTable(JA.resources)+'</div><p class="muted small">Tus libros en PDF están en <a href="#rec-libros">Recursos → Libros</a>.</p>';
};
V["rec-en"] = function(el){
  el.innerHTML = '<div class="card"><h3 style="margin-top:0">Sitios de inglés académico</h3>'+siteTable(EN.resources)+'</div>';
};
V["rec-viaje"] = function(el){
  el.innerHTML = '<div class="card"><h3 style="margin-top:0">Sitios para el viaje</h3>'+siteTable(VIAJE.resources)+'<p class="muted small">Las frases para moverte en Japón están en <a href="#via-saludos">Japonés para viajeros</a>.</p></div>';
};

// ---------- Japonés para viajeros ----------
function viaSay(j){ return plainJa(j).replace(/\s*\/\s*/g,"、").replace(/〜/g,"").replace(/〇〇/g,"ルイス"); }
function viaRow(x){ var ro = S.settings.romaji; return '<tr><td class="via-j"><span class="jp">'+rubyHtml(x[0])+'</span>'+sayBtn(viaSay(x[0]))+(ro ? '<div class="via-ro">'+esc(x[1])+'</div>' : '')+'</td><td>'+esc(x[2])+(x[3] ? '<div class="muted small">'+esc(x[3])+'</div>' : '')+'</td></tr>'; }
function viaOpts(x, pool){ var o = [x[2]]; shuffle(pool).forEach(function(y){ if (o.length < 4 && o.indexOf(y[2]) < 0) o.push(y[2]); }); return mixOpts(o, 0); }
function viaToggles(){ return '<div class="row"><label class="switch"><input type="checkbox" id="via-ro"'+(S.settings.romaji?" checked":"")+'> Romaji</label><label class="switch"><input type="checkbox" id="via-fu"'+(S.settings.viaFuri?" checked":"")+'> Furigana</label></div>'; }
function viaBind(){
  $("#via-ro").onchange = function(){ S.settings.romaji = this.checked; save(); rerender(); };
  $("#via-fu").onchange = function(){ S.settings.viaFuri = this.checked; save(); rerender(); };
}
VIAJE.forEach(function(T){
  V["via-"+T.id] = function(el){
    var ro = S.settings.romaji;
    var sec = function(h, sub, list){ return list.length ? '<div class="card"><h3 style="margin-top:0">'+h+'</h3><p class="muted small">'+sub+'</p><table class="via-t">'+list.map(viaRow).join("")+'</table></div>' : ''; };
    el.innerHTML = '<div class="card hero"><div class="big">'+T.i+' '+esc(T.t)+'</div><div>'+esc(T.intro)+'</div></div>'+viaToggles()+
      '<div class="'+(S.settings.viaFuri?"":"nofuri")+'">'+
      sec("Para decir","Pulsa ▶ para escuchar y repite en voz alta.",T.d)+
      sec("Lo que vas a oír","Frases que te dirán y cómo responder.",T.o)+
      (T.v.length ? '<div class="card"><h3 style="margin-top:0">Carteles que verás</h3><div class="via-signs">'+T.v.map(function(x){ return '<div class="via-sign"><b class="jp">'+rubyHtml(x[0])+'</b>'+sayBtn(viaSay(x[0]))+(ro ? '<div class="via-ro">'+esc(x[1])+'</div>' : '')+'<div>'+esc(x[2])+'</div>'+(x[3] ? '<div class="muted small">'+esc(x[3])+'</div>' : '')+'</div>'; }).join("")+'</div></div>' : '')+
      '<div class="card"><h3 style="margin-top:0">Consejos</h3><ul>'+T.tips.map(function(t){ return '<li>'+esc(t)+'</li>'; }).join("")+'</ul></div>'+
      '<h3>Practica: ¿qué significa?</h3><div id="via-q"></div></div>';
    viaBind();
    var all = T.d.concat(T.o, T.v);
    quiz($("#via-q"), shuffle(all).slice(0,10).map(function(x){ var m = viaOpts(x, all); return {q:'<p class="jp big">'+rubyHtml(x[0])+sayBtn(viaSay(x[0]))+'</p>'+(ro ? '<p class="via-ro">'+esc(x[1])+'</p>' : ''), o:m.o, a:m.a, e:esc(x[3] || "")}; }), "viaje");
  };
});
V["via-repaso"] = function(el){
  var heard = []; VIAJE.forEach(function(T){ heard = heard.concat(T.o); });
  el.innerHTML = '<div class="card"><b>Entrena el oído.</b> Escucha frases que te dirán en tiendas, restaurantes, estaciones y en la calle, y elige qué significan. El texto aparece después de responder.</div><div id="via-q"></div>';
  quiz($("#via-q"), shuffle(heard).slice(0,12).map(function(x){ var m = viaOpts(x, heard), t = viaSay(x[0]); return {q:'<p>'+sayBtn(t, "ja-JP", "▶ Escuchar")+' <button class="say" data-say="'+esc(t)+'" data-lang="ja-JP" data-rate="0.7">Lento</button></p>', o:m.o, a:m.a, e:'<span class="jp">'+rubyHtml(x[0])+'</span> <span class="via-ro">'+esc(x[1])+'</span>'+(x[3] ? '<br><span class="muted small">'+esc(x[3])+'</span>' : '')}; }), "viaje-oido");
};

// ---------- Barra lateral: resumen de hoy y secciones desplegables ----------
function sideBar(lbl, v, max, unit){ var p = Math.min(100, Math.round(v/max*100)); return '<div class="today-m"><div><span>'+lbl+'</span><b>'+(unit === "%" ? v+"%" : v+' / '+max+unit)+'</b></div><div class="pbar"><i style="width:'+p+'%"></i></div></div>'; }
window.updateSide = function(){
  var b = $("#side-hoy-b"); if (!b) return;
  var now = new Date(), left = Math.ceil((DTE - new Date(now.getFullYear(),now.getMonth(),now.getDate()))/864e5), d = day();
  var bl = blocks(now).filter(function(x){ return x[0][0] !== "p"; }), done = bl.filter(function(x){ return d.done[x[0]]; }).length, nx = bl.filter(function(x){ return !d.done[x[0]]; })[0];
  var min = Math.floor(d.min + (S.timerStart ? (Date.now()-S.timerStart)/60000 : 0)), goal = S.settings.goalMin || 150;
  var js = window.JLPTStatus ? JLPTStatus() : null;
  b.innerHTML = '<div class="today-d">'+(left > 0 ? '<b>'+left+'</b> días para DTE' : '<b>¡Ya es DTE!</b>')+'</div>'+
    '<div class="today-f">'+esc(FOCUS[now.getDay()].n)+'</div>'+
    (nx ? '<a class="today-nx" href="'+(nx[3] || "#hoy")+'" title="Siguiente bloque del plan de hoy"><span>'+nx[1].split("–")[0]+'</span>'+esc(nx[2])+'</a>' : '<div class="today-nx good">✓ Plan de hoy completo</div>')+
    sideBar("Minutos", min, goal, " min")+sideBar("Bloques del plan", done, bl.length, "")+
    (js ? sideBar("JLPT · "+(js.cur === "kana" ? "kana" : js.cur)+" → "+js.goal, js.pct, 100, "%") : "");
};
window.navSync = function(){
  var o = S.settings.navOpen || (S.settings.navOpen = {});
  $$("#nav details.grp").forEach(function(g){ if (!g.open && (o[g.dataset.g] || $("a.on", g))){ g._auto = true; g.open = true; } });
};
$$("#nav details.grp").forEach(function(g){ g.addEventListener("toggle", function(){ if (g._auto){ g._auto = false; return; } S.settings.navOpen[g.dataset.g] = g.open ? 1 : 0; save(); }); });

// ---------- Simulacros JLPT por nivel ----------
// Estructura y tiempos: páginas de simulacro de jlptsensei.com (basadas en la muestra oficial).
// Puntuación: sistema del JLPT (0–180; mínimo por sección 19, o 38 en la sección combinada de N4/N5). Verifica en jlpt.jp.
var SIMINFO = {
  N5:{sec:[["言語知識（文字・語彙） · vocabulario",25],["言語知識（文法）・読解 · gramática y lectura",50],["聴解 · comprensión auditiva (4 partes)",30]], pass:80, score:[["言語知識・読解",120,38],["聴解",60,19]]},
  N4:{sec:[["言語知識（文字・語彙） · vocabulario",30],["言語知識（文法）・読解 · gramática y lectura",60],["聴解 · comprensión auditiva (4 partes)",35]], pass:90, score:[["言語知識・読解",120,38],["聴解",60,19]]},
  N3:{sec:[["言語知識（文字・語彙） · vocabulario",30],["言語知識（文法）・読解 · gramática y lectura",70],["聴解 · comprensión auditiva (5 partes)",40]], pass:95, score:[["言語知識",60,19],["読解",60,19],["聴解",60,19]]},
  N2:{sec:[["言語知識（文字・語彙・文法）・読解 · vocabulario, gramática y lectura",105],["聴解 · comprensión auditiva (5 partes)",50]], pass:90, score:[["言語知識",60,19],["読解",60,19],["聴解",60,19]]},
  N1:{sec:[["言語知識（文字・語彙・文法）・読解 · vocabulario, gramática y lectura",110],["聴解 · comprensión auditiva (5 partes)",60]], pass:100, score:[["言語知識",60,19],["読解",60,19],["聴解",60,19]]}
};
// Simulacro oficial completo por nivel: archivos de jlptsensei.com/downloads/jlpt-nX-practice-test/ (verificados el 8-12-2026).
var SIMBASE = "https://jlptsensei.com/wp-content/uploads/2017/10/";
var SIMFILES = {
  N5:{sheet:"JLPT-N5-practice-test-answer-sheet-blank.pdf", pre:"JLPT-N5-practice-test-", key:"correct-answer-sheet.pdf", q:4},
  N4:{sheet:"JLPT-N4-practice-test-blank-answer-sheet.pdf", pre:"JLPT-N4-practice-test-", key:"correct-answer-sheet.pdf", q:4},
  N3:{sheet:"JLPT-N3-Practice-Test-blank-answer-sheet.pdf", pre:"JLPT-N3-Practice-Test-", key:"correct-answer-sheet.pdf", q:5},
  N2:{sheet:"JLPT-N2-practice-test-blank-answer-sheet.pdf", pre:"JLPT-N2-practice-test-", key:"correct-answer-sheet.pdf", q:5},
  N1:{sheet:"JLPT-N1-practice-test-blank-answer-sheet.pdf", pre:"JLPT-N1-practice-test-", key:"correct-answer-sheet.pdf", q:5}
};
// Secciones del examen con sus archivos (N5–N3: 3 secciones; N2–N1: 2 secciones)
function simSections(l){
  var F = SIMFILES[l], u = function(x){ return SIMBASE+F.pre+x+"-section.pdf"; }, I = SIMINFO[l];
  var pdf = {v:["Vocabulario 語彙", u("vocabulary")], g:["Gramática 文法", u("grammar")], r:["Lectura 読解", u("reading")], l:["Audición 聴解", u("listening")]};
  var aud = []; for (var i=1;i<=F.q;i++) aud.push(SIMBASE+l+"Q"+i+".mp3");
  if (I.sec.length === 3) return [{n:I.sec[0][0], t:I.sec[0][1], f:[pdf.v]}, {n:I.sec[1][0], t:I.sec[1][1], f:[pdf.g, pdf.r]}, {n:I.sec[2][0], t:I.sec[2][1], f:[pdf.l], a:aud}];
  return [{n:I.sec[0][0], t:I.sec[0][1], f:[pdf.v, pdf.g, pdf.r]}, {n:I.sec[1][0], t:I.sec[1][1], f:[pdf.l], a:aud}];
}
function simItems(l){
  var items = [], K = (JLPT && JLPT.kanji && JLPT.kanji[l]) || [], ex = [];
  K.forEach(function(s){ var p = s.split("|"); (p[4]||"").split("^").forEach(function(e){ var w = e.split("~"); if (w.length === 3 && /[一-鿿]/.test(w[0])) ex.push(w); }); });
  ex = shuffle(ex);
  ex.slice(0, 4).forEach(function(w){ var o = [w[1]]; ex.forEach(function(x){ if (o.length < 4 && o.indexOf(x[1]) < 0 && x[1].length === w[1].length) o.push(x[1]); }); ex.forEach(function(x){ if (o.length < 4 && o.indexOf(x[1]) < 0) o.push(x[1]); }); o = shuffle(o);
    items.push({sec:"v", q:'<div class="muted small">文字・語彙 · ¿Cómo se lee la palabra subrayada?</div><p class="jp big"><u>'+esc(w[0])+'</u></p>', o:o, a:o.indexOf(w[1]), e:esc(w[0])+' = '+esc(w[1])+' · '+esc(w[2])}); });
  var V = shuffle((window.VOCAB && VOCAB[l]) || []).map(function(s){ return s.split("|"); }).filter(function(p){ return !p[3]; });
  V.slice(0, 4).forEach(function(w){ var o = [w[2]]; V.forEach(function(x){ if (o.length < 4 && o.indexOf(x[2]) < 0) o.push(x[2]); }); o = shuffle(o);
    items.push({sec:"v", q:'<div class="muted small">文字・語彙 · ¿Qué significa?</div><p class="jp big">'+esc(w[0])+'</p>', o:o, a:o.indexOf(w[2]), e:esc(w[0])+'（'+esc(w[1])+'）'}); });
  shuffle(gEntries(l)).slice(0, 8).forEach(function(e){ var c = clozeItem(e); if (c){ c.sec = "g"; c.q = '<div class="muted small">文法 · Elige lo que va en ＿＿</div>'+c.q.replace(/<p class="muted small">[\s\S]*?<\/p>$/, ""); items.push(c); } });
  shuffle(((window.LESSONS && LESSONS[l]) || []).map(function(r, k){ return r; })).slice(0, 2).forEach(function(r){
    r.q.forEach(function(x){ var m = mixOpts(x.slice(1,4), x[4]); items.push({sec:"r", q:'<div class="muted small">読解 · Lee el texto y responde</div><div class="rd-text nofuri" style="font-size:18px">'+esc(plainJa(r.f))+'</div><p><b>'+esc(x[0])+'</b></p>', o:m.o, a:m.a, e:'<span class="muted small">'+esc(r.e)+'</span>'}); }); });
  var G = shuffle(gEntries(l));
  G.slice(0, 6).forEach(function(e){ var o = [e.t]; G.forEach(function(x){ if (o.length < 4 && o.indexOf(x.t) < 0 && x !== e) o.push(x.t); }); o = shuffle(o);
    items.push({sec:"l", say:plainJa(e.x), q:'<div class="muted small">聴解 · Escucha y elige el significado</div><p>'+sayBtn(plainJa(e.x), "ja-JP", "▶ Escuchar otra vez")+'</p>', o:o, a:o.indexOf(e.t), e:'<span class="jp">'+jaHtml(e.x)+'</span>'}); });
  return items;
}
V["ja-sim"] = function(el){
  el.innerHTML = '<p class="muted small">Una pestaña por nivel. En cada una: el simulacro oficial completo de jlptsensei (PDF por sección, audios, cronómetro y clave de respuestas) y un mini simulacro con el contenido de la app.</p><div class="chips" id="sv"></div><div id="sz"></div>';
  function draw(){
    live.forEach(clearInterval); live = [];
    var l = S.settings.simLvl || "N3", I = SIMINFO[l], H = (S.sims && S.sims[l]) || [], F = SIMFILES[l], SEC = simSections(l);
    $("#sv").innerHTML = GL.map(function(x){ return '<button class="chip'+(x===l?" on":"")+'" data-l="'+x+'">Simulacro '+x+'</button>'; }).join("");
    $$("#sv .chip").forEach(function(b){ b.onclick = function(){ S.settings.simLvl = b.dataset.l; save(); draw(); }; });
    $("#sz").innerHTML = '<div class="card"><h3 style="margin-top:0">Examen '+l+': estructura</h3><table>'+I.sec.map(function(s){ return '<tr><td class="jp" style="font-size:15px">'+esc(s[0])+'</td><td>'+s[1]+' min</td></tr>'; }).join("")+'</table>'+
      '<p class="small">Para aprobar: <b>'+I.pass+' / 180</b> y el mínimo de cada sección: '+I.score.map(function(s){ return esc(s[0])+' '+s[2]+'/'+s[1]; }).join(" · ")+'.</p></div>'+
      '<div class="card"><h3 style="margin-top:0">Simulacro oficial '+l+' (jlptsensei)</h3><p class="small">Basado en la muestra oficial del JLPT. Imprime los PDF y hazlo como el examen real: sin teléfono, con los tiempos de cada sección y una pausa entre secciones. Necesita internet para abrir los archivos y los audios.</p>'+
      '<div class="sim-sec"><h4>Antes de empezar</h4><div class="row" style="margin-top:0"><a class="btn ghost" target="_blank" href="'+SIMBASE+F.sheet+'">Hoja de respuestas en blanco (PDF)</a><a class="btn ghost" target="_blank" href="https://jlptsensei.com/downloads/jlpt-'+l.toLowerCase()+'-practice-test/">Página del simulacro</a></div></div>'+
      SEC.map(function(x, k){ return '<div class="sim-sec"><h4>Sección '+(k+1)+' · <span class="jp" style="font-size:15px">'+esc(x.n)+'</span></h4><div class="row" style="margin-top:0">'+x.f.map(function(f){ return '<a class="btn ghost" target="_blank" href="'+f[1]+'">'+esc(f[0])+' (PDF)</a>'; }).join("")+'<button class="btn" data-sec="'+k+'">Cronómetro '+x.t+' min</button><b class="sim-clk" id="sim-clk-'+k+'"></b></div>'+
        (x.a ? '<div class="sim-aud">'+x.a.map(function(a, i){ return '<span class="small">問題'+(i+1)+'</span><audio controls preload="none" src="'+a+'"></audio>'; }).join("")+'</div>' : '')+'</div>'; }).join("")+
      '<div class="sim-sec"><h4>Corregir</h4><div class="row" style="margin-top:0"><a class="btn ghost" target="_blank" href="'+SIMBASE+F.pre+F.key+'">Clave de respuestas (PDF)</a><a class="btn ghost" target="_blank" href="'+SIMBASE+F.pre+'listening-script.pdf">Guion de la audición (PDF)</a></div>'+
        '<p class="small">Anota tu porcentaje de aciertos en cada parte para estimar la puntuación:</p><div class="row">'+I.score.map(function(x, k){ return '<label class="small jp" style="font-size:14px">'+esc(x[0])+' <input type="number" min="0" max="100" class="sim-pct" data-k="'+k+'" style="width:70px"> %</label>'; }).join("")+'<button class="btn" id="sim-save">Guardar resultado</button></div><p class="small" id="sim-res"></p></div></div>'+
      '<div class="card"><h3 style="margin-top:0">Mini simulacro '+l+' (26 preguntas · 20 min)</h3><p class="small">8 de vocabulario y kanji, 8 de gramática, 4 de lectura y 6 de audio. El resultado se escala a la puntuación del JLPT para orientarte.</p><div class="row"><button class="btn" id="s-go">Empezar</button></div>'+
      (H.length ? '<h4>Historial</h4><table>'+H.slice(-8).reverse().map(function(h){ return '<tr><td>'+h.d+'</td><td>'+(h.o ? 'Oficial' : 'Mini')+'</td><td>'+h.s+' / 180</td><td class="'+(h.p?"good":"bad")+'">'+(h.p?"aprobado":"no aprobado")+'</td></tr>'; }).join("")+'</table>' : '')+'</div>';
    $("#s-go").onclick = function(){ run(l); };
    $$("[data-sec]", el).forEach(function(b){ b.onclick = function(){
      var k = +b.dataset.sec, end = Date.now() + SEC[k].t*60000, c = $("#sim-clk-"+k);
      live.forEach(clearInterval); live = []; $$(".sim-clk", el).forEach(function(x){ x.textContent = ""; });
      every(function(){ var r = Math.round((end - Date.now())/1000); c.textContent = r > 0 ? fmt(r) : "¡Tiempo!"; c.classList.toggle("bad", r <= 60); if (r <= 0){ live.forEach(clearInterval); live = []; toast("Terminó el tiempo de la sección "+(k+1)); } }, 1000);
      c.textContent = fmt(SEC[k].t*60); toast("Sección "+(k+1)+": "+SEC[k].t+" minutos");
    }; });
    $("#sim-save").onclick = function(){
      var v = $$(".sim-pct", el).map(function(i){ return Math.max(0, Math.min(100, +i.value || 0)); });
      var pts = v.map(function(p, k){ return Math.round(p/100 * I.score[k][1]); }), total = pts.reduce(function(a,b){ return a+b; }, 0);
      var pass = total >= I.pass && pts.every(function(p, k){ return p >= I.score[k][2]; });
      S.sims = S.sims || {}; (S.sims[l] = S.sims[l] || []).push({d:dkey(), s:total, p:pass, o:1}); save();
      toast("Resultado guardado: "+total+" / 180"); draw();
      $("#sim-res").innerHTML = '<b class="'+(pass?"good":"bad")+'">'+total+' / 180 · '+(pass?"aprobarías":"aún no alcanzas el aprobado")+'</b> (estimación lineal; el JLPT real usa puntuación escalada).';
    };
  }
  function run(l){
    var items = simItems(l), i = 0, ans = [], I = SIMINFO[l], z = $("#sz"), end = Date.now() + 20*60000;
    live.forEach(clearInterval); live = [];
    function clock(){ var c = $("#s-clock"); if (!c) return; var s = Math.round((end - Date.now())/1000); c.textContent = s > 0 ? fmt(s) : "Tiempo agotado"; c.classList.toggle("bad", s <= 60); }
    every(clock, 1000);
    function show(){
      if (i >= items.length) return result();
      var it = items[i];
      z.innerHTML = '<div class="card"><div class="row" style="margin-top:0;justify-content:space-between"><span class="muted small">'+(i+1)+' / '+items.length+'</span><b id="s-clock"></b></div><div class="q">'+it.q+'</div><div class="opts">'+it.o.map(function(o,k){ return '<button class="opt" data-k="'+k+'">'+esc(o)+'</button>'; }).join("")+'</div><div class="row"><button class="btn ghost" id="s-quit">Terminar ahora</button></div></div>';
      clock(); if (it.say) speak(it.say, "ja-JP", .9);
      $$(".opt", z).forEach(function(b){ b.onclick = function(){ ans[i] = +b.dataset.k === it.a; i++; show(); }; });
      $("#s-quit").onclick = function(){ if (confirm("¿Terminar el simulacro? Las preguntas sin responder cuentan como falladas.")) result(); };
    }
    function result(){
      live.forEach(clearInterval); live = []; if (window.speechSynthesis) speechSynthesis.cancel();
      function ratio(secs){ var n = 0, ok = 0; items.forEach(function(it, k){ if (secs.indexOf(it.sec) >= 0){ n++; if (ans[k]) ok++; } }); return n ? ok/n : 0; }
      var parts = I.score.length === 2 ? [ratio(["v","g","r"]), ratio(["l"])] : [ratio(["v","g"]), ratio(["r"]), ratio(["l"])];
      var pts = parts.map(function(r, k){ return Math.round(r * I.score[k][1]); }), total = pts.reduce(function(a,b){ return a+b; }, 0);
      var pass = total >= I.pass && pts.every(function(p, k){ return p >= I.score[k][2]; });
      S.sims = S.sims || {}; (S.sims[l] = S.sims[l] || []).push({d:dkey(), s:total, p:pass}); save(); rec("sim-"+l, ans.filter(Boolean).length, items.length);
      z.innerHTML = '<div class="card"><div class="big">'+total+' / 180</div><p class="'+(pass?"good":"bad")+'"><b>'+(pass ? "Aprobarías con este nivel." : "Todavía no alcanzas el aprobado.")+'</b> Aprobado: '+I.pass+' y mínimo por sección.</p><table>'+I.score.map(function(s, k){ return '<tr><td class="jp">'+esc(s[0])+'</td><td>'+pts[k]+' / '+s[1]+'</td><td class="'+(pts[k]>=s[2]?"good":"bad")+'">mín. '+s[2]+'</td></tr>'; }).join("")+'</table>'+
        '<details style="margin-top:10px"><summary>Revisar respuestas</summary>'+items.map(function(it, k){ return '<div class="g-mini"><div>'+it.q+'</div><p class="'+(ans[k]?"good":"bad")+'">'+(ans[k]?"✓":"✗")+' '+esc(it.o[it.a])+'</p><div class="small">'+(it.e||"")+'</div></div>'; }).join("")+'</details>'+
        '<div class="row"><button class="btn" id="s-again">Otro simulacro</button><button class="btn ghost" id="s-back">Volver</button></div></div>';
      $("#s-again").onclick = function(){ run(l); }; $("#s-back").onclick = draw;
    }
    show();
  }
  draw();
};

// ---------- Vistas: inglés ----------
V["en-pres"] = function(el){
  var secs = []; EN.signpost.forEach(function(p){ if (secs.indexOf(p[0]) < 0) secs.push(p[0]); });
  el.innerHTML = '<div class="card"><h3 style="margin-top:0">Ensayo cronometrado</h3><div class="row"><label class="small">Duración objetivo (min) <input type="text" id="tm" style="width:70px" value="'+S.notes.talkMin+'"></label></div><div class="row" id="sw"></div><div class="row" id="rr"></div></div>'+
   '<div class="card"><h3 style="margin-top:0">Tu guion</h3><p class="muted small">Se guarda solo. A 130 palabras por minuto se estima la duración.</p><textarea id="sc" placeholder="Good afternoon, everyone…"></textarea><div class="row"><span class="muted small" id="wc"></span><button class="btn ghost rd">▶ Escuchar guion</button></div></div>'+
   secs.map(function(s){ return '<div class="card"><h3 style="margin-top:0">'+esc(s)+'</h3>'+EN.signpost.filter(function(p){ return p[0]===s; }).map(function(p){ return '<p>'+esc(p[1])+sayBtn(p[1],"en-US")+'<br><span class="muted small">'+esc(p[2])+'</span></p>'; }).join("")+'</div>'; }).join("");
  var sc = $("#sc"); sc.value = S.notes.script;
  function wc(){ var n = (sc.value.match(/\S+/g)||[]).length; $("#wc").textContent = n+" palabras · ≈ "+(n/130).toFixed(1)+" min"; }
  sc.oninput = function(){ S.notes.script = sc.value; save(); wc(); }; wc();
  $(".rd", el).onclick = function(){ speak(sc.value || "Write your script first.", "en-US"); };
  $("#tm").onchange = function(){ S.notes.talkMin = Math.max(1, parseInt(this.value,10) || 15); save(); stopwatch($("#sw"), S.notes.talkMin); };
  stopwatch($("#sw"), S.notes.talkMin); recorder($("#rr"));
};

V["en-qa"] = function(el){
  var strat = []; EN.qa.forEach(function(p){ if (strat.indexOf(p[0]) < 0) strat.push(p[0]); });
  el.innerHTML = '<div class="card"><h3 style="margin-top:0">Simulacro de preguntas</h3><p class="muted small">La pregunta se escucha como en la sala. Intenta entenderla sin leer y responde en 45 s: agradecer → responder → dato concreto → cerrar.</p><div class="row"><button class="btn nq">Nueva pregunta</button><button class="btn ghost rp">▶ Repetir</button><label class="small"><input type="checkbox" id="showq"> Mostrar texto</label></div><p id="qq" class="hide" style="font-size:18px"></p><div class="row" id="qc"></div><div class="row" id="qr"></div></div>'+
   strat.map(function(s){ return '<div class="card"><h3 style="margin-top:0">'+esc(s)+'</h3>'+EN.qa.filter(function(p){ return p[0]===s; }).map(function(p){ return '<p>'+esc(p[1])+sayBtn(p[1],"en-US")+'</p>'; }).join("")+'</div>'; }).join("");
  var cur = "";
  function nq(){ live.forEach(clearInterval); live = []; cur = EN.hard[Math.floor(Math.random()*EN.hard.length)]; $("#qq").textContent = cur; speak(cur, "en-US"); countdown($("#qc"), 45); }
  $(".nq", el).onclick = nq; $(".rp", el).onclick = function(){ if (cur) speak(cur, "en-US"); };
  $("#showq").onchange = function(){ $("#qq").classList.toggle("hide", !this.checked); };
  recorder($("#qr"));
};

V["en-err"] = function(el){ el.innerHTML = '<div id="ez"></div>'; quiz($("#ez"), shuffle(EN.errors).map(function(x){ return {q:'<p>'+esc(x.q)+'</p>', o:x.o, a:x.a, e:esc(x.e)}; }), "en-errors"); };

V["en-pron"] = function(el){
  el.innerHTML = '<div class="card"><b>Acento de palabra.</b> Escucha y elige la sílaba tónica. Un término técnico mal acentuado confunde más que un error gramatical.</div><div id="sz"></div><div class="card"><h3 style="margin-top:0">Small talk para networking</h3>'+EN.small.map(function(p){ return '<p>'+esc(p[0])+sayBtn(p[0],"en-US")+'</p>'; }).join("")+'</div>';
  quiz($("#sz"), shuffle(EN.stress).slice(0,10).map(function(s){ return {q:'<p class="big">'+esc(s[1])+' '+sayBtn(s[1],"en-US")+'</p><p class="muted small">¿Qué sílaba lleva el acento?</p>', o:s[2], a:s[3], e:'<b>'+esc(s[0])+'</b>'}; }), "en-stress");
};

V["en-speak"] = function(el){
  var r = rng(dkey()+"s"), p = EN.speak[Math.floor(r()*EN.speak.length)];
  el.innerHTML = '<div class="card"><span class="pill">Tema de hoy</span><p id="tp" style="font-size:20px"></p><div class="row" id="sc"></div><div class="row" id="sr"></div><p class="muted small">Al escucharte: ¿estructura clara (inicio, desarrollo, cierre)? ¿conectores? ¿algún término mal acentuado? ¿muletillas?</p><button class="btn ghost ot">Otro tema</button></div><div class="card"><h3 style="margin-top:0">Todos los temas</h3>'+EN.speak.map(function(x){ return '<p>'+esc(x[0])+' <span class="muted small">('+x[1]+' s)</span></p>'; }).join("")+'</div>';
  function set(x){ live.forEach(clearInterval); live = []; $("#tp").innerHTML = esc(x[0])+sayBtn(x[0],"en-US"); countdown($("#sc"), x[1]); }
  set(p); recorder($("#sr"));
  $(".ot", el).onclick = function(){ set(EN.speak[Math.floor(Math.random()*EN.speak.length)]); };
};

// ---------- Progreso ----------
function rerender(){ var y = window.scrollY; route(); window.scrollTo(0, y); }
V["progreso"] = function(el){
  var keys = Object.keys(S.log).sort(), total = keys.reduce(function(a,k){ return a + S.log[k].min; }, 0), studied = keys.filter(function(k){ return active(S.log[k]); }).length;
  var last = []; for (var i=13;i>=0;i--){ var d = new Date(); d.setDate(d.getDate()-i); var l = S.log[dkey(d)]; last.push([d, l ? l.min : 0]); }
  var mx = Math.max(60, Math.max.apply(null, last.map(function(x){ return x[1]; })));
  var names = {"keigo-tr":"Keigo · transformar","keigo-err":"Keigo · errores","grammar":"Gramática","roleplay":"Simulaciones","reading":"Lectura","pron-ja":"Pronunciación JA","en-errors":"Errores EN","en-stress":"Acento EN"};
  el.innerHTML = '<div class="grid"><div class="stat"><span class="muted small">Racha</span><b>'+streak()+' días</b></div><div class="stat"><span class="muted small">Horas totales</span><b>'+(total/60).toFixed(1)+'</b></div><div class="stat"><span class="muted small">Días con estudio</span><b>'+studied+'</b></div></div>'+
  '<div class="card"><h3 style="margin-top:0">Últimos 14 días (minutos)</h3><div class="bar">'+last.map(function(x){ return '<div style="height:'+(x[1]/mx*100)+'%" title="'+Math.round(x[1])+' min"><span>'+x[0].getDate()+'</span></div>'; }).join("")+'</div><br></div>'+
  '<div class="card"><h3 style="margin-top:0">Precisión por área</h3><table>'+Object.keys(names).map(function(k){ var s = S.stats[k]; return '<tr><td>'+names[k]+'</td><td>'+(s && s.q ? Math.round(s.ok/s.q*100)+'% <span class="muted small">('+s.q+' respuestas)</span>' : '<span class="muted">sin datos</span>')+'</td></tr>'; }).join("")+'</table></div>'+
  '<div class="card"><h3 style="margin-top:0">Mazos</h3><table>'+Object.keys(DECKS).map(function(k){ var i = deckInfo(k); return '<tr><td>'+esc(DECKS[k].name)+'</td><td>'+i.due+' pendientes · '+i.aprendidas+' en memoria · '+i.nuevo+' sin ver</td></tr>'; }).join("")+'</table></div>'+
  '<div class="card" id="ap"><h3 style="margin-top:0">Apariencia</h3><div class="small muted">Tema</div><div class="seg" id="ap-theme" style="margin-top:6px">'+[["system","Sistema"],["light","Claro"],["dark","Oscuro"]].map(function(t){ return '<button data-t="'+t[0]+'"'+(S.settings.theme===t[0]?' class="on"':'')+'>'+t[1]+'</button>'; }).join("")+'</div>'+
   '<div class="small muted" style="margin-top:14px">Paleta de colores</div><div class="swatches" id="ap-pal">'+Object.keys(PALETTES).map(function(k){ var c = PALETTES[k][isDark()?"d":"l"]; return '<button class="sw'+(S.settings.palette===k?" on":"")+'" data-p="'+k+'"><i style="background:'+c[0]+'"></i><i style="background:'+c[1]+'"></i>'+PALETTES[k].n+'</button>'; }).join("")+'<button class="sw'+(S.settings.palette==="custom"?" on":"")+'" data-p="custom"><i style="background:'+S.settings.customA+'"></i><i style="background:'+S.settings.customB+'"></i>Personalizada</button></div>'+
   '<div class="row" id="ap-custom"'+(S.settings.palette==="custom"?"":' style="display:none"')+'><label class="small">Acento <input type="color" id="ap-a" value="'+S.settings.customA+'"></label><label class="small">Botones y selección <input type="color" id="ap-b" value="'+S.settings.customB+'"></label></div>'+
   '<p class="muted small">«Sistema» sigue el modo claro u oscuro de Windows. La paleta cambia los colores de acento en toda la app, también en la pestaña JLPT.</p></div>'+
  '<div class="card"><h3 style="margin-top:0">Ajustes</h3><div class="row"><label class="small">Velocidad de voz <input type="range" id="rt" min="0.5" max="1.2" step="0.05" value="'+S.settings.rate+'"></label><span id="rtv" class="small"></span></div><div class="row"><label class="small">Meta diaria de estudio (minutos) <input type="text" id="gm" style="width:70px" value="'+S.settings.goalMin+'"></label></div><div class="row"><label class="small">Tarjetas nuevas por día y mazo <input type="text" id="np" style="width:70px" value="'+S.settings.newPerDay+'"></label></div><div class="row"><label class="small" style="flex:1">Voz japonesa <select id="vja"></select></label><label class="small" style="flex:1">Voz inglesa <select id="ven"></select></label></div><p class="muted small">Si no aparece una voz japonesa: Windows → Configuración → Hora e idioma → Voz → Agregar voces → Japonés. Edge y Chrome también traen voces en línea.</p></div>'+
  '<div class="card"><h3 style="margin-top:0">Copia de seguridad</h3><p class="muted small">Tu progreso vive en este navegador. Exporta cada semana y abre la app siempre de la misma forma (doble clic o iniciar.bat), porque cada forma guarda por separado.</p><div class="row"><button class="btn ex">Exportar progreso</button><label class="btn ghost">Importar<input type="file" id="im" accept=".json" class="hide"></label><button class="btn red rs">Borrar todo</button></div></div>';
  $$("#ap-theme button").forEach(function(b){ b.onclick = function(){ S.settings.theme = b.dataset.t; save(); applyTheme(); rerender(); }; });
  $$("#ap-pal .sw").forEach(function(b){ b.onclick = function(){ S.settings.palette = b.dataset.p; save(); applyTheme(); rerender(); }; });
  ["a","b"].forEach(function(x){ $("#ap-"+x).oninput = function(){ S.settings["custom"+x.toUpperCase()] = this.value; S.settings.palette = "custom"; save(); applyTheme(); }; $("#ap-"+x).onchange = function(){ rerender(); }; });
  $("#rtv").textContent = S.settings.rate + "×";
  $("#rt").oninput = function(){ S.settings.rate = +this.value; $("#rtv").textContent = this.value + "×"; save(); };
  $("#gm").onchange = function(){ S.settings.goalMin = Math.max(10, parseInt(this.value,10) || 150); save(); updateSide(); toast("Meta guardada"); };
  $("#np").onchange = function(){ S.settings.newPerDay = Math.max(0, parseInt(this.value,10) || 0); save(); toast("Guardado"); };
  function fill(sel, two){ var list = voices.filter(function(v){ return v.lang.toLowerCase().indexOf(two) === 0; }); sel.innerHTML = list.length ? list.map(function(v){ return '<option'+(v.name===S.settings["voice_"+two]?" selected":"")+'>'+esc(v.name)+'</option>'; }).join("") : '<option>(ninguna instalada)</option>'; sel.onchange = function(){ S.settings["voice_"+two] = sel.value; save(); speak(two==="ja"?"こんにちは。よろしくお願いいたします。":"Hello, nice to meet you.", two==="ja"?"ja-JP":"en-US"); }; }
  fill($("#vja"),"ja"); fill($("#ven"),"en");
  $(".ex", el).onclick = function(){ var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:"application/json"})); a.download = "progreso-dte-"+dkey()+".json"; a.click(); };
  $("#im").onchange = function(){ var f = this.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function(){ try { var o = JSON.parse(rd.result); if (!o.srs || !o.log) throw 0; S = o; save(); toast("Progreso importado"); route(); } catch(e){ toast("Archivo no válido"); } }; rd.readAsText(f); };
  $(".rs", el).onclick = function(){ if (confirm("¿Borrar todo el progreso? No se puede deshacer.")){ try { localStorage.removeItem(KEY); } catch(e){} location.reload(); } };
};

// ---------- Router ----------
var TITLES = {"hoy":"Hoy","ja-keigo":"Keigo 敬語","ja-frases":"Frases de networking","ja-vocab":"Tarjetas de repaso","ja-gram":"Gramática N5 → N1","ja-rol":"Simulaciones","ja-lect":"Lecciones y lectura 読解","ja-lx":"Lecturas por estructura 読み物","ja-sim":"Simulacros JLPT 模擬試験","ja-pron":"Pronunciación 発音","ja-rec":"Sitios de japonés y JLPT","rec-libros":"Libros","rec-en":"Sitios de inglés","rec-viaje":"Sitios para el viaje","via-repaso":"Viajeros · ¿qué te dijeron?","en-pres":"Presentación oral","en-qa":"Preguntas y respuestas","en-vocab":"Academic vocabulary","en-err":"Errores frecuentes","en-pron":"Pronunciación en inglés","en-speak":"Speaking","progreso":"Progreso y ajustes"};
VIAJE.forEach(function(T){ TITLES["via-"+T.id] = "Viajeros · "+T.t; });
function route(){
  closeDrawer(); live.forEach(clearInterval); live = []; if (window.speechSynthesis) speechSynthesis.cancel();
  var r = location.hash.slice(1); if (!V[r]) r = "hoy";
  $$("#nav details a, #nav a.solo").forEach(function(a){ a.classList.toggle("on", a.getAttribute("href") === "#"+r); }); navSync(); updateSide();
  $("#title").textContent = TITLES[r]; document.title = TITLES[r] + " · Estudio DTE";
  var el = $("#view"); el.innerHTML = ""; V[r](el); window.scrollTo(0,0); sessionTick();
}
window.addEventListener("hashchange", route);
route();
})();
