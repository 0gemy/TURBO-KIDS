/* Turbo Kids - mini-game art (balloons, counting, colors). Inline SVG, no external files. */
(function(){
var D=document;
function defs(){if(D.getElementById('tkArtDefs'))return;var d=D.createElement('div');d.id='tkArtDefs';d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
d.innerHTML='<svg width="0" height="0"><defs>'+
'<radialGradient id="tkShine" cx=".32" cy=".25" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'+
'<radialGradient id="tkShade" cx=".5" cy=".1" r=".95"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient>'+
'</defs></svg>';D.body.appendChild(d)}
var PAL=['#38BDF8','#4ADE80','#FB923C','#A78BFA','#F43F5E','#FACC15'];
function shade(h,k){var n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;r=Math.max(0,Math.min(255,Math.round(r*k)));g=Math.max(0,Math.min(255,Math.round(g*k)));b=Math.max(0,Math.min(255,Math.round(b*k)));return'#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
function balloonSvg(c){var dk=shade(c,.72);
return '<svg class="bsv" viewBox="0 0 100 150" aria-hidden="true">'+
'<path d="M50 112 C42 124 58 132 50 148" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round"/>'+
'<path d="M50 4C82 4 96 30 92 56C88 82 66 98 50 102C34 98 12 82 8 56C4 30 18 4 50 4Z" fill="'+c+'"/>'+
'<path d="M50 4C82 4 96 30 92 56C88 82 66 98 50 102C34 98 12 82 8 56C4 30 18 4 50 4Z" fill="url(#tkShade)"/>'+
'<path d="M50 4C82 4 96 30 92 56C88 82 66 98 50 102C34 98 12 82 8 56C4 30 18 4 50 4Z" fill="url(#tkShine)"/>'+
'<ellipse cx="30" cy="30" rx="7" ry="13" fill="#fff" opacity=".55" transform="rotate(25 30 30)"/>'+
'<path d="M50 99L41 112Q50 108 59 112Z" fill="'+dk+'"/></svg>'}
var OBJ={
apple:'<circle cx="32" cy="38" r="21" fill="#ef4444"/><circle cx="32" cy="38" r="21" fill="url(#tkShade)"/><circle cx="32" cy="38" r="21" fill="url(#tkShine)"/><path d="M32 18Q31 11 36 7" stroke="#7c4a1e" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M34 14Q44 6 52 12Q44 20 34 14Z" fill="#22c55e"/>',
star:'<path d="M32 5L40 24L60 26L45 40L50 59L32 49L14 59L19 40L4 26L24 24Z" fill="#facc15" stroke="#f59e0b" stroke-width="3" stroke-linejoin="round"/><path d="M32 12L37 25L50 26" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>',
fish:'<path d="M50 32L62 20L62 44Z" fill="#f97316"/><ellipse cx="29" cy="32" rx="25" ry="16" fill="#fb923c"/><ellipse cx="29" cy="32" rx="25" ry="16" fill="url(#tkShade)"/><ellipse cx="29" cy="32" rx="25" ry="16" fill="url(#tkShine)"/><path d="M24 17Q30 8 38 17Z" fill="#f97316"/><circle cx="14" cy="28" r="4.5" fill="#fff"/><circle cx="13" cy="28" r="2.3" fill="#111827"/><path d="M8 38Q12 41 16 38" stroke="#9a3412" stroke-width="2" fill="none" stroke-linecap="round"/>',
car:'<path d="M6 40Q6 30 14 29L20 18Q22 14 27 14L41 14Q46 14 49 19L54 29Q60 30 60 38L60 44L6 44Z" fill="#ef4444"/><path d="M6 40Q6 30 14 29L20 18Q22 14 27 14L41 14Q46 14 49 19L54 29Q60 30 60 38L60 44L6 44Z" fill="url(#tkShine)"/><path d="M23 20L28 20L28 29L17 29Z M32 20L41 20L47 29L32 29Z" fill="#bae6fd"/><circle cx="19" cy="45" r="8" fill="#1f2937"/><circle cx="19" cy="45" r="3.5" fill="#cbd5e1"/><circle cx="48" cy="45" r="8" fill="#1f2937"/><circle cx="48" cy="45" r="3.5" fill="#cbd5e1"/><rect x="55" y="33" width="5" height="5" rx="2" fill="#fde68a"/>',
chick:'<circle cx="32" cy="36" r="22" fill="#fde047"/><circle cx="32" cy="36" r="22" fill="url(#tkShade)"/><circle cx="32" cy="36" r="22" fill="url(#tkShine)"/><path d="M26 14Q30 6 33 14Q37 8 38 15" stroke="#facc15" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="24" cy="32" r="3.5" fill="#111827"/><circle cx="40" cy="32" r="3.5" fill="#111827"/><path d="M27 39L37 39L32 46Z" fill="#f97316"/><ellipse cx="18" cy="40" rx="4" ry="2.5" fill="#fb7185" opacity=".6"/><ellipse cx="46" cy="40" rx="4" ry="2.5" fill="#fb7185" opacity=".6"/>',
cookie:'<circle cx="32" cy="32" r="25" fill="#d6a05b"/><circle cx="32" cy="32" r="25" fill="url(#tkShade)"/><circle cx="32" cy="32" r="25" fill="url(#tkShine)"/><circle cx="22" cy="24" r="4" fill="#6b3f1d"/><circle cx="40" cy="22" r="3.5" fill="#6b3f1d"/><circle cx="36" cy="38" r="4.5" fill="#6b3f1d"/><circle cx="22" cy="40" r="3.5" fill="#6b3f1d"/><circle cx="46" cy="36" r="3" fill="#6b3f1d"/>',
flower:'<g fill="#f472b6"><circle cx="32" cy="14" r="10"/><circle cx="50" cy="27" r="10"/><circle cx="43" cy="48" r="10"/><circle cx="21" cy="48" r="10"/><circle cx="14" cy="27" r="10"/></g><circle cx="32" cy="34" r="10" fill="#facc15"/><circle cx="29" cy="31" r="3" fill="#fff" opacity=".6"/>'
};
var OKEYS=Object.keys(OBJ);
function objSvg(k){return '<svg class="osv" viewBox="0 0 64 64" aria-hidden="true">'+OBJ[k]+'</svg>'}
function blobSvg(c){var dk=shade(c,.75);return '<svg class="blob" viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="108" rx="40" ry="7" fill="#0003"/><path d="M60 8C76 30 100 48 100 74C100 96 82 110 60 110C38 110 20 96 20 74C20 48 44 30 60 8Z" fill="'+c+'" stroke="'+dk+'" stroke-width="3"/><path d="M60 8C76 30 100 48 100 74C100 96 82 110 60 110C38 110 20 96 20 74C20 48 44 30 60 8Z" fill="url(#tkShade)"/><path d="M60 8C76 30 100 48 100 74C100 96 82 110 60 110C38 110 20 96 20 74C20 48 44 30 60 8Z" fill="url(#tkShine)"/><ellipse cx="44" cy="70" rx="7" ry="15" fill="#fff" opacity=".5" transform="rotate(12 44 70)"/></svg>'}
function popSound(){try{if(window.TKPopSnd){window.TKPopSnd();return}if(!S.set.S||!AC)return;var n=AC.sampleRate*.14|0,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);var s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=.5*Math.max(0,Math.min(1,Number(S.volume==null?.75:S.volume)));s.connect(g);g.connect(AC.destination);s.start();
var o=AC.createOscillator(),g2=AC.createGain();o.frequency.setValueAtTime(520,AC.currentTime);o.frequency.exponentialRampToValueAtTime(90,AC.currentTime+.12);g2.gain.setValueAtTime(.18*Math.max(0,Math.min(1,Number(S.volume==null?.75:S.volume))),AC.currentTime);g2.gain.exponentialRampToValueAtTime(.001,AC.currentTime+.14);o.connect(g2);g2.connect(AC.destination);o.start();o.stop(AC.currentTime+.15)}catch(e){}}
function shards(el,col){var r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height*.4;
for(var i=0;i<12;i++){var p=D.createElement('i');p.className='tk-shard';var a=Math.PI*2*i/12+Math.random()*.4,d=50+Math.random()*50;
p.style.cssText='left:'+cx+'px;top:'+cy+'px;background:'+col+';--dx:'+Math.cos(a)*d+'px;--dy:'+Math.sin(a)*d+'px;--rot:'+(Math.random()*360|0)+'deg';D.body.appendChild(p);setTimeout(function(q){return function(){q.remove()}}(p),700)}}
D.addEventListener('pointerdown',function(e){var b=e.target.closest&&e.target.closest('.qg-opts.bal .qg-o');if(!b||b.disabled||b.classList.contains('good')||b.classList.contains('popped'))return;
if(+b.dataset.i===window.__tkOk){b.classList.add('popped');popSound();shards(b,b.dataset.col||'#fff')}else{b.classList.remove('wob');void b.offsetWidth;b.classList.add('wob')}},true);
window.TKArt={defs:defs,PAL:PAL,shade:shade,balloonSvg:balloonSvg,objSvg:objSvg,OKEYS:OKEYS,blobSvg:blobSvg,popSound:popSound,shards:shards};
function balloonGame(lang,again,letters,rounds){quiz({lang:lang,again:again,rounds:rounds,gen:function(){defs();var t=letters[rn(letters.length)],o=pickN(letters,5,function(x){return x===t});o.push(t);var s=shuf(o),ok=s.indexOf(t);window.__tkOk=ok;var en=lang==='en';
return{head:'<div class="big">'+t+'</div><small>'+(en?'Pop the balloon with this letter':'اضغط على البالونة اللي عليها هذا الحرف')+'</small>',say:t,opts:s.map(function(x,i){var c=PAL[i%6];return '<span class="bal-w" data-col="'+c+'" style="--d:'+(i*.25)+'s">'+balloonSvg(c)+'<b class="'+(en?'en':'')+'">'+x+'</b></span>'}),ok:ok,cls:'bal'}}})}
window.balloons=function(){balloonGame('ar',window.balloons,LET,8)};
window.enPop=function(){balloonGame('en',window.enPop,ENL,10)};
/* the option buttons need data-col for the shard colour: copy it from the inner span */
new MutationObserver(function(){D.querySelectorAll('.qg-opts.bal .qg-o').forEach(function(b){var w=b.querySelector('.bal-w');if(w&&!b.dataset.col){b.dataset.col=w.dataset.col;b.style.setProperty('--d',w.style.getPropertyValue('--d'))}})}).observe(D.body,{childList:true,subtree:true});
window.arCount=function(){quiz({lang:'ar',again:window.arCount,rounds:8,gen:function(){defs();var k=1+rn(10),key=OKEYS[rn(OKEYS.length)],o=pickN([1,2,3,4,5,6,7,8,9,10],2,function(x){return x===k});o.push(k);var s=shuf(o),it='';for(var i=0;i<k;i++)it+='<span class="cnt-i" style="animation-delay:'+i*.07+'s">'+objSvg(key)+'</span>';
return{head:'<div class="cnt-art">'+it+'</div><small>كم عددها؟</small>',say:'عدّ معي',opts:s,ok:s.indexOf(k),cls:'letters numb'}}})};
var CLR=[['أحمر','#ef4444'],['أزرق','#3b82f6'],['أخضر','#22c55e'],['أصفر','#facc15'],['برتقالي','#f97316'],['بنفسجي','#8b5cf6'],['وردي','#f472b6'],['بني','#92400e']];
window.clr=function(){quiz({lang:'ar',again:window.clr,rounds:8,gen:function(){defs();var i=rn(CLR.length),o=pickN(CLR,2,function(x){return x===CLR[i]});o.push(CLR[i]);var s=shuf(o);
return{head:'<div class="blob-w">'+blobSvg(CLR[i][1])+'</div><small>ما اسم هذا اللون؟</small>',say:'ما اسم هذا اللون',opts:s.map(function(x){return '<span class="clr-dot" style="background:'+x[1]+'"></span>'+x[0]}),ok:s.indexOf(CLR[i]),cls:'clrs'}}})};
})();
