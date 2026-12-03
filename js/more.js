// Batch 3: lighter first load (models stream in the background), daily reward calendar + streak,
// weekly parent report, and more learning content after the letters (new words, simple sentences).
(function(){
const $$=i=>document.getElementById(i),rn=n=>Math.floor(Math.random()*n),sh=a=>a.slice().sort(()=>Math.random()-.5);
// ---------- 1) background model download ----------
function prefetch(){try{if(!navigator.serviceWorker||!navigator.onLine||(navigator.connection&&navigator.connection.saveData))return;
 navigator.serviceWorker.ready.then(r=>{if(r.active)r.active.postMessage({t:'prefetch'})}).catch(()=>{})}catch(e){}}
setTimeout(prefetch,9000);addEventListener('online',()=>setTimeout(prefetch,3000));
// ---------- 2) daily reward calendar + streak ----------
const RW=[50,70,90,120,160,220,350],tdy=()=>new Date().toDateString(),yst=()=>new Date(Date.now()-864e5).toDateString();
function streakNow(){return(S.day===tdy()||S.day===yst())?(S.streak||0):0}
window.daily=function(){try{ac()}catch(e){}
 const got=S.day===tdy();let gained=0,msgs='';
 if(!got){const was=S.day===yst()?(S.streak||0):0;if(S.day&&!was)msgs='بدأنا سلسلة جديدة، المهم إنك رجعت! 💪';
  S.streak=was+1;S.day=tdy();gained=RW[Math.min(S.streak,7)-1];S.coins+=gained;sv();hud();try{fx(8)}catch(e){}}
 const pos=Math.min(S.streak||1,7),cells=RW.map((v,i)=>{const d=i+1,done=d<pos||(d===pos),cur=d===pos;
  return '<div style="flex:1;min-width:0;border-radius:14px;padding:8px 2px;text-align:center;background:'+(cur?'linear-gradient(#fde68a,#f59e0b)':done?'#bbf7d0':'#e2e8f0')+';color:#102744;font:800 12px Cairo;border:'+(cur?'2px solid #b45309':'2px solid transparent')+'"><div>يوم '+d+'</div><div style="font-size:20px">'+(done?'✅':'🎁')+'</div><div>'+v+'💎</div></div>'}).join('');
 modal('<b class="mdl-t">📅 مكافأة اليوم</b>'+(got&&!gained?'<p>استلمت مكافأة النهاردة. ارجع بكرة عشان تكمل السلسلة!</p>':'<p style="font-size:22px">🎉 +'+gained+' 💎</p>')+
  '<div style="font:800 24px Cairo;margin:6px 0">🔥 '+(S.streak||0)+' '+((S.streak||0)===1?'يوم':'أيام متتالية')+'</div><div style="display:flex;gap:4px;direction:rtl;margin:8px 0">'+cells+'</div>'+(msgs?'<p><small>'+msgs+'</small></p>':'<p><small>كل يوم ترجع فيه المكافأة بتكبر، لحد اليوم السابع.</small></p>')+'<button class="btn s" data-x>تمام</button>');
 try{if(typeof dots==='function')dots()}catch(e){}};
const _or=window.openRewards;
if(typeof _or==='function')window.openRewards=function(){_or.apply(this,arguments);try{const b=document.querySelector('[data-rw="d"]'),n=streakNow();if(b&&n&&!b.querySelector('.stk')){const s=document.createElement('small');s.className='stk';s.style.cssText='display:block;font-size:12px';s.textContent='🔥 '+n;b.appendChild(s)}}catch(e){}};
// ---------- 3) weekly parent report ----------
function wkKey(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+1)%7));return d.toLocaleDateString('en-CA')} // week starts Saturday
function snap(){const st={};Object.entries(S.st||{}).forEach(([k,v])=>st[k]=[v.a,v.c]);return{k:wkKey(),t:S.t||0,done:Object.keys(S.claimed||{}).length,stars:typeof tot==='function'?tot():0,st,days:[]}}
function wkRoll(){if(!S.wk||S.wk.k!==wkKey()){const old=S.wk;S.wk=snap();if(old)S.wkPrev={k:old.k,days:old.days.length};sv()}return S.wk}
let lastT=-1;
function tick(){try{const w=wkRoll(),t=S.t||0;if(lastT>=0&&t>lastT&&!w.days.includes(tdy())){w.days.push(tdy());sv()}lastT=t}catch(e){}}
setInterval(tick,20000);tick();
function weekData(){const w=wkRoll(),A=[],C=[];let a=0,c=0;const per=[];
 Object.entries(S.st||{}).forEach(([k,v])=>{const b=w.st[k]||[0,0],da=v.a-b[0],dc=v.c-b[1];if(da>0){a+=da;c+=dc;per.push([k,da,dc])}});
 const mins=Math.max(0,Math.round(((S.t||0)-w.t)/60)),done=Math.max(0,Object.keys(S.claimed||{}).length-w.done),stars=Math.max(0,(typeof tot==='function'?tot():0)-w.stars);
 let stop='—';try{const i=LV.findIndex(l=>!S.claimed[l.id]);stop=i<0?'أنهى كل المراحل 🏆':(LV[i].w?'كلمة: ':'حرف: ')+LV[i].n+' (مرحلة '+(i+1)+' من '+LV.length+')'}catch(e){}
 return{a,c,acc:a?Math.round(c/a*100):0,mins,done,stars,days:w.days.length,stop,
  learned:per.filter(x=>x[2]/x[1]>=.7).sort((x,y)=>y[1]-x[1]).slice(0,8),weak:per.filter(x=>x[1]>=2&&x[2]/x[1]<.6).slice(0,6)}}
const chips=(l,t)=>l.length?l.map(x=>'<span class="rp-chip" dir="auto">'+x[0]+' · '+Math.round(x[2]/x[1]*100)+'%</span>').join(''):'<small>'+t+'</small>';
const _rep=window.openReport;
window.openReport=function(){if(typeof _rep==='function')_rep.apply(this,arguments);
 try{const w=weekData(),box=document.querySelectorAll('.mdl'),m=box[box.length-1];if(!m)return;
  const h='<div style="background:#eef6ff;border-radius:16px;padding:8px 10px;margin:6px 0;color:#102744"><b>🗓️ هذا الأسبوع</b><div class="rp-grid"><div><b>'+w.days+'/7</b><small>أيام لعب</small></div><div><b>'+w.mins+'</b><small>دقيقة</small></div><div><b>'+w.done+'</b><small>مراحل جديدة</small></div><div><b>'+(w.a?w.acc+'%':'—')+'</b><small>دقة ('+w.a+' إجابة)</small></div></div>'+
   '<p>📘 تعلّم وأتقن:</p><div>'+chips(w.learned,'لسه مفيش بيانات هذا الأسبوع')+'</div>'+(w.weak.length?'<p>🔴 يحتاج تدريب:</p><div>'+chips(w.weak,'')+'</div>':'')+
   '<p>📍 وقف عند: <b>'+w.stop+'</b></p>'+(S.streak?'<p><small>🔥 مكافأة يومية متتالية: '+streakNow()+' يوم</small></p>':'')+
   '<a class="btn g" style="display:block;text-decoration:none;text-align:center;margin-top:6px" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent('📊 تقرير Turbo Kids الأسبوعي\nأيام لعب: '+w.days+'/7\nدقائق: '+w.mins+'\nمراحل جديدة: '+w.done+'\nدقة الإجابات: '+(w.a?w.acc+'%':'—')+'\nوقف عند: '+w.stop)+'">📤 أرسل التقرير على واتساب</a></div>';
  const t=m.querySelector('.mdl-t');if(t)t.insertAdjacentHTML('afterend',h)}catch(e){}};
// ---------- 4) more content: new words + simple sentences ----------
const NW=[['بيت','🏠'],['شجرة','🌳'],['باب','🚪'],['كرسي','🪑'],['كتاب','📚'],['قلم','✏️'],['كرة','⚽'],['حليب','🥛'],['خبز','🍞'],['ماء','💧'],['شمس','☀️'],['قمر','🌙'],['نجمة','⭐'],['قطة','🐱'],['كلب','🐶'],['عصفور','🐦'],['سمكة','🐟'],['موزة','🍌'],['سيارة','🚗'],['طائرة','✈️'],['دراجة','🚲'],['حذاء','👟'],['قميص','👕'],['قبعة','🧢'],['سرير','🛏️'],['ساعة','🕐'],['مفتاح','🔑'],['وردة','🌹'],['مظلة','☂️'],['جزرة','🥕']];
const opts3=(arr,a,g)=>{const o=[a];while(o.length<3){const x=arr[rn(arr.length)];if(!o.some(y=>g(y)===g(x)))o.push(x)}const s=sh(o);return[s.map(g),s.indexOf(a)]};
window.arNewPic=()=>quiz({lang:'ar',again:arNewPic,gen:()=>{const a=NW[rn(NW.length)],[o,ok]=opts3(NW,a,x=>x[0]);return{head:'<div class="big">'+a[1]+'</div><small>ما اسم هذه الصورة؟</small>',say:a[0],opts:o,ok}}});
window.arNewListen=()=>quiz({lang:'ar',again:arNewListen,gen:()=>{const a=NW[rn(NW.length)],[o,ok]=opts3(NW,a,x=>x[1]);return{head:'<div class="big">🔊</div><small>اسمع واختر الصورة الصحيحة</small>',say:a[0],opts:o,ok,cls:'pics'}}});
// [emoji, sentence with ___, right word, two wrong words]
const SN=[['🐱','القطة تشرب ___','حليب','حجر','كتاب'],['🐦','العصفور يطير في ___','السماء','البحر','الكرسي'],['🐟','السمكة تسبح في ___','الماء','الهواء','الرمل'],['☀️','الشمس تظهر في ___','النهار','الليل','الكتاب'],['🌙','القمر يظهر في ___','الليل','النهار','المدرسة'],['🍎','أنا آكل ___','تفاحة','سيارة','حذاء'],['🚗','السيارة تسير على ___','الطريق','السرير','القمر'],['📖','أنا أقرأ ___','كتابًا','حذاءً','شجرةً'],['🐓','الديك يصيح في ___','الصباح','الحذاء','الكتاب'],['🛏️','أنام على ___','السرير','الباب','الشجرة'],['🪥','أنظف أسناني بـ ___','الفرشاة','الكرة','الكتاب'],['👟','أرتدي ___ في قدمي','حذاء','قبعة','قلمًا'],['🌧️','المطر ينزل من ___','السحاب','الأرض','البحر'],['🐄','البقرة تعطينا ___','اللبن','الحذاء','الكتاب'],['✏️','أكتب بـ ___','القلم','الملعقة','الكرة'],['🥄','آكل الشوربة بـ ___','الملعقة','القلم','المقص'],['👁️','أرى بـ ___','عيني','أذني','قدمي'],['👂','أسمع بـ ___','أذني','عيني','أنفي'],['🏫','أذهب إلى ___ لأتعلم','المدرسة','البحر','المطبخ'],['🐘','الفيل ___ جدًا','كبير','صغير','طائر'],['🔥','النار ___','ساخنة','باردة','ناعمة'],['❄️','الثلج ___','بارد','ساخن','حار'],['🏠','أنا أسكن في ___','بيت','نهر','ورقة'],['🪁','الطائرة الورقية تطير في ___','الهواء','الماء','التراب']];
window.arSentence=()=>quiz({lang:'ar',again:arSentence,gen:()=>{const q=SN[rn(SN.length)],s=sh([q[2],q[3],q[4]]),full=q[1].replace('___',q[2]);return{head:'<div class="big">'+q[0]+'</div><div class="big" style="font-size:30px">'+q[1].replace('___','＿＿＿')+'</div><small>اختر الكلمة المناسبة للجملة</small>',say:full,opts:s,ok:s.indexOf(q[2]),cls:'letters'}}});
if(typeof GAMES_AR!=='undefined'){GAMES_AR.push(['📝','أكمل الجملة','اختر الكلمة المناسبة','arSentence','g'],['🆕','كلمات جديدة','تعلّم كلمات جديدة','arNewPic','o'],['👂','اسمع الكلمة الجديدة','اسمع واختر الصورة','arNewListen','p'])}
})();
