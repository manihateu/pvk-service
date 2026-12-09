// @ts-nocheck
export function initPvk() {
  if (typeof window === 'undefined') return;
  if (window.__pvkInit) return;
  window.__pvkInit = true;

(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
/* ===== сцена: изометрия «от руки» ===== */
var CC=.8660254,U=44;
function P(x,y,z){return [(x-y)*CC*U,(x+y)*.5*U-z*U]}
function rng(s){return function(){s=(s*16807)%2147483647;return (s-1)/2147483646}}
function build(svg,uid,seed){
 var R=rng(seed),L={l1:'',l2:'',l3:''},items=[],cnt=[0,0,0,0];
 function f1(n){return Math.round(n*10)/10}
 function pt(p){return f1(p[0])+' '+f1(p[1])}
 function ed(a,b){var dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,e=2+R()*3.5,
  sx=a[0]-ux*e+(R()-.5)*1.8,sy=a[1]-uy*e+(R()-.5)*1.8,ex=b[0]+ux*e+(R()-.5)*1.8,ey=b[1]+uy*e+(R()-.5)*1.8,
  mx=(sx+ex)/2-uy*(R()-.5)*3.4,my=(sy+ey)/2+ux*(R()-.5)*3.4;
  return 'M'+f1(sx)+' '+f1(sy)+'Q'+f1(mx)+' '+f1(my)+' '+f1(ex)+' '+f1(ey)}
 function shade(h,k){var n=parseInt(h.slice(1),16);return 'rgb('+Math.round((n>>16&255)*k)+','+Math.round((n>>8&255)*k)+','+Math.round((n&255)*k)+')'}
 function poly(ps,fill,dx){dx=dx==null?3:dx;var d='';ps.forEach(function(p,i){d+=(i?'L':'M')+pt([p[0]+(R()-.5)*3+dx,p[1]+(R()-.5)*3+dx])});return '<path class="f" d="'+d+'Z" fill="'+fill+'"/>'}
 function stk(es,w){return '<path class="s" pathLength="1" d="'+es.map(function(e){return ed(e[0],e[1])}).join('')+'" stroke-width="'+(w||3)+'"/>'}
 function add(st,layer,html){items.push({st:st,layer:layer,html:html})}
 function box(x,y,z,dx,dy,dz,base,st,layer){var zt=z+dz,A=P(x,y,zt),B=P(x+dx,y,zt),C=P(x+dx,y+dy,zt),D=P(x,y+dy,zt),D0=P(x,y+dy,z),C0=P(x+dx,y+dy,z),B0=P(x+dx,y,z);
  add(st,layer,poly([A,B,C,D],shade(base,1))+poly([D,C,C0,D0],shade(base,.78))+poly([B,C,C0,B0],shade(base,.56))+stk([[A,B],[B,C],[C,D],[D,A],[D,D0],[C,C0],[B,B0],[D0,C0],[C0,B0]],3))}
 var Y='#e5252a',O='#2a2a2a';
 /* ПРОЕКТ: здание-рентген */
 box(-1,-1,-.35,10,8,.35,'#cfcdc6',0,'l1');
 var wl=[P(0,0,0),P(0,6,0),P(0,6,6.9),P(0,0,6.9)],wr=[P(0,0,0),P(8,0,0),P(8,0,6.9),P(0,0,6.9)];
 add(0,'l1',poly(wl,'url(#h'+uid+')',0)+poly(wr,'url(#h'+uid+')',0)+stk([[wl[0],wl[1]],[wl[1],wl[2]],[wl[2],wl[3]],[wl[3],wl[0]],[wr[0],wr[1]],[wr[1],wr[2]],[wr[2],wr[3]]],3));
 [2.2,4.4,6.6].forEach(function(z){var a=P(0,0,z),b=P(8,0,z),c=P(8,6,z),d=P(0,6,z);
  add(0,'l1',stk([[a,b],[b,c],[c,d],[d,a],[d,P(0,6,z-.3)],[c,P(8,6,z-.3)],[b,P(8,0,z-.3)],[P(0,6,z-.3),P(8,6,z-.3)],[P(8,6,z-.3),P(8,0,z-.3)]],3.5))});
 add(0,'l1',stk([[P(8,6,0),P(8,6,6.6)],[P(0,6,0),P(0,6,6.6)],[P(8,0,0),P(8,0,6.6)]],6));
 /* оси */
 [['1',-.9,0,0],['2',-.9,6,0],['А',0,-.9,0],['Б',8,-.9,0]].forEach(function(b){var p=P(b[1],b[2],b[3]);add(0,'l1','<g><circle cx="'+f1(p[0])+'" cy="'+f1(p[1])+'" r="13" fill="#ffffff" stroke="#111" stroke-width="2.5"/><text x="'+f1(p[0])+'" y="'+f1(p[1]+5)+'" text-anchor="middle">'+b[0]+'</text></g>')});
 /* осевые линии воздуховодов */
 function path3(ps){return 'M'+ps.map(function(p){return pt(P(p[0],p[1],p[2]))}).join('L')}
 var sup=[],exh=[];
 sup.push(path3([[1.7,1.7,7.5],[1.7,1.7,.7]]));
 [1.6,3.8,6.0].forEach(function(z){sup.push(path3([[1.7,1.7,z],[6.8,1.7,z],[6.8,4.9,z]]))});
 exh.push(path3([[7.3,.9,.6],[7.3,.9,7.2]]));
 add(0,'l1','<g>'+sup.concat(exh).map(function(d){return '<path d="'+d+'" fill="none" stroke="#111" stroke-width="1.6" stroke-dasharray="9 6"/>'}).join('')+'</g>');
 /* подписи-выноски */
 function lab(txt,a,b,w){var pa=P(a[0],a[1],a[2]),pb=[pa[0]+b[0],pa[1]+b[1]];add(0,'l1','<g><path d="M'+pt(pa)+'L'+pt(pb)+'" stroke="#111" stroke-width="2" fill="none"/><circle cx="'+f1(pa[0])+'" cy="'+f1(pa[1])+'" r="4" fill="#111"/><rect x="'+f1(pb[0]-4)+'" y="'+f1(pb[1]-18)+'" width="'+w+'" height="24" fill="#e5252a" stroke="#111" stroke-width="2"/><text style="fill:#ffffff" x="'+f1(pb[0]+3)+'" y="'+f1(pb[1]-1)+'">'+txt+'</text></g>')}
 lab('ПРИТОК',[1.2,1.5,8.2],[-120,-40],88);lab('ВЫТЯЖКА',[7.3,.9,7.6],[40,-70],104);lab('СТОЯК',[1.7,1.7,4],[-170,30],70);lab('АВТОМАТИКА',[2.2,2.6,7.5],[-210,-10],136);
 /* МОНТАЖ */
 box(1.3,1.3,.3,.8,.8,6.55,Y,1,'l2');
 box(6.9,.5,.3,.8,.8,6.55,O,1,'l2');
 [1.3,3.5,5.7].forEach(function(z){box(2.1,1.3,z,5,.8,.6,Y,1,'l2')});
 [1.3,3.5,5.7].forEach(function(z){box(6.4,2.1,z,.8,3,.6,Y,1,'l2');box(6.55,2.9,z-.12,.5,.5,.12,'#c01e22',1,'l2');box(6.55,4.2,z-.12,.5,.5,.12,'#c01e22',1,'l2');box(5.9,.6,z+.1,.8,.3,.4,O,1,'l2')});
 box(1,1,6.85,3.2,1.6,1.3,Y,1,'l2');
 box(6.8,.4,6.85,1,1,.45,O,1,'l2');
 /* ПУСК: вентиляторы, потоки, дымки, стрелки, прибор */
 var fb='<ellipse cx="0" cy="-.27" rx=".13" ry=".27"/><ellipse cx="0" cy="-.27" rx=".13" ry=".27" transform="rotate(120)"/><ellipse cx="0" cy="-.27" rx=".13" ry=".27" transform="rotate(240)"/>';
 var pf=P(4.2,1.8,7.5),ph=P(7.3,.9,7.3),pd=P(2.2,2.6,7.5);
 add(2,'l3','<g transform="matrix(-38.1,22,0,-44,'+f1(pf[0])+','+f1(pf[1])+')"><circle r=".55" fill="#ffffff" stroke="#111" stroke-width="3" vector-effect="non-scaling-stroke"/><g class="spin" fill="#111">'+fb+'</g><circle r=".07" fill="#e5252a"/></g>');
 add(2,'l3','<g transform="matrix(38.1,22,-38.1,22,'+f1(ph[0])+','+f1(ph[1])+')"><circle r=".42" fill="#ffffff" stroke="#111" stroke-width="3" vector-effect="non-scaling-stroke"/><g class="spin" fill="#111" transform-origin="0 0">'+fb.replace(/\.27/g,'.2').replace(/\.13/g,'.1')+'</g></g>');
 add(2,'l3','<g transform="matrix(38.1,22,0,-44,'+f1(pd[0])+','+f1(pd[1])+')"><circle r=".38" fill="#ffffff" stroke="#111" stroke-width="3" vector-effect="non-scaling-stroke"/><g class="ndl"><path d="M0 0L0 -.3" stroke="#e5252a" stroke-width="3" vector-effect="non-scaling-stroke"/></g><circle r=".05" fill="#111"/></g>');
 var fl='';sup.forEach(function(d){fl+='<path class="fl" d="'+d+'" stroke="#111"/>'});exh.forEach(function(d){fl+='<path class="fl" d="'+d+'" stroke="#ffffff"/>'});
 add(2,'l3','<g>'+fl+'</g>');
 var pp=P(7.3,.9,7.5),pa=P(2.6,1.8,8.15),pu='';for(var i=0;i<5;i++)pu+='<circle class="pf" style="animation-delay:'+(i*.48)+'s" cx="'+f1(pp[0])+'" cy="'+f1(pp[1]-6)+'" r="9" fill="#ffffff" stroke="#111" stroke-width="2.5"/>';
 add(2,'l3','<g>'+pu+'</g>');
 var ar='';[-30,0,30].forEach(function(dx,i){ar+='<path class="ar" style="animation-delay:'+(i*.25)+'s" d="M'+f1(pa[0]+dx-11)+' '+f1(pa[1]-52)+'L'+f1(pa[0]+dx)+' '+f1(pa[1]-38)+'L'+f1(pa[0]+dx+11)+' '+f1(pa[1]-52)+'" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'});
 add(2,'l3','<g>'+ar+'</g>');
 /* СЕРВИС: лампы, акт, подпись, печать */
 var l1=P(3.5,2.6,7.2),l2=P(3.85,2.6,7.2);
 add(3,'l3','<g><circle class="lamp" cx="'+f1(l1[0])+'" cy="'+f1(l1[1])+'" r="7" fill="#2ecc40" stroke="#111" stroke-width="2.5"/><circle class="lamp" style="animation-delay:.4s" cx="'+f1(l2[0])+'" cy="'+f1(l2[1])+'" r="7" fill="#2ecc40" stroke="#111" stroke-width="2.5"/></g>');
 add(3,'l3','<g transform="translate(-330 -190)"><rect width="206" height="132" fill="#ffffff" stroke="#111" stroke-width="3.5"/><rect x="8" y="8" width="190" height="22" fill="#111"/><text x="14" y="24" fill="#ffffff" style="font-size:12px">АКТ ПУСКОНАЛАДКИ</text><path d="M14 50H190M14 68H160M14 86H176" stroke="#111" stroke-width="2.2" fill="none" stroke-dasharray="1 7" stroke-linecap="round"/><path d="M18 118c10-22 18 8 26-14s12 14 22-6 10 8 20-4 18 2 34-8" stroke="#111" stroke-width="2.8" fill="none" stroke-linecap="round"/><text x="98" y="124" style="font-size:10px;fill:#555">подпись</text></g>');
 add(3,'l3','<g transform="translate(-250 -120)"><g class="stampg" style="transform-box:fill-box;transform-origin:center"><rect x="-70" y="-24" width="140" height="48" fill="none" stroke="#e5252a" stroke-width="5"/><text x="0" y="8" text-anchor="middle" fill="#e5252a" style="font:900 26px Rubik,Arial,sans-serif;letter-spacing:.06em">ПРИНЯТО</text></g></g>');
 /* сборка */
 var tot=[0,0,0,0];items.forEach(function(it){tot[it.st]++});var idx=[0,0,0,0];
 items.forEach(function(it){var o=tot[it.st]>1?idx[it.st]/tot[it.st]:0;idx[it.st]++;L[it.layer]+='<g class="el" data-st="'+it.st+'" data-o="'+f1(o)+'">'+it.html+'</g>'});
 svg.innerHTML='<defs><pattern id="h'+uid+'" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="#eceae4" fill-opacity=".55"/><path d="M0 0V9" stroke="#111" stroke-opacity=".38" stroke-width="1.6"/></pattern></defs><g class="L1">'+L.l1+'</g><g class="L2">'+L.l2+'</g><g class="L3">'+L.l3+'</g>';
 var els=$$('.el',svg).map(function(g){return {g:g,st:+g.getAttribute('data-st'),o:+g.getAttribute('data-o'),s:$$('.s',g),f:$$('.f',g)}});
 var lay=[$('.L1',svg),$('.L2',svg),$('.L3',svg)];
 return {svg:svg,els:els,lay:lay,set:function(p){var st=[0,1,2,3].map(function(i){return clamp(p*4-i,0,1)});
  els.forEach(function(e){var s=st[e.st],loc=clamp((s-e.o*.55)/.45,0,1);
   if(e.s.length){e.g.style.opacity=loc>0?1:0;e.s.forEach(function(n){n.style.strokeDashoffset=1-loc});e.f.forEach(function(n){n.style.opacity=clamp((loc-.5)/.5,0,1)})}
   else e.g.style.opacity=loc});
  svg.classList.toggle('run',st[2]>.2);svg.classList.toggle('done',st[3]>.7)},
  par:function(mx,my){lay[0].style.transform='translate('+mx*5+'px,'+my*5+'px)';lay[1].style.transform='translate('+mx*11+'px,'+my*11+'px)';lay[2].style.transform='translate('+mx*19+'px,'+my*19+'px)'}}}
var hs=build($('#hs'),'a',7),ps=build($('#ps'),'b',7);
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,stat=/[?&]static/.test(location.search);
/* hero: самосборка при загрузке */
var hp=0;function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
if(reduce||stat){hs.set(1)}else{var t0=null;hs.set(0);(function a(ts){if(!t0)t0=ts+500;var k=clamp((ts-t0)/5400,0,1);hs.set(ease(k));if(k<1)requestAnimationFrame(a)})(performance.now())}
/* прокрутка: сборка системы */
var pin=$('#build'),stp=$$('.st'),rail=$$('#rail i'),cur=-1,disp=0,tgt=0;
function pinP(){var r=pin.getBoundingClientRect(),h=r.height-innerHeight+54;return clamp(-r.top/h,0,1)}
function ui(p){var a=Math.min(3,Math.floor(p*4+.0001));if(a!==cur){cur=a;stp.forEach(function(s,i){s.classList.toggle('on',i===a)})}
 rail.forEach(function(r,i){r.className=i<a?'d':(i===a?'c':'')});$('#hintd').style.opacity=p>.97?0:1}
function loop(){tgt=pinP();disp+=(tgt-disp)*.12;if(Math.abs(tgt-disp)<.0004)disp=tgt;ps.set(disp);ui(tgt);requestAnimationFrame(loop)}
if(stat||reduce){ps.set(1);ui(.99)}else loop();
/* параллакс */
addEventListener('pointermove',function(e){var mx=e.clientX/innerWidth-.5,my=e.clientY/innerHeight-.5;hs.par(mx,my);if(!(/[?&]nopar/.test(location.search)))ps.par(mx,my);c.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'},{passive:true});
var c=$('#cur');document.addEventListener('mouseover',function(e){c.classList.toggle('g',!!e.target.closest('a,button,summary'))});
/* лента */
var tx1='АКТ /// ПОДПИСЬ /// ПЕЧАТЬ /// ',tx2='ПРИНЯТО ТОЛЬКО ПОСЛЕ ИСПЫТАНИЙ. ';
$('#t1').textContent=new Array(14).join(tx1);$('#t2').textContent=new Array(14).join(tx2);
/* системы */
var CKL='Записываем в акт';var T=/*TD*/[['ЛПУ и лаборатории','Воздух идёт из чистого в грязное, а не наоборот.','направление потоков и перепады между зонами'],
['Музеи и архивы','Экспонату нужен постоянный климат, а не просто прохлада.','стабильность температуры и влажности, отсутствие сквозняков'],
['ЦОДы','Тепло надо унести, а система не должна быть единой точкой отказа.','работу при отказе одного узла'],
['ФОКи и бассейны','Влажный воздух над чашей разрушает здание, если им не управлять.','влажность и отсутствие конденсата на ограждениях'],
['Гибридная вентиляция','Тяга бесплатна, пока работает. Механика включается, когда она слабеет.','переключение между естественным и механическим режимом'],
['Противодымная','Главное — дать людям время выйти.','срабатывание по сигналу пожарной автоматики и испытания перед сдачей'],
['Аспирация','Пыль и стружку забираем у станка, а не из лёгких.','улавливание у источника и взрывобезопасность по пыли'],
['Ледовые арены','Над льдом нужен сухой холодный воздух, на трибунах тёплый.','отсутствие тумана и конденсата над льдом'],
['Образовательные','Классу нужен свежий воздух при полной загрузке и тишина.','шум и воздухообмен при полной посадке'],
['Храмы','Свечи и ладан дают копоть. Отводим её, не трогая росписи.','тягу и отсутствие сквозняков у икон'],
['Воздушное отопление','Прогреть большой объём без труб и батарей.','равномерный прогрев по зонам']];T.forEach(function(t,i){t[3]=[["Чистота помещений и разные классы чистоты рядом", "Направление потоков: из чистого в грязное, а не наоборот", "Бесперебойная работа: остановка недопустима"], ["Стабильные температура и влажность круглый год", "Мягкий воздухообмен без сквозняков у экспонатов", "Незаметный монтаж в исторических стенах"], ["Отвод тепла от стоек без остановки сервисов", "Резервирование: система не должна быть единой точкой отказа", "Контроль температуры и воздушных потоков"], ["Осушение воздуха над чашей бассейна", "Материалы, стойкие к влаге и хлору", "Комфорт без сквозняков у воды"], ["Естественное проветривание там, где его хватает", "Механика включается только когда нужна", "Меньше расходов на электричество в течение службы здания"], ["Удаление дыма с путей эвакуации", "Подпор воздуха в лестничные клетки и тамбуры", "Проверка и испытания перед сдачей объекта"], ["Удаление отходов прямо от станков", "Циклоны и фильтры для улавливания", "Безопасность: пыль может быть взрывоопасной, нужен точный расчёт"], ["Осушение воздуха, чтобы не было тумана и конденсата", "Разные температуры для льда и для зрителей", "Сохранение льда без лишней энергии"], ["Свежий воздух в классах при полной загрузке", "Тишина: вентиляция не мешает уроку", "Простое обслуживание для школы или университета"], ["Отвод дыма и копоти от росписей и икон", "Незаметные решения в историческом интерьере", "Комфорт для прихожан в большие праздники"], ["Тепловентиляторы для цехов, складов, ангаров", "Быстрый прогрев и зональное регулирование", "Монтаж без прокладки водяных контуров"]][i]});T.forEach(function(t,i){t[1]=["Чистое остаётся чистым: потоки идут от чистых зон к грязным.", "Климат для хранения держится ровно, без скачков и сквозняков у экспонатов.", "Система охлаждения не должна быть единой точкой отказа.", "Влага над чашей не доходит до конструкций здания.", "Естественная тяга работает бесплатно, механика подхватывает, когда она слабеет.", "Люди должны успеть выйти: система включается по сигналу пожарной автоматики.", "Станок работает, а пыль и стружка уходят в систему, а не в воздух цеха.", "Лёд остаётся чистым, трибуны тёплыми, а над полем нет тумана.", "Свежий воздух в классе при полной загрузке и без лишнего шума.", "Копоть уходит, росписи и иконы остаются нетронутыми.", "Тёплый воздух по зонам вместо труб и батарей."][i]});
var sl=$('#sl');sl.innerHTML=T.map(function(t,i){return '<div class="sr"><button type="button"><i>'+(i<9?'0':'')+(i+1)+'</i><span>'+t[0]+'</span><b>+</b></button><div class="sd'+(t[3]?' hb':'')+'"><div class="ld">'+t[1]+'</div>'+(t[3]?'<ul class="bl">'+t[3].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>':'')+'<div class="ck"><b>Записываем в акт</b>'+t[2]+'</div></div></div>'}).join('');
sl.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var r=b.parentNode,was=r.classList.contains('on');$$('.sr',sl).forEach(function(x){x.classList.remove('on');$('b',x).textContent='+'});if(!was){r.classList.add('on');$('b',r).textContent='–'}});
})();

}
