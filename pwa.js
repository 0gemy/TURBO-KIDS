/* TURBO KIDS — "تثبيت اللعبة" (PWA install bar + iOS steps). Additive only: no game logic here. */
(function(){
  if(window.__tkPwa) return; window.__tkPwa=1;
  var D=document, KEY='tk_pwa_hide', DAY=864e5;
  function standalone(){try{return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true}catch(e){return false}}
  function isIOS(){var u=navigator.userAgent||'';return /iPad|iPhone|iPod/.test(u)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)}
  function isAndroid(){return /Android/i.test(navigator.userAgent||'')}
  function $(id){return D.getElementById(id)}
  function el(t,c,h){var e=D.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}

  // ---- styles (injected once) ----
  var css=D.createElement('style');
  css.textContent=[
   '.tk-inst{display:none;width:min(100%,540px);align-items:center;gap:8px}',
   '.tk-inst.on{display:flex}',
   '.tk-inst-b{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:18px;padding:11px 14px;background:linear-gradient(160deg,#fb923c,#ea580c);color:#fff;font:800 15px Cairo,system-ui,sans-serif;box-shadow:0 4px 0 #c2410c;animation:tkIn .28s ease-out}',
   '.tk-inst-b:active{transform:translateY(1px);box-shadow:0 3px 0 #c2410c}',
   '.tk-inst-b small{font:700 12px Cairo,sans-serif;opacity:.9}',
   '.tk-inst-x{flex:none;width:32px;height:32px;border-radius:50%;border:0;background:#ffffff26;color:#fff;font:700 15px Cairo,sans-serif}',
   '.tk-mdl{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;padding:16px;background:#021022c9;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);font-family:Cairo,system-ui,sans-serif}',
   '.tk-card{width:min(100%,400px);max-height:86vh;overflow:auto;background:#fff;color:#102744;border-radius:24px;padding:18px 16px 14px;box-shadow:0 20px 44px #0007;text-align:right}',
   '.tk-card h3{margin:0 0 4px;font:900 22px Cairo,sans-serif;color:#102744}',
   '.tk-card p{margin:0 0 12px;font:600 15px Cairo,sans-serif;color:#475569;line-height:1.7}',
   '.tk-step{display:flex;align-items:flex-start;gap:10px;background:#f1f5f9;border:2px solid #e2e8f0;border-radius:16px;padding:10px 12px;margin:8px 0;font:700 15px Cairo,sans-serif;color:#102744;line-height:1.6}',
   '.tk-step i{flex:none;width:26px;height:26px;border-radius:50%;background:#fb923c;color:#fff;display:grid;place-items:center;font:800 14px Poppins,Cairo,sans-serif;font-style:normal}',
   '.tk-card .tk-ok{width:100%;margin-top:10px;border:0;border-radius:16px;padding:14px;background:#102744;color:#fff;font:800 17px Cairo,sans-serif}',
   '.tk-toast{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 30px);transform:translateX(-50%);z-index:90;background:#0f172a;color:#fff;border-radius:999px;padding:11px 18px;font:800 15px Cairo,sans-serif;box-shadow:0 10px 26px #0007;animation:tkIn .25s ease-out;white-space:nowrap}',
   '@keyframes tkIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}',
   'html.rm .tk-inst-b,html.rm .tk-toast{animation:none!important}'
  ].join('');
  (D.head||D.documentElement).appendChild(css);

  function toast(t){var e=el('div','tk-toast',t);D.body.appendChild(e);setTimeout(function(){e.style.opacity='0';e.style.transition='opacity .3s';setTimeout(function(){e.remove()},320)},2400)}

  // ---- install prompt ----
  var deferred=window.__tkBip||null;
  addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;sync()});
  addEventListener('appinstalled',function(){deferred=null;window.__tkInst=1;try{localStorage.setItem(KEY,'installed')}catch(e){}sync();toast('تم تثبيت اللعبة على جهازك')});

  function installed(){if(standalone()||window.__tkInst)return true;try{return localStorage.getItem(KEY)==='installed'}catch(e){return false}}
  function dismissed(){try{var v=localStorage.getItem(KEY);if(v==='installed')return true;var t=+v;return !!t&&Date.now()-t<14*DAY}catch(e){return false}}

  // ---- "how to install" card ----
  function how(){
    var old=D.querySelector('.tk-mdl');if(old)old.remove();
    var m=el('div','tk-mdl'),c=el('div','tk-card');
    if(isIOS()){
      c.innerHTML='<h3>ثبّت اللعبة على شاشتك</h3><p>من سفاري على الآيفون أو الآيباد، الخطوات بسيطة:</p>'
       +'<div class="tk-step"><i>1</i><span>اضغط زر المشاركة اللي تحت في المتصفح.</span></div>'
       +'<div class="tk-step"><i>2</i><span>اختار <b>«إضافة إلى الشاشة الرئيسية»</b> من القائمة.</span></div>'
       +'<div class="tk-step"><i>3</i><span>اضغط <b>«إضافة»</b> فوق. هتلاقي أيقونة اللعبة على شاشتك وبتفتح زي أي تطبيق.</span></div>'
       +'<button class="tk-ok">تمام</button>';
    }else{
      c.innerHTML='<h3>ثبّت اللعبة على شاشتك</h3><p>هتفتح زي أي تطبيق: بملء الشاشة ومن غير شريط المتصفح، وتفضل محفوظة على جهازك.</p>'
       +'<div class="tk-step"><i>1</i><span>افتح قائمة المتصفح <b>⋮</b> (فوق على اليمين أو تحت).</span></div>'
       +'<div class="tk-step"><i>2</i><span>اختار <b>«تثبيت التطبيق»</b> أو <b>«إضافة إلى الشاشة الرئيسية»</b>.</span></div>'
       +'<div class="tk-step"><i>3</i><span>اضغط <b>«تثبيت»</b>. هتلاقي أيقونة TURBO KIDS على شاشتك.</span></div>'
       +'<button class="tk-ok">تمام</button>';
    }
    m.appendChild(c);D.body.appendChild(m);
    m.addEventListener('click',function(e){if(e.target===m||e.target.classList.contains('tk-ok'))m.remove()});
  }

  // ---- the action ----
  function install(){
    if(installed()){toast('اللعبة متثبتة على جهازك ✅');return}
    if(deferred&&deferred.prompt){
      var d=deferred;deferred=null;
      try{d.prompt()}catch(e){how();return}
      if(d.userChoice)d.userChoice.then(function(r){
        if(r&&r.outcome==='accepted'){try{localStorage.setItem(KEY,'installed')}catch(e){}toast('تم تثبيت اللعبة على جهازك')}
        else{try{localStorage.setItem(KEY,String(Date.now()))}catch(e){}}
        sync();
      }).catch(function(){});
      return;
    }
    how();
  }
  window.tkInstall=install;

  // ---- bar on the home screen (in the layout, never over the buttons) ----
  var bar=el('div','tk-inst','<button class="tk-inst-b">📲 ثبّت اللعبة<small>على شاشتك</small></button><button class="tk-inst-x" aria-label="إخفاء">✕</button>');
  function place(){
    var home=$('home');if(!home||bar.parentNode===home)return;
    var nav=home.querySelector('.hm-nav');
    if(nav)home.insertBefore(bar,nav);else home.appendChild(bar);
  }
  bar.querySelector('.tk-inst-b').onclick=install;
  bar.querySelector('.tk-inst-x').onclick=function(){try{localStorage.setItem(KEY,String(Date.now()))}catch(e){}sync()};
  function sync(){
    place();
    var home=$('home'),on=!!(home&&home.classList.contains('on'));
    var show=on&&!installed()&&!dismissed()&&(!!deferred||isIOS()||isAndroid());
    bar.classList.toggle('on',show);
    var b=$('pwaInst');if(b)b.style.display=installed()?'none':'';
  }
  function watch(){var h=$('home');if(!h||!window.MutationObserver)return;new MutationObserver(sync).observe(h,{attributes:true,attributeFilter:['class']});sync()}

  // ---- settings row ----
  function addSet(){
    var set=$('set');if(!set||$('pwaInst'))return;
    var b=el('button','btn');b.id='pwaInst';b.type='button';b.textContent='📲 تثبيت اللعبة على الشاشة';
    b.onclick=install;
    var secs=set.querySelectorAll('.st-sec'),box=secs[secs.length-1];
    if(box)box.appendChild(b);else{var back=set.querySelector('.st-back');set.insertBefore(b,back||null)}
    if(installed())b.style.display='none';
  }
  var _tg=window.tg;
  if(typeof _tg==='function')window.tg=function(){var r=_tg.apply(this,arguments);try{addSet()}catch(e){}return r};
  var _om=window.openMore;
  if(typeof _om==='function')window.openMore=function(){
    var r=_om.apply(this,arguments);
    try{var sh=[].slice.call(D.querySelectorAll('.mdl .sheet')).pop();
      if(sh&&!sh.querySelector('[data-pwa]')){
        var b=el('button','','<span>📲</span>تثبيت اللعبة على الشاشة');
        b.setAttribute('data-pwa','1');
        b.style.cssText='background:linear-gradient(145deg,#fb923c,#ea580c);color:#fff';
        b.onclick=function(e){e.stopPropagation();var m=b.closest('.mdl');if(m)m.remove();install()};
        sh.appendChild(b);
      }}catch(e){}
    return r;
  };

  function boot(){place();watch();addSet()}
  if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* TURBO KIDS: phone back button goes one step back inside the game (browser + installed app). */
(function(){
  if(window.__tkBack) return; window.__tkBack=1;
  var D=document, stk=[], cur='pre', skip=0, NOSTACK={pre:1,hud:1,res:1,gp:1,pz:1};
  function scr(){var e=D.querySelector('.scr.on');return e?e.id:cur}
  function guard(){try{history.pushState({tkg:1},'',location.href)}catch(e){}}
  try{history.replaceState({tkb:1},'',location.href);guard()}catch(e){return}
  function wrap(){
    var o=window.show; if(typeof o!=='function'||o.__tkw) return;
    var w=function(id){
      var from=scr();
      if(!skip&&id!==from){
        if(id==='home') stk=[];
        else if(!NOSTACK[from]&&stk[stk.length-1]!==from) stk.push(from);
      }
      cur=id;
      return o.apply(this,arguments);
    };
    w.__tkw=1; window.show=w;
  }
  function closeMdl(){
    var m=[].slice.call(D.querySelectorAll('.tk-mdl,.mdl,.modal,.tk-sheet')).filter(function(e){var c=getComputedStyle(e);return c.display!=='none'&&c.visibility!=='hidden'&&(e.offsetParent!==null||c.position==='fixed')}).pop();
    if(!m) return false;
    try{m.click()}catch(e){}
    if(D.body.contains(m)) m.remove();
    return true;
  }
  function back(){
    if(closeMdl()) return;
    var s=scr(), pz=D.getElementById('pz');
    if(pz&&pz.classList.contains('on')){try{pause(0)}catch(e){}return}
    if(s==='hud'){try{pause(1);return}catch(e){}}
    var prev=stk.pop();
    if(!prev&&s!=='home'&&s!=='pre') prev='home';
    if(prev){skip=1;try{go(prev)}catch(e){try{show(prev)}catch(e2){}}skip=0;return}
    // at the home screen: really leave (past our guard entry)
    window.__tkLeaving=1; history.go(-2);
  }
  addEventListener('popstate',function(e){
    if(window.__tkLeaving) return;
    guard(); back();
  });
  wrap(); addEventListener('load',wrap);
})();
