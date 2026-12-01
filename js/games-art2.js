/* Turbo Kids - art for every mini-game: emoji become drawn pictures, plus restyled games. */
(function(){
var D=document,A=window.TKArt;if(!A)return;
/* ---------- emoji -> drawn picture ---------- */
var RE=/(?:[\u{1F1E6}-\u{1F1FF}]{2}|[0-9#*]\uFE0F?\u20E3|\p{Extended_Pictographic}(?:\uFE0F|[\u{1F3FB}-\u{1F3FF}])?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*)/gu;
var CUSTOM={
'2753':'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#2563eb"/></linearGradient></defs><rect x="4" y="4" width="56" height="56" rx="14" fill="url(#g)" stroke="#fff" stroke-width="3"/><path d="M12 16Q14 10 26 9" stroke="#fff" stroke-opacity=".6" stroke-width="3.5" fill="none" stroke-linecap="round"/><text x="32" y="46" text-anchor="middle" font-family="Poppins,Cairo,sans-serif" font-weight="800" font-size="40" fill="#fff">?</text></svg>'
};
var cache={};
function src(k){if(cache[k])return cache[k];var s=CUSTOM[k]||(window.TWE&&window.TWE[k]);if(!s)return null;return cache[k]='data:image/svg+xml,'+encodeURIComponent(s)}
function keyOf(e){var a=[];for(var c of e){var n=c.codePointAt(0);if(n!==0xfe0f)a.push(n.toString(16))}return a.join('-')}
function conv(root){
 var w=D.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),list=[],n;
 while(n=w.nextNode()){if(n.nodeValue&&RE.test(n.nodeValue)&&!(n.parentNode&&/^(SCRIPT|STYLE|TEXTAREA|CANVAS)$/.test(n.parentNode.nodeName)))list.push(n);RE.lastIndex=0}
 list.forEach(function(t){var txt=t.nodeValue,frag=D.createDocumentFragment(),last=0,m,ch=0;RE.lastIndex=0;
  while(m=RE.exec(txt)){var u=src(keyOf(m[0]));if(!u)continue;ch=1;if(m.index>last)frag.appendChild(D.createTextNode(txt.slice(last,m.index)));var im=D.createElement('img');im.className='te';im.alt=m[0];im.draggable=false;im.src=u;frag.appendChild(im);last=m.index+m[0].length}
  RE.lastIndex=0;if(!ch)return;if(last<txt.length)frag.appendChild(D.createTextNode(txt.slice(last)));t.parentNode.replaceChild(frag,t)})
}
var busy=0,roots=['gm','gp','cel'];
function run(){if(busy)return;busy=1;try{roots.forEach(function(id){var r=D.getElementById(id);if(r)conv(r)})}catch(e){}busy=0}
var mo=new MutationObserver(function(){run()});
function start(){roots.forEach(function(id){var r=D.getElementById(id);if(r)mo.observe(r,{childList:true,subtree:true,characterData:true})});run()}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start);else start();
/* ---------- shared helpers ---------- */
function ok(){A.defs()}
function counting(again){return function(){quiz({lang:'ar',again:again,rounds:8,gen:function(){ok();var k=1+rn(10),key=A.OKEYS[rn(A.OKEYS.length)],o=pickN([1,2,3,4,5,6,7,8,9,10],2,function(x){return x===k});o.push(k);var s=shuf(o),it='';for(var i=0;i<k;i++)it+='<span class="cnt-i" style="animation-delay:'+i*.07+'s">'+A.objSvg(key)+'</span>';
 return{head:'<div class="cnt-art">'+it+'</div><small>كم عددها؟</small>',say:'عدّ معي',opts:s,ok:s.indexOf(k),cls:'letters numb'}}})}}
window.gCount=function(){counting(window.gCount)()};
window.nums=function(){var AR=['١','٢','٣','٤','٥','٦','٧','٨','٩','١٠'];quiz({lang:'ar',again:window.nums,rounds:8,gen:function(){ok();var k=1+rn(10),key=A.OKEYS[rn(A.OKEYS.length)],o=pickN([1,2,3,4,5,6,7,8,9,10],2,function(x){return x===k});o.push(k);var s=shuf(o),it='';for(var i=0;i<k;i++)it+='<span class="cnt-i" style="animation-delay:'+i*.07+'s">'+A.objSvg(key)+'</span>';
 return{head:'<div class="cnt-art">'+it+'</div><small>كم عددهم؟</small>',say:'عدّ معي',opts:s.map(function(x){return AR[x-1]}),ok:s.indexOf(k),cls:'letters numb'}}})};
/* colors */
function colorGame(list,lang,again,qtxt,sayTxt){return function(){quiz({lang:lang,again:again,rounds:8,gen:function(){ok();var i=rn(list.length),o=pickN(list,2,function(x){return x===list[i]});o.push(list[i]);var s=shuf(o);
 return{head:'<div class="blob-w">'+A.blobSvg(list[i][1])+'</div><small>'+qtxt+'</small>',say:lang==='en'?list[i][0]:sayTxt,opts:s.map(function(x){return '<span class="clr-dot" style="background:'+x[1]+'"></span>'+x[0]}),ok:s.indexOf(list[i]),cls:'clrs'}}})}}
var CL9=[['أحمر','#ef4444'],['أزرق','#3b82f6'],['أخضر','#22c55e'],['أصفر','#facc15'],['برتقالي','#fb923c'],['بنفسجي','#8b5cf6'],['وردي','#ec4899'],['أسود','#111827'],['بني','#92400e']];
window.gColor=colorGame(CL9,'ar',function(){window.gColor()},'إيه اسم اللون ده؟','ما اسم هذا اللون');
if(typeof ENCOL!=='undefined')window.enCol=colorGame(ENCOL,'en',function(){window.enCol()},'What color is this?','');
/* shapes */
var SHP=[['دائرة','<circle cx="50" cy="50" r="40" fill="#38bdf8"/>','#38bdf8'],['مربع','<rect x="12" y="12" width="76" height="76" rx="12" fill="#4ade80"/>','#4ade80'],['مثلث','<path d="M50 10L92 86Q94 90 88 90L12 90Q6 90 8 86Z" fill="#fb923c" stroke="#fb923c" stroke-width="4" stroke-linejoin="round"/>','#fb923c'],['نجمة','<path d="M50 6L62 36L94 38L69 58L77 90L50 72L23 90L31 58L6 38L38 36Z" fill="#facc15" stroke="#facc15" stroke-width="4" stroke-linejoin="round"/>','#facc15'],['قلب','<path d="M50 90C14 62 8 42 8 30C8 16 20 8 32 8C42 8 48 14 50 20C52 14 58 8 68 8C80 8 92 16 92 30C92 42 86 62 50 90Z" fill="#f43f5e"/>','#f43f5e'],['معين','<path d="M50 6L90 50L50 94L10 50Z" fill="#a78bfa" stroke="#a78bfa" stroke-width="4" stroke-linejoin="round"/>','#a78bfa']];
function shapeSvg(sh){return '<svg class="shp" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="96" rx="34" ry="4" fill="#0003"/>'+sh[1].replace(/fill="[^"]+"/,'fill="'+sh[2]+'"')+sh[1].replace(/ stroke="[^"]*"/g,'').replace(/fill="[^"]+"/,'fill="url(#tkShade)"').replace(/ stroke-width="\d+"| stroke-linejoin="round"/g,'')+sh[1].replace(/ stroke="[^"]*"/g,'').replace(/fill="[^"]+"/,'fill="url(#tkShine)"').replace(/ stroke-width="\d+"| stroke-linejoin="round"/g,'')+'</svg>'}
window.gShape=function(){quiz({lang:'ar',again:window.gShape,rounds:8,gen:function(){ok();var a=SHP[rn(SHP.length)],o=pickN(SHP,2,function(x){return x===a});o.push(a);var s=shuf(o);return{head:'<div class="shp-w">'+shapeSvg(a)+'</div><small>إيه اسم الشكل ده؟</small>',say:a[0],opts:s.map(function(x){return x[0]}),ok:s.indexOf(a)}}})};
/* ---------- memory game (cards flip) ---------- */
function mem(pairs,lang,again,sayFn){ac();show('gp');ok();var A_=$('ga'),en=lang==='en',cards=[];pairs.forEach(function(p,i){cards.push({k:i,v:p[0]});cards.push({k:i,v:p[1]})});cards=shuf(cards);var open=[],done=0,lock=0,tries=0;
 $('gh').innerHTML='<div class="big">🃏</div><small>'+(en?'Match the pairs':'طابق الأزواج')+'</small>';
 A_.innerHTML='<div class="mem-grid" dir="ltr">'+cards.map(function(c,i){return '<button class="mc" data-i="'+i+'"><span class="mc-i"><span class="mc-b">❓</span><span class="mc-f">'+c.v+'</span></span></button>'}).join('')+'</div>';
 A_.onclick=function(e){var b=e.target.closest('.mc');if(!b||lock||b.classList.contains('up')||b.classList.contains('ok'))return;var i=+b.dataset.i;b.classList.add('up');beep(520,.08);if(sayFn)sayFn(cards[i]);open.push(i);
  if(open.length===2){var x=open[0],y=open[1];tries++;lock=1;var bx=A_.children[0].children[x],by=A_.children[0].children[y];
   if(cards[x].k===cards[y].k){setTimeout(function(){bx.classList.add('ok');by.classList.add('ok');beep(800,.15);try{fx(2)}catch(e){}open=[];lock=0;done++;
     if(done===pairs.length)setTimeout(function(){var st=tries<=pairs.length+2?3:tries<=pairs.length*2?2:1;gwin(8);fx(3);$('gh').innerHTML='<div class="big">'+'⭐'.repeat(st)+'</div><small>'+(en?'Great job!':'برافو!')+'</small>';tts(en?'Great job!':'ممتاز يا بطل',en?'en':'');A_.innerHTML='<button class="btn g" id="qa">'+(en?'Play again':'العب مرة أخرى')+'</button>';A_.onclick=function(ev){if(ev.target.id==='qa')again()}},500)},350)}
   else setTimeout(function(){bx.classList.add('wob');by.classList.add('wob');setTimeout(function(){bx.classList.remove('up','wob');by.classList.remove('up','wob');open=[];lock=0},450)},500)}}}
window.memory=function(){var P=shuf([...Array(28).keys()]).slice(0,6).map(function(i){return [LET[i],WD[i][1]]});mem(P,'ar',window.memory,null)};
window.enMem=function(){var P=shuf(ENL).slice(0,6).map(function(L){return [L,ENH[L][1]]});mem(P,'en',window.enMem,null)};
})();
