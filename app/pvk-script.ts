// @ts-nocheck
export function initPvk() {
  if (typeof window === 'undefined') return;
  if (window.__pvkInit) return;
  window.__pvkInit = true;

(function(){
var $ = function(s,r){return (r||document).querySelector(s)};

/* ===== hero: Lottie ===== */
var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches, stat = /[?&]static/.test(location.search);
var container = $('#lottie-hero');
if (container) {
  import('lottie-web').then(function(mod){
    var lottie = mod.default || mod;
    return lottie.loadAnimation({
      container: container,
      renderer: 'svg',
      loop: true,
      autoplay: !(reduce || stat),
      path: '/lottie/Apartment_Building_Ventilation_System_v3.json',
      rendererSettings: { preserveAspectRatio: 'xMidYMid meet', progressiveLoad: false }
    });
  }).then(function(anim){
    if (reduce || stat) anim.goToAndStop(anim.totalFrames - 1, true);
  }).catch(function(err){ console.error('Lottie load error', err); });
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
