/* TURBO KIDS 2 - recorded voice files + real sound effects.
   Speech clips ship as real files in assets/audio/v/ (listed in manifest.json). This layer
   pre-decodes them into the audio2 clip cache (TKaudio.bufs) so every letter, haraka, word,
   number, colour and praise line plays as a recording instead of the browser voice.
   Right/wrong/pop/win effects play as real files from assets/audio/fx/. */
(function(){
'use strict';
var VBASE='assets/audio/v/',FBASE='assets/audio/fx/';
var MAN=null,pend={},fxB={},fxP={};
var vol=function(){try{return Math.max(0,Math.min(1,Number(S.volume!=null?S.volume:.75)))}catch(e){return .75}};
var sOn=function(){try{return !!S.set.S}catch(e){return true}};
var acOk=function(){try{return typeof AC!=='undefined'&&AC}catch(e){return false}};
var hxs=function(t){return[...String(t)].map(function(c){return c.codePointAt(0).toString(16)}).join('-')};
var AR_NUM={'1':'واحد','2':'اثنان','3':'ثلاثة','4':'أربعة','5':'خمسة','6':'ستة','7':'سبعة','8':'ثمانية','9':'تسعة','10':'عشرة'};
var EN_NUM={'1':'one','2':'two','3':'three','4':'four','5':'five','6':'six','7':'seven','8':'eight','9':'nine','10':'ten'};
/* same candidate keys as audio2 */
function cands(t,lg){
  var s=String(t==null?'':t).trim(),en=lg==='en'||/^[\x00-\x7f]+$/.test(s),o=[];
  if(!s)return o;
  o.push('p-'+hxs(s)+'.mp3');
  var bare=s.replace(/[!.\u061f?\u060c,]+$/,'');
  if(bare!==s)o.push('p-'+hxs(bare)+'.mp3');
  o.push('p-'+hxs(bare+'!')+'.mp3');
  if(en){
    var l=bare.toLowerCase();
    if(/^[a-z]$/i.test(bare))o.push('enl-'+hxs(bare.toUpperCase())+'.mp3');
    o.push('en-'+hxs(EN_NUM[bare]||l)+'.mp3');
  }else{
    var w=AR_NUM[bare]||bare;
    if(w!==bare)o.push('p-'+hxs(w)+'.mp3');
    o.push(hxs(w)+'.mp3');
    if([...bare].length===1)o.push(hxs(bare+'\u064e')+'.mp3');
  }
  return o;
}
var key=function(u){var m=/([0-9a-f-]+)\.mp3$/.exec(u||'');return m?m[1]+'.mp3':null};
/* fetch + decode a clip file straight into the audio2 cache */
function ensure(f){
  try{
    if(!MAN||!MAN[f])return null;
    if(window.TKaudio&&TKaudio.bufs&&TKaudio.bufs[f])return null;
    if(pend[f])return pend[f];
    if(!acOk())return null;
    return pend[f]=fetch(VBASE+f).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()})
      .then(function(ab){return new Promise(function(ok,no){AC.decodeAudioData(ab,ok,no)})})
      .then(function(b){if(window.TKaudio&&TKaudio.bufs)TKaudio.bufs[f]=b;delete pend[f];return b})
      .catch(function(){delete pend[f];return null});
  }catch(e){return null}
}
/* warm the cache in idle time so clips are ready before the games ask for them */
function preload(){
  if(!MAN||!acOk()){setTimeout(preload,900);return}
  var ks=Object.keys(MAN),i=0;
  (function step(){
    var n=0;
    while(i<ks.length&&n<6){ensure(ks[i++]);n++}
    if(i<ks.length)(window.requestIdleCallback||setTimeout)(step,150);
  })();
}
fetch(VBASE+'manifest.json').then(function(r){return r.json()}).then(function(a){
  MAN={};for(var i=0;i<a.length;i++)MAN[a[i]]=1;
  if(document.readyState==='complete')setTimeout(preload,600);else addEventListener('load',function(){setTimeout(preload,600)});
}).catch(function(){});
/* speech: warm the needed file, then let the normal voice chain play it */
var prevSay=window.say;
if(prevSay){window.say=say=function(q){
  try{var f=q&&(q.lang==='en'&&q.sp?'en-'+hxs(q.sp)+'.mp3':key(q.a));if(f)ensure(f)}catch(e){}
  return prevSay.apply(this,arguments)}}
var prevTts=window.tts;
if(prevTts){window.tts=tts=function(t,lg){
  try{if(MAN){var cs=cands(t,lg);for(var i=0;i<cs.length;i++){if(MAN[cs[i]]){ensure(cs[i]);break}}}}catch(e){}
  return prevTts.apply(this,arguments)}}
/* real sound-effect files */
function sfx(n){
  try{
    if(!sOn()||!acOk())return;
    var play=function(b){try{if(!b)return;if(AC.state==='suspended')AC.resume();
      var s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=Math.min(1,vol());
      s.connect(g);g.connect(AC.destination);s.start()}catch(e){}};
    if(fxB[n])return play(fxB[n]);
    if(!fxP[n])fxP[n]=fetch(FBASE+n+'.mp3').then(function(r){return r.arrayBuffer()})
      .then(function(ab){return new Promise(function(ok,no){AC.decodeAudioData(ab,ok,no)})})
      .then(function(b){fxB[n]=b;return b}).catch(function(){return null});
    fxP[n].then(play);
  }catch(e){}
}
var prevBeep=window.beep;
if(prevBeep){window.beep=beep=function(f,d,t){
  try{
    if(!sOn())return;
    if(t)return;                       /* second note of the old chime: covered by right.mp3 */
    if(f===660||f===800)return sfx('right');
    if(f===880)return;                 /* part of the old chime */
    if(f<=320&&f!==240)return sfx('wrong');
  }catch(e){}
  return prevBeep.apply(this,arguments)}}
window.TKPopSnd=function(){sfx('pop')};   /* games-art.js calls this when a balloon pops */
if(typeof gwin==='function'){var pg=gwin;window.gwin=gwin=function(n){sfx('win');return pg.apply(this,arguments)}}
})();
