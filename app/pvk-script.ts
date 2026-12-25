// @ts-nocheck
export function initPvk() {
  if (typeof window === 'undefined') return;
  if (window.__pvkInit) return;
  window.__pvkInit = true;

(function(){
var $ = function(s,r){return (r||document).querySelector(s)}, $$ = function(s,r){return [].slice.call((r||document).querySelectorAll(s))}, clamp = function(v,a,b){return Math.max(a,Math.min(b,v))};

/* ===== hero: Lottie ===== */
var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches, stat = /[?&]static/.test(location.search);
var LPATH = '/lottie/Apartment_Building_Ventilation_System_v3.json';
var container = $('#lottie-hero');
if (container) {
  import('lottie-web').then(function(mod){
    var lottie = mod.default || mod;
    var heroAnim = lottie.loadAnimation({
      container: container,
      renderer: 'svg',
      loop: true,
      autoplay: !(reduce || stat),
      path: LPATH,
      rendererSettings: { preserveAspectRatio: 'xMidYMid meet', progressiveLoad: false }
    });
    var sc = $('#lottie-scroll');
    var scrollAnim = sc ? lottie.loadAnimation({
      container: sc,
      renderer: 'svg',
      loop: false,
      autoplay: false,
      path: LPATH,
      rendererSettings: { preserveAspectRatio: 'xMidYMid meet', progressiveLoad: false }
    }) : null;
    window.__pvkScrollAnim = scrollAnim;
    return { heroAnim: heroAnim, scrollAnim: scrollAnim };
  }).then(function(res){
    if (reduce || stat) {
      if (res.heroAnim && res.heroAnim.totalFrames > 0) res.heroAnim.goToAndStop(res.heroAnim.totalFrames - 1, true);
      if (res.scrollAnim && res.scrollAnim.totalFrames > 0) res.scrollAnim.goToAndStop(res.scrollAnim.totalFrames - 1, true);
    }
  }).catch(function(err){ console.error('Lottie load error', err); });
}

/* ===== pinned slider: 4 slide + Lottie scroll progress ===== */
var pin = $('#build'), stp = $$('.st'), rail = $$('#rail i'), hintd = $('#hintd');
var cur = -1, disp = 0, tgt = 0, lastFrame = -1;
function pinP(){
  if (!pin) return 0;
  var r = pin.getBoundingClientRect(), h = Math.max(1, r.height - innerHeight);
  return clamp(-r.top / h, 0, 1);
}
function ui(p){
  var a = Math.min(stp.length - 1, Math.floor(p * stp.length + 0.0001));
  if (a !== cur) {
    cur = a;
    stp.forEach(function(el, i){ el.classList.toggle('on', i === a); });
    rail.forEach(function(r, i){ r.className = i < a ? 'd' : (i === a ? 'c' : ''); });
    if (hintd) hintd.style.opacity = p > .97 ? 0 : 1;
  }
}
function drawLottie(p){
  var a = window.__pvkScrollAnim;
  if (!a || !a.totalFrames) return;
  var frame = Math.round(clamp(p, 0, 1) * (a.totalFrames - 1));
  if (frame !== lastFrame) { lastFrame = frame; a.goToAndStop(frame, true); }
}
function loop(){
  tgt = pinP();
  disp += (tgt - disp) * .12;
  if (Math.abs(tgt - disp) < .0004) disp = tgt;
  ui(tgt);
  drawLottie(disp);
  requestAnimationFrame(loop);
}
if (pin && stp.length) {
  if (reduce || stat) { ui(.99); loop(); }
  else loop();
  addEventListener('scroll', function(){
    if (document.hidden) { tgt = pinP(); disp = tgt; ui(tgt); drawLottie(disp); }
  }, {passive:true});
  $$('[data-slide]').forEach(function(link){
    link.addEventListener('click', function(e){
      var idx = +link.getAttribute('data-slide');
      var r = pin.getBoundingClientRect(), span = Math.max(1, pin.offsetHeight - innerHeight);
      e.preventDefault();
      scrollTo({ top: scrollY + r.top + clamp((idx + .08) / stp.length, 0, .97) * span, behavior: reduce ? 'auto' : 'smooth' });
    });
  });
}

/* курсор */
var c = $('#cur');
if (c) {
  addEventListener('pointermove', function(e){ c.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)'; }, {passive:true});
  document.addEventListener('mouseover', function(e){ c.classList.toggle('g', !!e.target.closest('a,button,summary')); });
}
/* лента */
var tx1 = 'АКТ /// ПОДПИСЬ /// ПЕЧАТЬ /// ', tx2 = 'ПРИНЯТО ТОЛЬКО ПОСЛЕ ИСПЫТАНИЙ. ';
$('#t1').textContent = new Array(14).join(tx1);
$('#t2').textContent = new Array(14).join(tx2);
/* системы */
var CKL = 'Записываем в акт'; var T = /*TD*/[['ЛПУ и лаборатории','Воздух идёт из чистого в грязное, а не наоборот.','направление потоков и перепады между зонами','med'],
['Музеи и архивы','Экспонату нужен постоянный климат, а не просто прохлада.','стабильность температуры и влажности, отсутствие сквозняков','museums'],
['ЦОДы','Тепло надо унести, а система не должна быть единой точкой отказа.','работу при отказе одного узла','dc'],
['ФОКи и бассейны','Влажный воздух над чашей разрушает здание, если им не управлять.','влажность и отсутствие конденсата на ограждениях','pools'],
['Гибридная вентиляция','Тяга бесплатна, пока работает. Механика включается, когда она слабеет.','переключение между естественным и механическим режимом','hybrid'],
['Противодымная','Главное — дать людям время выйти.','срабатывание по сигналу пожарной автоматики и испытания перед сдачей','smoke'],
['Аспирация','Пыль и стружку забираем у станка, а не из лёгких.','улавливание у источника и взрывобезопасность по пыли','aspiration'],
['Ледовые арены','Над льдом нужен сухой холодный воздух, на трибунах тёплый.','отсутствие тумана и конденсата над льдом','arenas'],
['Образовательные','Классу нужен свежий воздух при полной загрузке и тишина.','шум и воздухообмен при полной посадке','schools'],
['Храмы','Свечи и ладан дают копоть. Отводим её, не трогая росписи.','тягу и отсутствие сквозняков у икон','temples'],
['Воздушное отопление','Прогреть большой объём без труб и батарей.','равномерный прогрев по зонам','heating']];T.forEach(function(t,i){t[4]=t[4]||'';});
var sl = $('#sl'); sl.innerHTML = T.map(function(t,i){var n=(i<9?'0':'')+(i+1);return '<a class="sr sr-link" href="/'+t[3]+'/" data-promo-link><div class="sr-row"><i>'+n+'</i><span>'+t[0]+'</span><b>↗</b></div></a>'}).join('');
})();

  /* objects show more */
  var ogMore = document.getElementById('ogMore');
  if (ogMore && !ogMore.__bound) { ogMore.__bound = true; ogMore.addEventListener('click', function(){ var og = document.getElementById('og'); if (!og) return; og.classList.add('show-all'); ogMore.style.display = 'none'; }); }
}
