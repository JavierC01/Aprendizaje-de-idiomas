(function(){
"use strict";
var DTE = new Date(2027,2,7);
var KEY = "dte-estudio-v1";
var DEF = {srs:{},log:{},stats:{},settings:{rate:0.95,newPerDay:12,mode:"prod",voice_ja:"",voice_en:"",theme:"system",palette:"clasica",customA:"#c8402f",customB:"#24407a",furi:false},notes:{script:"",talkMin:15},timerStart:0};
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
function quiz(el, items, area, done){
  var i = 0, ok = 0;
  function show(){
    if (i >= items.length){ rec(area, ok, items.length); el.innerHTML = '<div class="card"><div class="big">'+ok+' / '+items.length+'</div><p class="muted">'+(ok === items.length ? "¡Perfecto! 完璧！" : ok >= items.length*.7 ? "Muy bien. Repasa los fallos mañana." : "Vuelve a intentarlo: la repetición es la clave.")+'</p><button class="btn again">Otra ronda</button></div>'; $(".again", el).onclick = function(){ if (done) done(); else { i = 0; ok = 0; items = shuffle(items); show(); } }; return; }
    var it = items[i];
    el.innerHTML = '<div class="card"><div class="muted small">'+(i+1)+' / '+items.length+'</div><div class="q">'+it.q+'</div><div class="opts">'+it.o.map(function(o,k){ return '<button class="opt" data-k="'+k+'">'+esc(o)+'</button>'; }).join("")+'</div><div class="fb"></div></div>';
    $$(".opt", el).forEach(function(b){ b.onclick = function(){
      var k = +b.dataset.k; $$(".opt", el).forEach(function(x,j){ x.disabled = true; if (j === it.a) x.classList.add("right"); else if (j === k) x.classList.add("wrong"); });
      if (k === it.a) ok++;
      $(".fb", el).innerHTML = (k === it.a ? '<b class="good">¡Correcto!</b> ' : '<b class="bad">No exactamente.</b> ') + (it.e || "") + '<div class="row"><button class="btn nx">Siguiente →</button></div>';
      $(".nx", el).onclick = function(){ i++; show(); };
    }; });
  }
  show();
}

// ---------- Plan nocturno ----------
var FOCUS = [
  {n:"Domingo · repaso ligero", a:["Repaso ligero de la semana (tarjetas)","#ja-vocab"], b:["Lectura N2 a tu ritmo (Sō-matome N2 読解)","#ja-rec"], c:"#en-vocab"},
  {n:"Lunes · keigo", a:["Keigo: transformar 10 frases","#ja-keigo"], b:["Simulación: tarjetas y presentación personal","#ja-rol"], c:"#en-pres"},
  {n:"Martes · gramática", a:["Gramática N3/N2: quiz del día","#ja-gram"], b:["Libro: Shin Kanzen Master N3, una unidad","#ja-rec"], c:"#en-qa"},
  {n:"Miércoles · vocabulario técnico", a:["Tarjetas nuevas de vocabulario técnico","#ja-vocab"], b:["Lectura y resumen oral en 3 frases","#ja-lect"], c:"#en-vocab"},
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
  var dr = JA.drills[Math.floor(r()*JA.drills.length)], g = JA.grammar[Math.floor(r()*JA.grammar.length)], hq = EN.hard[Math.floor(r()*EN.hard.length)];
  var due = ["ja-vocab","ja-frases","ja-keigo","en-vocab"].reduce(function(a,k){ return a + deckInfo(k).due; }, 0);
  el.innerHTML =
   '<div class="card hero"><div class="muted">'+now.toLocaleDateString("es-CO",{weekday:"long",day:"numeric",month:"long"})+' · '+phase(now)+'</div><div class="big">'+(left > 0 ? "Faltan "+left+" días" : "¡Es la semana de DTE!")+'</div><div>para DTE en Yokohama (7 de marzo de 2027). Enfoque de hoy: <b>'+f.n+'</b></div></div>'+
   '<div class="grid"><div class="stat"><span class="muted small">Racha</span><b>'+streak()+' días</b></div><div class="stat"><span class="muted small">Minutos hoy</span><b>'+Math.floor(d.min)+'</b></div><div class="stat"><span class="muted small">Tarjetas pendientes</span><b>'+due+'</b></div></div>'+
   '<div class="card"><h3 style="margin-top:0">Plan de esta noche (21:00 – 23:50)</h3><div id="blocks"></div><p class="muted small">Pulsa «Iniciar sesión» arriba al empezar y páusalo al terminar para registrar tus minutos.</p></div>'+
   '<div class="card"><h3 style="margin-top:0">Reto rápido del día</h3>'+
   '<p><span class="pill">Keigo</span> <span class="jp">'+esc(dr.s)+'</span><br><span class="muted small">'+esc(dr.c)+'</span></p><details><summary>Ver respuesta</summary><p class="jp">'+esc(dr.a[0])+sayBtn(dr.a[0])+'</p><p class="muted">'+esc(dr.e)+'</p></details>'+
   '<p><span class="pill">Gramática</span> <b class="jp">'+esc(g.p)+'</b> — '+esc(g.m)+'<br><span class="jp">'+esc(g.x)+'</span>'+sayBtn(g.x)+'<br><span class="muted small">'+esc(g.t)+'</span></p>'+
   '<p><span class="pill">Q&amp;A</span> Responde en voz alta en 45 s: <b>'+esc(hq)+'</b>'+sayBtn(hq,"en-US")+'</p><div id="cd"></div></div>';
  $("#blocks").innerHTML = blocks(now).map(function(b){ var p = b[0][0] === "p", on = !!d.done[b[0]]; return '<div class="block'+(p?" pause":"")+(on?" done":"")+'">'+(p ? '<span style="width:20px"></span>' : '<input type="checkbox" data-b="'+b[0]+'"'+(on?" checked":"")+'>')+'<span class="h">'+b[1]+'</span><span class="d">'+esc(b[2])+'</span>'+(b[3] ? '<a class="btn ghost" href="'+b[3]+'">Ir</a>' : "")+'</div>'; }).join("");
  $$("#blocks input").forEach(function(c){ c.onchange = function(){ if (c.checked) d.done[c.dataset.b] = 1; else delete d.done[c.dataset.b]; save(); c.closest(".block").classList.toggle("done", c.checked); }; });
  countdown($("#cd"), 45);
};

V["ja-keigo"] = function(el){
  el.innerHTML = '<div class="chips"><button class="chip on" data-t="tr">Transformar</button><button class="chip" data-t="er">Detectar errores</button><button class="chip" data-t="tb">Tabla de verbos</button></div><div id="kz"></div>';
  var z = $("#kz");
  function tab(t){ $$(".chips .chip", el).forEach(function(c){ c.classList.toggle("on", c.dataset.t === t); }); if (t === "tb") table(); else if (t === "er") quiz(z, shuffle(JA.errors).map(function(x){ return {q:esc(x.q), o:x.o, a:x.a, e:esc(x.e)}; }), "keigo-err"); else drill(); }
  $$(".chips .chip", el).forEach(function(c){ c.onclick = function(){ tab(c.dataset.t); }; });
  function table(){ z.innerHTML = '<div class="card"><table><tr><th>Verbo</th><th>尊敬語 (el otro)</th><th>謙譲語 (yo)</th><th>Nota</th></tr>'+JA.verbs.map(function(v){ return '<tr><td class="jp">'+esc(v[0])+'</td><td class="jp">'+esc(v[1])+sayBtn(v[1].split(" / ")[0])+'</td><td class="jp">'+esc(v[2])+sayBtn(v[2].split(" / ")[0])+'</td><td class="small">'+esc(v[3])+'</td></tr>'; }).join("")+'</table></div>'; }
  function drill(){
    var items = shuffle(JA.drills, rng(dkey()+"k")).slice(0,10), i = 0, ok = 0;
    function show(){
      if (i >= items.length){ rec("keigo-tr", ok, items.length); z.innerHTML = '<div class="card"><div class="big">'+ok+' / '+items.length+'</div><button class="btn r">Otra tanda (aleatoria)</button></div>'; $(".r", z).onclick = function(){ items = shuffle(JA.drills).slice(0,10); i = 0; ok = 0; show(); }; return; }
      var it = items[i];
      z.innerHTML = '<div class="card"><div class="muted small">'+(i+1)+' / '+items.length+' · '+esc(it.c)+'</div><p class="jp big">'+esc(it.s)+'</p><input type="text" id="ans" placeholder="Escribe la versión en keigo (usa el teclado japonés)" autocomplete="off"><div class="row"><button class="btn ck">Comprobar</button><button class="btn ghost sh">No sé, mostrar</button></div><div class="fb"></div></div>';
      var inp = $("#ans", z); inp.focus();
      function reveal(user){
        var good = !!user && it.a.some(function(a){ return norm(a) === norm(user); });
        $(".fb", z).innerHTML = (good ? '<b class="good">¡Exacto!</b>' : (user ? '<b class="bad">No coincide con las respuestas guardadas.</b> Si tu versión es equivalente, márcala como correcta.' : '')) +
          '<p>'+it.a.map(function(a){ return '<span class="jp">'+esc(a)+'</span>'+sayBtn(a); }).join("<br>")+'</p><p class="muted">'+esc(it.e)+'</p><div class="row">'+(good ? '<button class="btn nx" data-ok="1">Siguiente →</button>' : '<button class="btn nx" data-ok="1">La tenía bien</button><button class="btn ghost nx" data-ok="0">Fallé, siguiente</button>')+'</div>';
        $$(".nx", z).forEach(function(b){ b.onclick = function(){ if (b.dataset.ok === "1") ok++; i++; show(); }; });
      }
      $(".ck", z).onclick = function(){ reveal(inp.value.trim()); };
      inp.onkeydown = function(e){ if (e.key === "Enter" && !e.isComposing) reveal(inp.value.trim()); };
      $(".sh", z).onclick = function(){ reveal(""); };
    }
    show();
  }
  tab(new Date().getDay() === 4 ? "er" : "tr");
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
V["ja-vocab"] = function(el){ flashView(el, ["ja-vocab","ja-frases","ja-keigo"]); };
V["en-vocab"] = function(el){ flashView(el, ["en-vocab"]); };

V["ja-gram"] = function(el){
  el.innerHTML = '<div class="row"><button class="btn qz">Quiz del día (8 preguntas)</button><button class="btn ghost qa">Quiz aleatorio</button></div><p class="muted small">Temario según las listas N3/N2 de JLPTMatome y JLPT Sensei; ejemplos propios orientados a ingeniería y congresos.</p><div id="gz"></div><div id="gl"></div>';
  function mk(list){ return list.map(function(g){ return {q:'<p class="jp big">'+esc(g.q)+'</p>', o:g.o, a:g.a, e:'<b class="jp">'+esc(g.p)+'</b> ('+g.n+'): '+esc(g.m)+'.<br><span class="jp">'+esc(g.x)+'</span>'+sayBtn(g.x)+'<br><span class="muted small">'+esc(g.t)+'</span>'}; }); }
  $(".qz", el).onclick = function(){ quiz($("#gz"), mk(shuffle(JA.grammar, rng(dkey()+"g")).slice(0,8)), "grammar"); };
  $(".qa", el).onclick = function(){ quiz($("#gz"), mk(shuffle(JA.grammar).slice(0,8)), "grammar"); };
  $("#gl").innerHTML = JA.grammar.map(function(g){ return '<details class="card"><summary><span class="jp">'+esc(g.p)+'</span> <span class="pill">'+g.n+'</span> <span class="muted">'+esc(g.m)+'</span></summary><p class="muted small">Forma: <span class="jp">'+esc(g.f)+'</span></p><p class="jp">'+esc(g.x)+sayBtn(g.x)+'</p><p class="muted">'+esc(g.t)+'</p></details>'; }).join("");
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
function sentences(t){ return t.match(/[^。]+。?/g) || [t]; }
function rubyHtml(f){ return esc(f).replace(/([^\s{}、。「」（）・]+?)\{([^}]+)\}/g, function(m, k, r){ var kk = k.match(/[一-鿿々〆ヶ]+$/); if (!kk) return m; var pre = k.slice(0, k.length - kk[0].length); return pre+'<ruby>'+kk[0]+'<rt>'+r+'</rt></ruby>'; }); }
V["ja-lect"] = function(el){
  el.innerHTML = '<div class="chips" id="ll"></div><div id="lz"></div>';
  $("#ll").innerHTML = JA.readings.map(function(r,i){ return '<button class="chip" data-i="'+i+'">'+esc(r.t)+'</button>'; }).join("");
  $$("#ll .chip").forEach(function(b){ b.onclick = function(){ $$("#ll .chip").forEach(function(x){ x.classList.toggle("on", x===b); }); show(+b.dataset.i); }; });
  var token = 0;
  function stop(){ token++; if (window.speechSynthesis) speechSynthesis.cancel(); $$(".rd-s.on").forEach(function(x){ x.classList.remove("on"); }); var pb = $("#rd-play"); if (pb) pb.textContent = "▶ Leer todo"; }
  function show(i){
    live.forEach(clearInterval); live = []; stop();
    var r = JA.readings[i], plain = sentences(r.j), furi = JA.furi && JA.furi[i] ? sentences(JA.furi[i]) : null;
    if (furi && furi.length !== plain.length) furi = null;
    var z = $("#lz");
    z.innerHTML = '<div class="card"><h3 class="jp" style="margin-top:0">'+esc(r.t)+'</h3>'+
      '<div class="row" style="margin-top:0"><label class="switch"><input type="checkbox" id="rd-furi"'+(S.settings.furi?" checked":"")+(furi?"":" disabled")+'> Furigana</label>'+
      '<label class="switch"><input type="checkbox" id="rd-slow"> Lento</label></div>'+
      '<div class="rd-text'+(S.settings.furi?"":" nofuri")+'" id="rd-text">'+plain.map(function(p,k){ return '<span class="rd-s" data-k="'+k+'" title="Toca para escuchar esta frase">'+(furi ? rubyHtml(furi[k]) : esc(p))+'</span>'; }).join("")+'</div>'+
      '<p class="muted small">Toca una frase para escucharla sola.</p>'+
      '<div class="row"><button class="btn" id="rd-play">▶ Leer todo</button><button class="btn ghost" id="rd-stop">■ Detener</button></div>'+
      '<details style="margin-top:12px"><summary>Traducción</summary><p class="muted">'+esc(r.e)+'</p></details></div>'+
      '<div class="card"><b>Graba tu lectura.</b> Lee el texto en voz alta, escucha tu grabación y compárala con la lectura de la app. Fíjate en las vocales largas, las consonantes dobles (っ) y las pausas en cada 「、」.<div class="row" id="rd-rec"></div></div>'+
      '<div id="lq"></div><div class="card"><b>Después:</b> resume el texto en voz alta en 3 frases en japonés (60 s).<div class="row" id="lc"></div><div class="row" id="lr"></div></div>';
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
    quiz($("#lq"), r.q.map(function(x){ return {q:'<p class="jp">'+esc(x.q)+'</p>', o:x.o, a:x.a}; }), "reading");
    countdown($("#lc"), 60); recorder($("#lr"));
  }
  $("#ll .chip").click();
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

V["ja-rec"] = function(el){
  el.innerHTML = '<div class="card"><h3 style="margin-top:0">Tus libros (carpeta Japones)</h3><p class="muted small">Se abren en el navegador porque la app está dentro de la misma carpeta.</p><table>'+JA.books.map(function(b){ return '<tr><td><a href="../'+encodeURIComponent(b[0])+'" target="_blank">'+esc(b[0].replace(/^\(日本語総まとめ\).*? - /,""))+'</a></td><td class="small">'+esc(b[1])+'</td></tr>'; }).join("")+'</table></div><div class="card"><h3 style="margin-top:0">Sitios de referencia</h3><table>'+JA.resources.map(function(r){ return '<tr><td><a href="'+r[1]+'" target="_blank">'+esc(r[0])+'</a></td><td class="small">'+esc(r[2])+'</td></tr>'; }).join("")+'</table></div>';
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
  '<div class="card"><h3 style="margin-top:0">Ajustes</h3><div class="row"><label class="small">Velocidad de voz <input type="range" id="rt" min="0.5" max="1.2" step="0.05" value="'+S.settings.rate+'"></label><span id="rtv" class="small"></span></div><div class="row"><label class="small">Tarjetas nuevas por día y mazo <input type="text" id="np" style="width:70px" value="'+S.settings.newPerDay+'"></label></div><div class="row"><label class="small" style="flex:1">Voz japonesa <select id="vja"></select></label><label class="small" style="flex:1">Voz inglesa <select id="ven"></select></label></div><p class="muted small">Si no aparece una voz japonesa: Windows → Configuración → Hora e idioma → Voz → Agregar voces → Japonés. Edge y Chrome también traen voces en línea.</p></div>'+
  '<div class="card"><h3 style="margin-top:0">Copia de seguridad</h3><p class="muted small">Tu progreso vive en este navegador. Exporta cada semana y abre la app siempre de la misma forma (doble clic o iniciar.bat), porque cada forma guarda por separado.</p><div class="row"><button class="btn ex">Exportar progreso</button><label class="btn ghost">Importar<input type="file" id="im" accept=".json" class="hide"></label><button class="btn red rs">Borrar todo</button></div></div>';
  $$("#ap-theme button").forEach(function(b){ b.onclick = function(){ S.settings.theme = b.dataset.t; save(); applyTheme(); rerender(); }; });
  $$("#ap-pal .sw").forEach(function(b){ b.onclick = function(){ S.settings.palette = b.dataset.p; save(); applyTheme(); rerender(); }; });
  ["a","b"].forEach(function(x){ $("#ap-"+x).oninput = function(){ S.settings["custom"+x.toUpperCase()] = this.value; S.settings.palette = "custom"; save(); applyTheme(); }; $("#ap-"+x).onchange = function(){ rerender(); }; });
  $("#rtv").textContent = S.settings.rate + "×";
  $("#rt").oninput = function(){ S.settings.rate = +this.value; $("#rtv").textContent = this.value + "×"; save(); };
  $("#np").onchange = function(){ S.settings.newPerDay = Math.max(0, parseInt(this.value,10) || 0); save(); toast("Guardado"); };
  function fill(sel, two){ var list = voices.filter(function(v){ return v.lang.toLowerCase().indexOf(two) === 0; }); sel.innerHTML = list.length ? list.map(function(v){ return '<option'+(v.name===S.settings["voice_"+two]?" selected":"")+'>'+esc(v.name)+'</option>'; }).join("") : '<option>(ninguna instalada)</option>'; sel.onchange = function(){ S.settings["voice_"+two] = sel.value; save(); speak(two==="ja"?"こんにちは。よろしくお願いいたします。":"Hello, nice to meet you.", two==="ja"?"ja-JP":"en-US"); }; }
  fill($("#vja"),"ja"); fill($("#ven"),"en");
  $(".ex", el).onclick = function(){ var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:"application/json"})); a.download = "progreso-dte-"+dkey()+".json"; a.click(); };
  $("#im").onchange = function(){ var f = this.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function(){ try { var o = JSON.parse(rd.result); if (!o.srs || !o.log) throw 0; S = o; save(); toast("Progreso importado"); route(); } catch(e){ toast("Archivo no válido"); } }; rd.readAsText(f); };
  $(".rs", el).onclick = function(){ if (confirm("¿Borrar todo el progreso? No se puede deshacer.")){ try { localStorage.removeItem(KEY); } catch(e){} location.reload(); } };
};

// ---------- Router ----------
var TITLES = {"hoy":"Hoy","ja-keigo":"Keigo 敬語","ja-frases":"Frases de networking","ja-vocab":"Tarjetas de repaso","ja-gram":"Gramática N3 / N2","ja-rol":"Simulaciones","ja-lect":"Lectura 読解","ja-pron":"Pronunciación 発音","ja-rec":"Libros y recursos","en-pres":"Presentación oral","en-qa":"Preguntas y respuestas","en-vocab":"Academic vocabulary","en-err":"Errores frecuentes","en-pron":"Pronunciación en inglés","en-speak":"Speaking","progreso":"Progreso y ajustes"};
function route(){
  live.forEach(clearInterval); live = []; if (window.speechSynthesis) speechSynthesis.cancel();
  var r = location.hash.slice(1); if (!V[r]) r = "hoy";
  $$("#nav a").forEach(function(a){ a.classList.toggle("on", a.getAttribute("href") === "#"+r); });
  $("#title").textContent = TITLES[r]; document.title = TITLES[r] + " · Estudio DTE";
  var el = $("#view"); el.innerHTML = ""; V[r](el); window.scrollTo(0,0); sessionTick();
}
window.addEventListener("hashchange", route);
route();
})();
