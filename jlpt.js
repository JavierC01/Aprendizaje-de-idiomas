// Pestaña «JLPT N5 → N1» (meta N2). Se carga ANTES de app.js: atiende la ruta #jlpt y deja el resto al router principal.
(function(){
"use strict";
var KEY = "dte-jlpt-v1";
var J;
try { J = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch(e) { J = {}; }
J.box = J.box || {}; J.kana = J.kana || {ok:false, best:0}; J.tests = J.tests || [];
J.settings = J.settings || {}; if (!J.settings.lvl) J.settings.lvl = "N5"; if (!J.settings.tab) J.settings.tab = "kanji"; if (!J.settings.per) J.settings.per = 10;
function save(){ try { localStorage.setItem(KEY, JSON.stringify(J)); } catch(e) {} }

var $ = function(s, el){ return (el || document).querySelector(s); };
var $$ = function(s, el){ return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]; }); }
function shuffle(a){ a = a.slice(); for (var i=a.length-1;i>0;i--){ var j = Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
function norm(s){ return String(s).replace(/[\s　、。，．,.!！?？「」]/g,""); }
function split(s){ return s.split("|"); }
var L = JLPT.levels;

// ---------- Voz (reutiliza la voz y la velocidad elegidas en Ajustes de la app) ----------
function appSettings(){ try { return (JSON.parse(localStorage.getItem("dte-estudio-v1") || "{}").settings) || {}; } catch(e){ return {}; } }
function jaVoices(){ return window.speechSynthesis ? speechSynthesis.getVoices().filter(function(v){ return v.lang.toLowerCase().replace("_","-").indexOf("ja") === 0; }) : []; }
function speak(t, slow){
  if (!window.speechSynthesis) return;
  var st = appSettings(), u = new SpeechSynthesisUtterance(String(t));
  u.lang = "ja-JP"; var vs = jaVoices(); var v = vs.filter(function(x){ return x.name === st.voice_ja; })[0] || vs[0]; if (v) u.voice = v;
  u.rate = slow ? 0.7 : (st.rate || 0.95); speechSynthesis.cancel(); speechSynthesis.speak(u);
}
function say(t, label, slow){ return '<button class="say jl-say" data-t="'+esc(t)+'"'+(slow?' data-slow="1"':'')+'>'+(label||"▶")+'</button>'; }
document.addEventListener("click", function(e){ var b = e.target.closest && e.target.closest(".jl-say"); if (b){ e.stopPropagation(); speak(b.dataset.t, !!b.dataset.slow); } }, true);

// ---------- Conjugación ----------
var A={"う":"わ","く":"か","ぐ":"が","す":"さ","つ":"た","ぬ":"な","ぶ":"ば","む":"ま","る":"ら"},
    I={"う":"い","く":"き","ぐ":"ぎ","す":"し","つ":"ち","ぬ":"に","ぶ":"び","む":"み","る":"り"},
    E={"う":"え","く":"け","ぐ":"げ","す":"せ","つ":"て","ぬ":"ね","ぶ":"べ","む":"め","る":"れ"},
    O={"う":"お","く":"こ","ぐ":"ご","す":"そ","つ":"と","ぬ":"の","ぶ":"ぼ","む":"も","る":"ろ"},
    TE={"う":"って","つ":"って","る":"って","く":"いて","ぐ":"いで","す":"して","ぬ":"んで","ぶ":"んで","む":"んで"};
var FORMS = [["masu","ます形 · cortés"],["te","て形"],["ta","た形 · pasado"],["nai","ない形 · negativo"],["pot","可能形 · potencial"],["vol","意向形 · volitivo"]];
function godan(s, f, iku){
  var b = s.slice(0,-1), u = s.slice(-1);
  if (f === "masu") return b+I[u]+"ます";
  if (f === "nai") return b+A[u]+"ない";
  if (f === "pot") return b+E[u]+"る";
  if (f === "vol") return b+O[u]+"う";
  var te = iku ? b+"って" : b+TE[u];
  return f === "te" ? te : te.replace(/て$/,"た").replace(/で$/,"だ");
}
function ichidan(s, f){ var b = s.slice(0,-1); return b + {masu:"ます",te:"て",ta:"た",nai:"ない",pot:"られる",vol:"よう"}[f]; }
function conj(v, f){
  if (v.g === "3" && v.r === "する"){ var x = {masu:"します",te:"して",ta:"した",nai:"しない",pot:"できる",vol:"しよう"}[f]; return [x,x]; }
  if (v.g === "3"){ var w = {masu:"ます",te:"て",ta:"た",nai:"ない",pot:"られる",vol:"よう"}[f], k = (f==="nai"||f==="pot"||f==="vol") ? "こ" : "き"; return ["来"+w, k+w]; }
  if (v.g === "2") return [ichidan(v.w, f), ichidan(v.r, f)];
  var iku = /行く$/.test(v.w); return [godan(v.w, f, iku), godan(v.r, f, iku)];
}
function verb(lvl, i){ var p = split(JLPT.verbs[lvl][i]); return {w:p[0], r:p[1], g:p[2], m:p[3], s:p[4]==="s"}; }
function formsOf(v){ return FORMS.filter(function(f){ return !(v.s && (f[0]==="pot"||f[0]==="vol")); }); }
var GROUP = {"1":"Grupo 1 (godan)","2":"Grupo 2 (ichidan)","3":"Irregular"};
var FORM_ES = {masu:"forma cortés", te:"forma て (enlazar, pedir)", ta:"pasado", nai:"negativo", pot:"potencial (poder)", vol:"volitivo (hagamos…)"};
// Verbo de ejemplo para la pista: mismo grupo, otro verbo, sin excepciones (行く) y con la forma disponible
function sample(v, f){
  var pool = [];
  L.forEach(function(l){ JLPT.verbs[l].forEach(function(_, j){ var x = verb(l, j); if (x.w !== v.w && x.g === v.g && !/行く$/.test(x.w) && !(x.s && (f === "pot" || f === "vol"))) pool.push(x); }); });
  var same = pool.filter(function(x){ return x.w.slice(-1) === v.w.slice(-1); });
  return same.length ? pick(same) : (pool.length ? pick(pool) : null);
}

// ---------- Kanji N5–N1 (data-kanji.js) ----------
// Cada kanji: {c, on, kun, m, ex:[[palabra, lectura, glosa]], lvl}
var KMAP = {};
// Etiqueta de uso (data-kanji.js): común, nombre propio o arcaico
var USO = JLPT.kanjiUso || {nombre:"", arcaico:""};
function usoOf(c){ return USO.arcaico.indexOf(c) >= 0 ? "arcaico" : USO.nombre.indexOf(c) >= 0 ? "nombre" : "comun"; }
var USO_TXT = {comun:"Uso común", nombre:"Nombre propio", arcaico:"Arcaico / raro"};
function usoPill(k){ return '<span class="pill uso-'+k.uso+'">'+USO_TXT[k.uso]+'</span>'; }
function parseK(s, lvl){ var p = split(s); return {c:p[0], on:p[1], kun:p[2], m:p[3], lvl:lvl, uso:usoOf(p[0]), ex:(p[4] ? p[4].split("^").map(function(e){ return e.split("~"); }) : [])}; }
L.forEach(function(l){ (JLPT.kanji[l] || []).forEach(function(s){ var k = parseK(s, l); KMAP[k.c] = k; }); });
function klist(lvl){ return (JLPT.kanji[lvl] || []).map(function(s){ return KMAP[s.charAt(0)]; }); }
// N1: compuestas generadas con las palabras de ejemplo de sus kanji
["compounds","verbs","sentences"].forEach(function(k){ L.forEach(function(l){ if (!JLPT[k][l]) JLPT[k][l] = []; }); });
if (!JLPT.compounds.N1.length){
  var seenW = {};
  klist("N1").forEach(function(k){ k.ex.forEach(function(e){ if (e[0].length >= 2 && !seenW[e[0]] && e[0].indexOf(k.c) >= 0 && /[一-鿿]/.test(e[0])){ seenW[e[0]] = 1; JLPT.compounds.N1.push(e[0]+"|"+e[1]+"|"+e[2]); } }); });
}

// Migración: el progreso de kanji antes se guardaba por posición en la lista anterior; ahora por carácter
(function migrate(){
  if (!JLPT.kanjiOld) return; var ch = false;
  Object.keys(J.box).forEach(function(id){
    var m = /^(N\d)\.k\.(\d+)$/.exec(id); if (!m) return;
    var old = JLPT.kanjiOld[m[1]] && JLPT.kanjiOld[m[1]][+m[2]], c = old && old.charAt(0), k = c && KMAP[c];
    if (k){ var nid = k.lvl+".k."+c; if (!J.box[nid] || J.box[nid][0] < J.box[id][0]) J.box[nid] = J.box[id]; }
    delete J.box[id]; ch = true;
  });
  if (ch) save();
})();
// Migración: kanji que cambiaron de nivel (revisión con jlptsensei.com) conservan su progreso
(function relevel(){
  var ch = false;
  Object.keys(J.box).forEach(function(id){
    var m = /^(Nd).k.(.)$/.exec(id), k = m && KMAP[m[2]]; if (!k || k.lvl === m[1]) return;
    var nid = k.lvl+".k."+k.c; if (!J.box[nid] || J.box[nid][0] < J.box[id][0]) J.box[nid] = J.box[id];
    delete J.box[id]; ch = true;
  });
  if (ch) save();
})();

// ---------- Progreso (cajas de Leitner) ----------
var INT = [0,1,2,4,8,16];
function ids(lvl, type){
  var out = [];
  if (type === "k") return klist(lvl).map(function(k){ return lvl+".k."+k.c; });
  if (type === "a"){ JLPT.compounds[lvl].forEach(function(_,i){ out.push(lvl+".a.c"+i); }); JLPT.sentences[lvl].forEach(function(_,i){ out.push(lvl+".a.s"+i); }); return out; }
  var n = type === "c" ? JLPT.compounds[lvl].length : type === "v" ? JLPT.verbs[lvl].length : JLPT.sentences[lvl].length;
  for (var i=0;i<n;i++) out.push(lvl+"."+type+"."+i); return out;
}
function idx(id){ return +id.split(".").pop().replace(/\D/g,""); }
function kOf(id){ return KMAP[id.split(".").pop()]; }
function grade(id, ok){
  var b = J.box[id] ? J.box[id][0] : 0, nb = ok ? Math.min(5, b+1) : Math.max(0, b-2), now = Date.now();
  J.box[id] = [nb, (ok && nb > 0) ? now + INT[nb]*864e5 : now + 10*60000]; save();
}
function mastered(id){ return J.box[id] && J.box[id][0] >= 3; }
var TYPES = [["k","Kanji"],["c","Compuestas"],["v","Verbos"],["s","Oraciones"],["a","Audio"]];
function progress(lvl){
  var r = {}, sum = 0, n = 0;
  TYPES.forEach(function(t){ var a = ids(lvl, t[0]), m = a.filter(mastered).length; r[t[0]] = [m, a.length]; if (a.length){ sum += m/a.length; n++; } });
  r.pct = n ? Math.round(sum/n*100) : 0; return r;
}
function queue(lvl, type){
  var now = Date.now(), all = ids(lvl, type);
  var due = shuffle(all.filter(function(id){ return J.box[id] && J.box[id][1] <= now; }));
  var nw = all.filter(function(id){ return !J.box[id]; });
  return due.concat(nw).slice(0, J.settings.per);
}
function current(){ if (!J.kana.ok) return "kana"; for (var i=0;i<L.length;i++) if (progress(L[i]).pct < 80) return L[i]; return "N1"; }
// Resumen para la barra lateral: nivel actual y avance medio de N5 hasta la meta
window.JLPTStatus = function(){ var g = L.indexOf(JLPT.goal), sum = 0; for (var i=0;i<=g;i++) sum += progress(L[i]).pct; return {cur:current(), goal:JLPT.goal, pct:Math.round(sum/(g+1))}; };

// ---------- Estilos propios ----------
var css = document.createElement("style");
css.textContent = "main{min-width:0}.jl-scroll{overflow-x:auto}.jl-steps{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin-top:10px}.jl-step{border:1px solid var(--line);border-radius:12px;padding:10px;background:var(--soft);font-size:13px}.jl-step b{display:block;font-size:18px}.jl-step.cur{border-color:var(--accent);box-shadow:0 0 0 2px color-mix(in srgb,var(--accent) 30%,transparent)}.jl-step.goal b:after{content:' · meta';font-size:11px;color:var(--accent);font-weight:600}.jl-step.adv b:after{content:' · avanzado';font-size:11px;color:var(--muted);font-weight:600}.jl-rd{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:14px;width:100%;max-width:620px;align-self:center}.flash .fb{width:100%;max-width:620px;align-self:center}.jl-rd .opt{text-align:center;font-size:19px;line-height:1.5;padding:12px}.jl-rd .opt small{display:block;font-size:12px;color:var(--muted);font-family:system-ui,sans-serif}.jl-ex{text-align:left;background:var(--soft);border-radius:10px;padding:10px 12px;margin-top:10px}.jl-target{display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;margin:12px 0 6px;padding:16px;border-radius:14px;background:var(--soft)}.jl-target .v{font-family:var(--jp);font-size:34px}.jl-target .ar{font-size:30px;color:var(--muted)}.jl-target .f{font-family:var(--jp);font-size:40px;font-weight:700;color:var(--accent);line-height:1.1;text-align:center}.jl-target .f small{display:block;font-family:system-ui,sans-serif;font-size:14px;font-weight:600;color:var(--ink)}.jl-hintx{text-align:center;color:var(--muted);font-size:14px;margin-bottom:10px}.jl-hintx b{font-family:var(--jp);color:var(--ink);font-size:17px}.jl-in{font-size:22px!important;text-align:center}.jl-bar{height:8px;background:var(--line);border-radius:99px;overflow:hidden;margin-top:6px}.jl-bar i{display:block;height:100%;background:var(--good)}.jl-tiles{display:flex;flex-wrap:wrap;gap:8px;min-height:52px;padding:8px;border:1px dashed var(--line);border-radius:10px;margin:8px 0}.jl-tile{font-family:var(--jp);font-size:18px;border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:9px;padding:6px 12px;cursor:pointer}.jl-tile:hover{border-color:var(--accent2)}.jl-kanji{font-family:var(--jp);font-size:84px;line-height:1.15}.jl-dots span{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--line);margin-right:2px}.jl-dots span.on{background:var(--good)}.jl-sub{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin-top:6px;font-size:11px;color:var(--muted)}@media(max-width:760px){.jl-steps{grid-template-columns:repeat(2,1fr)}.jl-kanji{font-size:64px}.jl-rd{grid-template-columns:1fr}.jl-target .v{font-size:26px}.jl-target .f{font-size:32px}}";
document.head.appendChild(css);

// ---------- Integración con el router de la app ----------
var on = false;
function mine(){ return location.hash === "#jlpt"; }
window.addEventListener("hashchange", function(e){
  if (mine()){ e.stopImmediatePropagation(); render(); }
  else if (on){ on = false; if (window.speechSynthesis) speechSynthesis.cancel(); }
});
document.addEventListener("DOMContentLoaded", function(){ if (mine()) render(); });

function render(){
  on = true; if (window.speechSynthesis) speechSynthesis.cancel();
  $$("#nav details a, #nav a.solo").forEach(function(a){ a.classList.toggle("on", a.getAttribute("href") === "#jlpt"); }); if (window.navSync) navSync(); if (window.updateSide) updateSide();
  $("#title").textContent = "JLPT N5 → N1"; document.title = "JLPT · Estudio DTE";
  $("#view").innerHTML = '<div class="card" id="jl-path"></div><div class="chips" id="jl-lv"></div><div class="chips" id="jl-tabs"></div><div id="jl-area"></div>';
  drawPath(); drawLevels(); drawTabs(); window.scrollTo(0,0);
}

function drawPath(){
  var el = $("#jl-path"); if (!el) return;
  var cur = current(), last = {};
  J.tests.forEach(function(t){ last[t.lvl] = t; });
  var steps = '<div class="jl-step'+(cur==="kana"?" cur":"")+'"><b>かな</b>'+(J.kana.ok ? '<span class="good">✓ Hiragana y katakana</span>' : 'Pendiente de confirmar')+'<div class="jl-bar"><i style="width:'+(J.kana.ok?100:J.kana.best*5)+'%"></i></div></div>' +
    L.map(function(l){ var p = progress(l), t = last[l];
      return '<div class="jl-step'+(cur===l?" cur":"")+(l===JLPT.goal?" goal":"")+(l==="N1"?" adv":"")+'"><b>'+l+'</b>'+p.pct+'% dominado'+(t ? '<br><span class="muted">Simulacro: '+Math.round(t.ok/t.n*100)+'%</span>' : '')+'<div class="jl-bar"><i style="width:'+p.pct+'%"></i></div><div class="jl-sub">'+TYPES.map(function(x){ return p[x[0]][1] ? '<span title="'+x[1]+'">'+x[1][0]+' '+p[x[0]][0]+'/'+p[x[0]][1]+'</span>' : '<span title="'+x[1]+': no aplica">'+x[1][0]+' —</span>'; }).join("")+'</div></div>'; }).join("");
  var msg = cur === "kana" ? "Empieza confirmando hiragana y katakana (pestaña «Kana»)." : (progress("N2").pct >= 80 && cur === "N1" ? "¡Meta N2 alcanzada! Si quieres seguir, N1 es el siguiente paso." : progress("N1").pct >= 80 ? "¡Recorrido completo hasta N1!" : "Nivel recomendado ahora: <b>"+cur+"</b>. Un nivel se da por superado al dominar el 80 %.");
  el.innerHTML = '<div class="row" style="margin-top:0"><b style="flex:1">Tu recorrido: N5 → N1 (meta N2)</b><button class="btn ghost jl-ex">Exportar</button><label class="btn ghost">Importar<input type="file" accept=".json" class="hide jl-im"></label></div><div class="muted small">'+msg+' «Dominado» = respondido bien en 3 repasos espaciados.</div><div class="jl-steps">'+steps+'</div>';
  $(".jl-ex", el).onclick = function(){ var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(J,null,1)],{type:"application/json"})); a.download = "progreso-jlpt.json"; document.body.appendChild(a); a.click(); a.remove(); };
  $(".jl-im", el).onchange = function(){ var f = this.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function(){ try { var o = JSON.parse(rd.result); if (!o.box) throw 0; J = o; save(); render(); } catch(e){ alert("Archivo no válido"); } }; rd.readAsText(f); };
}
function drawLevels(){
  $("#jl-lv").innerHTML = '<button class="chip'+(J.settings.tab==="kana"?" on":"")+'" data-l="kana">Kana</button>' + L.map(function(l){ return '<button class="chip'+(J.settings.lvl===l && J.settings.tab!=="kana"?" on":"")+'" data-l="'+l+'">'+l+'</button>'; }).join("");
  $$("#jl-lv .chip").forEach(function(b){ b.onclick = function(){ if (b.dataset.l === "kana") J.settings.tab = "kana"; else { J.settings.lvl = b.dataset.l; if (J.settings.tab === "kana") J.settings.tab = "kanji"; } save(); drawLevels(); drawTabs(); }; });
}
var TABS = [["kanji","Lectura de kanji"],["comp","Palabras compuestas"],["verb","Verbos"],["sent","Formar oraciones"],["audio","Audio"],["test","Simulacro"],["list","Listas"]];
function drawTabs(){
  var t = $("#jl-tabs");
  if (J.settings.tab === "kana"){ t.innerHTML = ""; kanaTab($("#jl-area")); return; }
  var lv = J.settings.lvl, avail = TABS.filter(function(x){ return !((x[0]==="verb" && !JLPT.verbs[lv].length) || (x[0]==="sent" && !JLPT.sentences[lv].length)); });
  if (!avail.some(function(x){ return x[0] === J.settings.tab; })) J.settings.tab = "kanji";
  t.innerHTML = avail.map(function(x){ return '<button class="chip'+(J.settings.tab===x[0]?" on":"")+'" data-t="'+x[0]+'">'+x[1]+'</button>'; }).join("") + (avail.length < TABS.length ? '<span class="muted small" style="align-self:center">En '+lv+' no hay verbos ni oraciones; practica kanji, compuestas y audio.</span>' : '');
  $$("#jl-tabs .chip").forEach(function(b){ b.onclick = function(){ J.settings.tab = b.dataset.t; save(); drawTabs(); }; });
  var area = $("#jl-area"), lvl = J.settings.lvl;
  ({kanji:kanjiTab, comp:compTab, verb:verbTab, sent:sentTab, audio:audioTab, test:testTab, list:listTab})[J.settings.tab](area, lvl);
}
function done(area, ok, n, again){
  drawPath();
  area.innerHTML = '<div class="card"><div class="big">'+ok+' / '+n+'</div><p class="muted">'+(n ? (ok===n ? "¡Perfecto! 完璧！" : "Los fallos volverán en 10 minutos; los aciertos, en unos días.") : "No hay elementos pendientes en este momento. Vuelve más tarde o prueba otra sección.")+'</p><button class="btn jl-again">Otra ronda</button></div>';
  $(".jl-again", area).onclick = again;
}
function head(lvl, title, i, n){ return '<div class="muted small">'+lvl+' · '+title+' · '+(i+1)+' / '+n+'</div>'; }
// ---------- 1. Lectura de kanji (fichas de respuesta + ejemplo con audio) ----------
function firstN(s, n){ return s === "—" ? [] : s.split("、").slice(0, n); }
function rdLabel(k){ var on = firstN(k.on, 2), kun = firstN(k.kun, 2); return {on:on.join("・") || "—", kun:kun.join("・") || "—", key:on.join("・")+"/"+kun.join("・")}; }
// Distractores: kanji del mismo nivel; primero los que comparten un on'yomi (obliga a fijarse en el kun'yomi)
function rdOptions(k, lvl){
  var mine = rdLabel(k), onSet = firstN(k.on, 3), pool = klist(lvl).filter(function(x){ return x.c !== k.c && rdLabel(x).key !== mine.key; });
  var near = shuffle(pool.filter(function(x){ return firstN(x.on, 3).some(function(o){ return onSet.indexOf(o) >= 0; }); })).slice(0, 2);
  var rest = shuffle(pool.filter(function(x){ return near.indexOf(x) < 0; })), out = near.slice(), keys = [mine.key].concat(near.map(function(x){ return rdLabel(x).key; }));
  for (var i = 0; i < rest.length && out.length < 3; i++){ var lb = rdLabel(rest[i]).key; if (keys.indexOf(lb) < 0){ out.push(rest[i]); keys.push(lb); } }
  return shuffle([k].concat(out));
}
function exHtml(k){
  if (!k.ex.length) return '<p class="muted small">Sin palabra de ejemplo para este kanji.</p>';
  return '<div class="jl-ex">'+k.ex.map(function(e, n){ return '<div'+(n ? ' style="margin-top:6px"' : '')+'><span class="jp">'+esc(e[0])+'</span> <span class="read">'+esc(e[1])+'</span>'+say(e[1])+say(e[1],"▶ Lento",true)+'<div class="muted small">'+esc(e[2])+'</div></div>'; }).join("")+'</div>';
}
function kanjiTab(area, lvl){
  var q = queue(lvl, "k"), i = 0, ok = 0;
  function show(){
    if (i >= q.length) return done(area, ok, q.length, function(){ kanjiTab(area, lvl); });
    var k = kOf(q[i]), opts = rdOptions(k, lvl);
    area.innerHTML = '<div class="card flash">'+head(lvl,"Lectura de kanji",i,q.length)+'<div class="jl-kanji">'+esc(k.c)+'</div><p class="muted small">¿Cuáles son las lecturas de este kanji?</p>'+
      '<div class="jl-rd">'+opts.map(function(o){ var lb = rdLabel(o); return '<button class="opt" data-c="'+esc(o.c)+'"><small>音読み</small>'+esc(lb.on)+'<small>訓読み</small>'+esc(lb.kun)+'</button>'; }).join("")+'</div><div class="fb"></div></div>';
    $$(".jl-rd .opt", area).forEach(function(b){ b.onclick = function(){
      var g = b.dataset.c === k.c;
      $$(".jl-rd .opt", area).forEach(function(x){ x.disabled = true; if (x.dataset.c === k.c) x.classList.add("right"); else if (x === b) x.classList.add("wrong"); });
      if (g) ok++; grade(q[i], g);
      var other = g ? "" : (function(){ var w = KMAP[b.dataset.c]; return '<p class="muted small">La ficha que elegiste corresponde a <span class="jp">'+esc(w.c)+'</span> ('+esc(w.m)+').</p>'; })();
      $(".fb", area).innerHTML = (g ? '<b class="good">¡Correcto!</b>' : '<b class="bad">No era esa.</b>')+other+
        '<p><b>'+esc(k.m)+'</b> '+usoPill(k)+'</p><p class="jp" style="font-size:17px">音: '+esc(k.on)+'<br>訓: '+esc(k.kun)+'</p>'+exHtml(k)+
        '<div class="row" style="justify-content:center"><button class="btn jl-nx">Siguiente →</button></div>';
      if (k.ex[0]) speak(k.ex[0][1]);
      $(".jl-nx", area).onclick = function(){ i++; show(); };
    }; });
  }
  show();
}

// ---------- 2. Palabras compuestas ----------
function compTab(area, lvl){
  var q = queue(lvl, "c"), i = 0, ok = 0, list = JLPT.compounds[lvl].map(split);
  function show(){
    if (i >= q.length) return done(area, ok, q.length, function(){ compTab(area, lvl); });
    var p = list[idx(q[i])], wrong = shuffle(list.filter(function(x){ return x[1] !== p[1]; })).slice(0,3).map(function(x){ return x[1]; }), opts = shuffle([p[1]].concat(wrong));
    area.innerHTML = '<div class="card">'+head(lvl,"Palabras compuestas",i,q.length)+'<p class="jp" style="font-size:44px;margin:8px 0">'+esc(p[0])+'</p><p class="muted small">¿Cómo se lee?</p><div class="opts">'+opts.map(function(o){ return '<button class="opt" data-o="'+esc(o)+'">'+esc(o)+'</button>'; }).join("")+'</div><div class="fb"></div></div>';
    $$(".opt", area).forEach(function(b){ b.onclick = function(){
      var g = b.dataset.o === p[1]; $$(".opt", area).forEach(function(x){ x.disabled = true; if (x.dataset.o === p[1]) x.classList.add("right"); else if (x === b) x.classList.add("wrong"); });
      if (g) ok++; grade(q[i], g); speak(p[1]);
      $(".fb", area).innerHTML = (g ? '<b class="good">¡Correcto!</b> ' : '<b class="bad">Era '+esc(p[1])+'.</b> ')+'<span class="jp">'+esc(p[0])+'</span> = '+esc(p[2])+say(p[1])+'<div class="row"><button class="btn jl-nx">Siguiente →</button></div>';
      $(".jl-nx", area).onclick = function(){ i++; show(); };
    }; });
  }
  show();
}

// ---------- 3. Verbos (conjugación) ----------
function verbTab(area, lvl){
  var q = queue(lvl, "v"), i = 0, ok = 0;
  function show(){
    if (i >= q.length) return done(area, ok, q.length, function(){ verbTab(area, lvl); });
    var v = verb(lvl, idx(q[i])), f = pick(formsOf(v)), ans = conj(v, f[0]);
    var exv = sample(v, f[0]), exa = exv ? conj(exv, f[0])[0] : "";
    area.innerHTML = '<div class="card">'+head(lvl,"Verbos",i,q.length)+
      '<div class="jl-target"><div><div class="v">'+esc(v.w)+'</div><div class="muted small" style="text-align:center">'+esc(v.m)+' <span class="read jl-r hide">· '+esc(v.r)+'</span></div></div><span class="ar">→</span><div class="f">'+esc(f[1].split(" ·")[0])+'<small>'+esc(FORM_ES[f[0]])+'</small></div></div>'+
      (exv ? '<div class="jl-hintx">Ejemplo con otro verbo del mismo grupo: <b>'+esc(exv.w)+'</b> → <b>'+esc(exa)+'</b></div>' : '')+
      '<input type="text" class="jl-in" placeholder="'+esc(v.w)+' en '+esc(f[1].split(" ·")[0])+' (kana o kanji)" autocomplete="off"><div class="row" style="justify-content:center"><button class="btn jl-ck">Comprobar</button><button class="btn ghost jl-hint">Ver lectura</button><button class="btn ghost jl-skip">No sé</button></div><div class="fb"></div></div>';
    var inp = $(".jl-in", area); inp.focus();
    $(".jl-hint", area).onclick = function(){ $(".jl-r", area).classList.remove("hide"); };
    function reveal(user){
      var g = !!user && (norm(user) === norm(ans[0]) || norm(user) === norm(ans[1]));
      $(".fb", area).innerHTML = (g ? '<b class="good">¡Exacto!</b>' : (user ? '<b class="bad">No coincide.</b>' : '')) + '<p class="jp">'+esc(ans[0])+(ans[0]!==ans[1] ? ' <span class="read">'+esc(ans[1])+'</span>' : '')+say(ans[1])+'</p><p class="muted small">'+GROUP[v.g]+(v.w.slice(-2)==="行く" && (f[0]==="te"||f[0]==="ta") ? ' · 行く es excepción: 行って / 行った.' : '')+'</p><div class="row">'+(g ? '<button class="btn jl-nx" data-ok="1">Siguiente →</button>' : '<button class="btn ghost jl-nx" data-ok="1">La tenía bien</button><button class="btn jl-nx" data-ok="0">Siguiente →</button>')+'</div>';
      speak(ans[1]);
      $$(".jl-nx", area).forEach(function(b){ b.onclick = function(){ var r = b.dataset.ok === "1"; if (r) ok++; grade(q[i], r); i++; show(); }; });
      $(".jl-ck", area).disabled = true;
    }
    $(".jl-ck", area).onclick = function(){ reveal(inp.value.trim()); };
    inp.onkeydown = function(e){ if (e.key === "Enter" && !e.isComposing && !$(".jl-ck", area).disabled) reveal(inp.value.trim()); };
    $(".jl-skip", area).onclick = function(){ reveal(""); };
  }
  show();
}

// ---------- 4. Formar oraciones ----------
function sentTab(area, lvl){
  var q = queue(lvl, "s"), i = 0, ok = 0;
  function show(){
    if (i >= q.length) return done(area, ok, q.length, function(){ sentTab(area, lvl); });
    var s = JLPT.sentences[lvl][idx(q[i])], pool = s.t.map(function(t,k){ return {t:t, k:k}; }), built = [];
    do { pool = shuffle(pool); } while (pool.length > 1 && pool.every(function(p,k){ return p.k === k; }));
    function draw(){
      area.innerHTML = '<div class="card">'+head(lvl,"Formar oraciones",i,q.length)+'<p style="font-size:18px">'+esc(s.e)+'</p><p class="muted small">Toca las fichas en orden. Toca una ficha colocada para devolverla.</p><div class="jl-tiles jl-built">'+built.map(function(p,k){ return '<button class="jl-tile" data-b="'+k+'">'+esc(p.t)+'</button>'; }).join("")+'</div><div class="jl-tiles jl-pool">'+pool.map(function(p,k){ return '<button class="jl-tile" data-p="'+k+'">'+esc(p.t)+'</button>'; }).join("")+'</div><div class="row"><button class="btn jl-ck"'+(pool.length ? " disabled" : "")+'>Comprobar</button></div><div class="fb"></div></div>';
      $$("[data-p]", area).forEach(function(b){ b.onclick = function(){ built.push(pool.splice(+b.dataset.p,1)[0]); draw(); }; });
      $$("[data-b]", area).forEach(function(b){ b.onclick = function(){ pool.push(built.splice(+b.dataset.b,1)[0]); draw(); }; });
      $(".jl-ck", area).onclick = function(){
        var full = s.t.join(""), g = built.map(function(p){ return p.t; }).join("") === full;
        $$(".jl-tile", area).forEach(function(x){ x.disabled = true; }); this.disabled = true; speak(full);
        $(".fb", area).innerHTML = (g ? '<b class="good">¡Correcto!</b>' : '<b class="bad">Orden esperado:</b> Si tu orden también es natural, márcalo como correcto.')+'<p class="jp">'+esc(s.t.join(" "))+say(full)+say(full,"▶ Lento",true)+'</p><div class="row">'+(g ? '<button class="btn jl-nx" data-ok="1">Siguiente →</button>' : '<button class="btn ghost jl-nx" data-ok="1">Mi orden también vale</button><button class="btn jl-nx" data-ok="0">Siguiente →</button>')+'</div>';
        $$(".jl-nx", area).forEach(function(b){ b.onclick = function(){ var r = b.dataset.ok === "1"; if (r) ok++; grade(q[i], r); i++; show(); }; });
      };
    }
    draw();
  }
  show();
}

// ---------- 5. Audio (comprensión auditiva) ----------
function audioTab(area, lvl){
  var q = queue(lvl, "a"), i = 0, ok = 0;
  function show(){
    if (i >= q.length) return done(area, ok, q.length, function(){ audioTab(area, lvl); });
    var id = q[i], isS = /\.a\.s/.test(id), n = idx(id), text, shown, right, pool;
    if (isS){ var s = JLPT.sentences[lvl][n]; text = s.t.join(""); shown = s.t.join(" "); right = s.e; pool = []; L.forEach(function(l){ JLPT.sentences[l].forEach(function(x){ if (x.e !== right) pool.push(x.e); }); }); pool = shuffle(JLPT.sentences[lvl].filter(function(x){ return x.e !== right; }).map(function(x){ return x.e; })).concat(shuffle(pool)); }
    else { var p = split(JLPT.compounds[lvl][n]); text = p[1]; shown = p[0]+"（"+p[1]+"）"; right = p[2]; pool = shuffle(JLPT.compounds[lvl].map(split).filter(function(x){ return x[2] !== right; }).map(function(x){ return x[2]; })); }
    var opts = shuffle([right].concat(pool.filter(function(x,k){ return pool.indexOf(x) === k; }).slice(0,3)));
    var warn = jaVoices().length || !window.speechSynthesis ? "" : '<p class="bad small">No se detecta una voz japonesa: instala «Japonés» en Windows → Configuración → Hora e idioma → Voz, o usa Edge.</p>';
    area.innerHTML = '<div class="card">'+head(lvl,"Audio · "+(isS?"oración":"palabra"),i,q.length)+warn+'<div class="row"><button class="btn jl-play">▶ Escuchar</button><button class="btn ghost jl-slow">▶ Lento</button></div><p class="muted small">¿Qué significa lo que oíste?</p><div class="opts">'+opts.map(function(o){ return '<button class="opt" data-o="'+esc(o)+'" style="font-family:inherit">'+esc(o)+'</button>'; }).join("")+'</div><div class="fb"></div></div>';
    $(".jl-play", area).onclick = function(){ speak(text); }; $(".jl-slow", area).onclick = function(){ speak(text, true); }; speak(text);
    $$(".opt", area).forEach(function(b){ b.onclick = function(){
      var g = b.dataset.o === right; $$(".opt", area).forEach(function(x){ x.disabled = true; if (x.dataset.o === right) x.classList.add("right"); else if (x === b) x.classList.add("wrong"); });
      if (g) ok++; grade(id, g);
      $(".fb", area).innerHTML = (g ? '<b class="good">¡Bien!</b> ' : '<b class="bad">No exactamente.</b> ')+'<span class="jp">'+esc(shown)+'</span><div class="row"><button class="btn jl-nx">Siguiente →</button></div>';
      $(".jl-nx", area).onclick = function(){ i++; show(); };
    }; });
  }
  show();
}

// ---------- 6. Simulacro del nivel ----------
function testTab(area, lvl){
  var hist = J.tests.filter(function(t){ return t.lvl === lvl; }).slice(-5);
  area.innerHTML = '<div class="card"><h3 style="margin-top:0">Simulacro '+lvl+'</h3><p class="muted">15 preguntas mezcladas: significado de kanji, lectura de compuestas, conjugación y audio. Se aprueba con 70 %. No modifica tus repasos.</p>'+(hist.length ? '<p class="small">Últimos intentos: '+hist.map(function(t){ return '<span class="pill">'+t.date+' · '+Math.round(t.ok/t.n*100)+'%</span>'; }).join(" ")+'</p>' : '')+'<button class="btn jl-go">Empezar</button></div>';
  $(".jl-go", area).onclick = function(){ run(build(lvl)); };
  function run(qs){
    var i = 0, ok = 0;
    function show(){
      if (i >= qs.length){
        var t = {lvl:lvl, ok:ok, n:qs.length, date:new Date().toISOString().slice(0,10)}; J.tests.push(t); save(); drawPath();
        var pct = Math.round(ok/qs.length*100);
        area.innerHTML = '<div class="card"><div class="big">'+pct+' %</div><p>'+(pct >= 70 ? '<b class="good">Aprobado.</b> Buen indicador de que '+lvl+' está consolidado.' : '<b class="bad">Aún no.</b> Repasa las secciones con menos dominio y vuelve a intentarlo.')+'</p><button class="btn jl-again">Volver</button></div>';
        $(".jl-again", area).onclick = function(){ testTab(area, lvl); }; return;
      }
      var x = qs[i];
      area.innerHTML = '<div class="card"><div class="muted small">Simulacro '+lvl+' · '+(i+1)+' / '+qs.length+'</div>'+x.q+'<div class="opts">'+x.o.map(function(o){ return '<button class="opt" data-o="'+esc(o)+'">'+esc(o)+'</button>'; }).join("")+'</div><div class="fb"></div></div>';
      if (x.audio) speak(x.audio);
      $$(".opt", area).forEach(function(b){ b.onclick = function(){
        var g = b.dataset.o === x.a; $$(".opt", area).forEach(function(y){ y.disabled = true; if (y.dataset.o === x.a) y.classList.add("right"); else if (y === b) y.classList.add("wrong"); });
        if (g) ok++; $(".fb", area).innerHTML = (x.e ? '<p class="muted small">'+x.e+'</p>' : '')+'<div class="row"><button class="btn jl-nx">Siguiente →</button></div>'; $(".jl-nx", area).onclick = function(){ i++; show(); };
      }; });
    }
    show();
  }
}
function opts4(right, pool){ var u = []; shuffle(pool).forEach(function(x){ if (x !== right && u.indexOf(x) < 0) u.push(x); }); return shuffle([right].concat(u.slice(0,3))); }
function build(lvl){
  var K = klist(lvl), C = JLPT.compounds[lvl].map(split), qs = [], nk = JLPT.verbs[lvl].length ? 4 : 6, nc = JLPT.verbs[lvl].length ? 4 : 6;
  shuffle(K).slice(0,nk).forEach(function(k){ qs.push({q:'<p class="jl-kanji" style="font-size:56px">'+esc(k.c)+'</p><p class="muted small">¿Qué significa?</p>', o:opts4(k.m, K.map(function(x){ return x.m; })), a:k.m, e:'音 '+esc(k.on)+' · 訓 '+esc(k.kun)}); });
  shuffle(C).slice(0,nc).forEach(function(c){ qs.push({q:'<p class="jp" style="font-size:40px">'+esc(c[0])+'</p><p class="muted small">¿Cómo se lee?</p>', o:opts4(c[1], C.map(function(x){ return x[1]; })), a:c[1], e:esc(c[2])}); });
  shuffle(JLPT.verbs[lvl].map(function(_,k){ return k; })).slice(0,4).forEach(function(k){
    var v = verb(lvl, k), fs = formsOf(v), f = pick(fs), a = conj(v, f[0])[0];
    // Distractores: las otras formas del mismo verbo + el error típico de conjugarlo con el grupo equivocado
    var pool = fs.map(function(g){ return conj(v, g[0])[0]; });
    if (v.g === "1" && /る$/.test(v.w)) pool.push(ichidan(v.w, f[0]));
    if (v.g === "2") pool.push(godan(v.w, f[0], false));
    qs.push({q:'<div class="jl-target"><span class="v">'+esc(v.w)+'</span><span class="ar">→</span><span class="f">'+esc(f[1].split(" ·")[0])+'<small>'+esc(FORM_ES[f[0]])+'</small></span></div>', o:opts4(a, pool), a:a, e:GROUP[v.g]});
  });
  shuffle(C).slice(0,3).forEach(function(c){ qs.push({q:'<p class="muted small">Escucha y elige el significado.</p>'+say(c[1],"▶ Repetir"), o:opts4(c[2], C.map(function(x){ return x[2]; })), a:c[2], audio:c[1], e:esc(c[0])+'（'+esc(c[1])+'）'}); });
  return shuffle(qs);
}

// ---------- 7. Listas de referencia ----------
function dots(id){ var b = J.box[id] ? J.box[id][0] : 0, s = ""; for (var i=0;i<5;i++) s += '<span'+(i<b?' class="on"':'')+'></span>'; return '<span class="jl-dots" title="'+b+'/5">'+s+'</span>'; }
var CREDITS = '<p class="muted small">Datos de kanji y palabras de ejemplo: KANJIDIC2 y JMdict © Electronic Dictionary Research and Development Group (<a href="https://www.edrdg.org/edrdg/licence.html" target="_blank">EDRDG</a>), licencia CC BY-SA 4.0. Niveles JLPT: <a href="https://github.com/davidluzgouveia/kanji-data" target="_blank">kanji-data</a> (D. Gouveia, MIT), basado en las listas de <a href="http://www.tanos.co.uk/jlpt/" target="_blank">Jonathan Waller</a>. Las glosas marcadas (en) están en inglés.</p>';
function listTab(area, lvl){
  var K = klist(lvl), shown = 0, STEP = 100;
  function cnt(u){ return K.filter(function(k){ return k.uso === u; }).length; }
  area.innerHTML = '<details class="card" open><summary>Kanji '+lvl+' ('+K.length+')</summary><div class="row"><input type="text" class="jl-find" placeholder="Buscar kanji, lectura o significado" style="max-width:300px"><select class="jl-uso"><option value="">Todos los usos</option><option value="comun">Uso común ('+cnt("comun")+')</option><option value="nombre">Nombre propio ('+cnt("nombre")+')</option><option value="arcaico">Arcaico / raro ('+cnt("arcaico")+')</option></select></div><div class="jl-scroll"><table class="jl-kt"><tr><th>Kanji</th><th>音読み</th><th>訓読み</th><th>Significado</th><th>Uso</th><th>Ejemplo</th><th>Dominio</th></tr></table></div><div class="row"><button class="btn ghost jl-more">Mostrar más</button><span class="muted small jl-cnt"></span></div></details>'+
  (JLPT.compounds[lvl].length ? '<details class="card"><summary>Palabras compuestas ('+JLPT.compounds[lvl].length+')</summary><div class="jl-scroll"><table>'+JLPT.compounds[lvl].map(function(c,i){ var p = split(c); return '<tr><td class="jp">'+esc(p[0])+'</td><td class="jp">'+esc(p[1])+say(p[1])+'</td><td class="small">'+esc(p[2])+'</td><td>'+dots(lvl+".c."+i)+'</td></tr>'; }).join("")+'</table></div></details>' : '')+
  (JLPT.verbs[lvl].length ? '<details class="card"><summary>Verbos y sus formas ('+JLPT.verbs[lvl].length+')</summary><div class="jl-scroll"><table><tr><th>Verbo</th>'+FORMS.map(function(f){ return '<th>'+esc(f[1].split(" ·")[0])+'</th>'; }).join("")+'<th></th></tr>'+JLPT.verbs[lvl].map(function(_,i){ var v = verb(lvl, i); return '<tr><td class="jp">'+esc(v.w)+'<div class="muted small">'+esc(v.m)+'</div></td>'+FORMS.map(function(f){ return '<td class="jp" style="font-size:15px">'+((v.s && (f[0]==="pot"||f[0]==="vol")) ? '<span class="muted">—</span>' : esc(conj(v, f[0])[0]))+'</td>'; }).join("")+'<td>'+dots(lvl+".v."+i)+'</td></tr>'; }).join("")+'</table></div></details>' : '')+
  CREDITS;
  var list = K, tbl = $(".jl-kt", area);
  function row(k){ var e = k.ex[0]; return '<tr><td class="jp" style="font-size:24px">'+esc(k.c)+'</td><td class="jp" style="font-size:15px">'+esc(k.on)+'</td><td class="jp" style="font-size:15px">'+esc(k.kun)+'</td><td class="small">'+esc(k.m)+'</td><td>'+usoPill(k)+'</td><td class="small">'+(e ? '<span class="jp" style="font-size:15px">'+esc(e[0])+'</span> '+esc(e[1])+say(e[1]) : '')+'</td><td>'+dots(lvl+".k."+k.c)+'</td></tr>'; }
  function more(){ var html = ""; list.slice(shown, shown+STEP).forEach(function(k){ html += row(k); }); tbl.insertAdjacentHTML("beforeend", html); shown = Math.min(list.length, shown+STEP); $(".jl-cnt", area).textContent = shown+" de "+list.length; $(".jl-more", area).classList.toggle("hide", shown >= list.length); }
  $(".jl-more", area).onclick = more;
  function filt(){ var t = $(".jl-find", area).value.trim().toLowerCase(), u = $(".jl-uso", area).value; list = K.filter(function(k){ return (!u || k.uso === u) && (!t || (k.c+k.on+k.kun+k.m).toLowerCase().indexOf(t) >= 0); }); $$("tr", tbl).slice(1).forEach(function(r){ r.remove(); }); shown = 0; more(); }
  $(".jl-find", area).oninput = filt; $(".jl-uso", area).onchange = filt;
  more();
}

// ---------- Kana (requisito de inicio) ----------
function kanaList(){ var out = []; ["hira","kata"].forEach(function(k){ JLPT.kana[k].split(" ").forEach(function(x){ out.push([x.charAt(0), x.slice(1)]); }); }); return out; }
function kanaTab(area){
  var all = kanaList();
  area.innerHTML = '<div class="card"><h3 style="margin-top:0">Punto de partida: hiragana y katakana</h3><p>'+(J.kana.ok ? '<b class="good">✓ Confirmado.</b> Ya puedes avanzar por N5.' : 'El recorrido arranca en N5 dando por sabidos los kana. Confírmalo con una prueba rápida de 20 caracteres (aprobado con 18) o márcalo directamente.')+'</p><div class="row"><button class="btn jl-go">Prueba de kana</button>'+(J.kana.ok ? '' : '<button class="btn ghost jl-mark">Ya los domino</button>')+'</div></div><div id="jl-kz"></div>';
  $(".jl-go", area).onclick = function(){ run(); };
  var mk = $(".jl-mark", area); if (mk) mk.onclick = function(){ J.kana.ok = true; J.kana.best = 20; save(); drawPath(); kanaTab(area); };
  function run(){
    var qs = shuffle(all).slice(0,20), i = 0, ok = 0, z = $("#jl-kz");
    function show(){
      if (i >= qs.length){ J.kana.best = Math.max(J.kana.best, ok); if (ok >= 18) J.kana.ok = true; save(); drawPath(); z.innerHTML = '<div class="card"><div class="big">'+ok+' / 20</div><p>'+(ok >= 18 ? '<b class="good">Kana confirmados.</b> Pasa a N5.' : 'Repasa los que fallaste y vuelve a intentarlo.')+'</p></div>'; if (ok >= 18) kanaTab(area); return; }
      var k = qs[i], opts = opts4(k[1], all.map(function(x){ return x[1]; }));
      z.innerHTML = '<div class="card"><div class="muted small">'+(i+1)+' / 20</div><div class="jl-kanji">'+esc(k[0])+'</div><div class="opts">'+opts.map(function(o){ return '<button class="opt" data-o="'+o+'" style="font-family:inherit">'+o+'</button>'; }).join("")+'</div></div>';
      $$(".opt", z).forEach(function(b){ b.onclick = function(){ if (b.dataset.o === k[1]) ok++; else { b.classList.add("wrong"); } $$(".opt", z).forEach(function(x){ x.disabled = true; if (x.dataset.o === k[1]) x.classList.add("right"); }); setTimeout(function(){ i++; show(); }, b.dataset.o === k[1] ? 250 : 900); }; });
    }
    show();
  }
}

window.JLPT_TEST = {conj:conj, verb:verb, FORMS:FORMS, progress:progress, state:function(){ return J; }};
})();
