'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const root=$('contact'), frame=$('viewfinder'), autofocus=$('autofocus'), flash=$('shutter-flash'), trigger=$('focus-trigger'), panel=$('contact-panel');
  const control=$('capture-control'), feedback=$('copy-feedback');
  let feedbackTimer=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let chapterVisible=parent===window||!document.documentElement.dataset.chapter,inactiveAt=performance.now();
  const corners=[...$('af-corners').children];
  const text=(node,value)=>{if(node.textContent!==value)node.textContent=value;};
  let playhead=0, goal=0, animation=null, raf=0;
  let contact={email:null,wechat:null,resumeUrl:null,wechatQrUrl:null}, copyEpoch=0, feedbackToken=0;
  const ease=x=>(1-Math.cos(Math.PI*x))/2;
  function render() {
    // The composition stays fixed; only optical clarity and the auxiliary AF strokes change.
    const phase=(a,b)=>ease(Math.max(0,Math.min(1,(playhead-a)/(b-a))));
    // One fixed information DOM, with a short lens hunt before the final lock.
    const blurStops=[[0,20],[.30,4.5],[.46,12],[.72,0],[1,0]];
    const sample=(stops,t)=>{
      for(let i=1;i<stops.length;i++)if(t<=stops[i][0]){
        const [a,x]=stops[i-1],[b,y]=stops[i];return x+(y-x)*ease((t-a)/(b-a));
      }
      return stops.at(-1)[1];
    };
    // Refocus resets clarity monotonically; it does not replay a shutter backwards.
    const reset=animation?ease((animation.from-playhead)/(animation.from-animation.to||1)):1;
    const blur=goal===0&&animation?animation.fromBlur+(20-animation.fromBlur)*reset:goal===0?20:sample(blurStops,playhead);
    const filter=blur===0?'none':`blur(${blur.toFixed(3)}px)`;
    if(panel.style.filter!==filter)panel.style.filter=filter;
    // A permanent cross and nearby corner strokes form one compact AF reticle.
    const tightening=phase(0,.18)*(1-phase(.25,.43))+.65*phase(.46,.64)*(1-phase(.72,.78));
    const inset=34-7*tightening, arm=12;
    const corner=`M ${inset-arm} ${-inset} L ${inset} ${-inset} L ${inset} ${-inset+arm}`;
    for(const path of corners)if(path.getAttribute('d')!==corner)path.setAttribute('d',corner);
    autofocus.style.opacity=String(1-phase(.79,.85));
    autofocus.style.transform=`translate(-50%, -50%) scale(${1-.08*tightening})`;
    const weight=1.2+.6*phase(.72,.77);
    for(const path of $('af-corners').children)path.style.strokeWidth=String(weight);
    const exposure=goal===1&&animation&&playhead>.79&&playhead<.85;
    flash.style.opacity=String(exposure ? .16*Math.sin(Math.PI*(playhead-.79)/.06):0);
    const focused=playhead===1&&goal===1;
    const state=focused?'focused':!animation?'standby':goal===0?'defocusing':playhead<.72?'focusing':playhead<.79?'locked':'shutter';
    root.dataset.state=state;
    root.dataset.progress=String(playhead);
    if(panel.inert===focused)panel.inert=!focused;
    if(trigger.disabled!==(focused||!!animation))trigger.disabled=focused||!!animation;
    text($('camera-state'),({focused:'FOCUSED / 已对焦',standby:'STANDBY / 待机',defocusing:'STANDBY / 待机',focusing:'FOCUSING / 对焦中',locked:'LOCKED / 已锁定',shutter:'CAPTURE / 拍摄'})[state]);
    const message=focused?[innerWidth<=650&&innerHeight<=700?'IN FOCUS':"IN FOCUS. LET'S CONNECT.",'已对焦，期待与你联系。']:!animation||goal===0?['OUT OF FOCUS','尚未对焦']:state==='locked'?['FOCUS LOCKED','焦点已锁定']:state==='shutter'?['CAPTURING...','正在拍摄…']:['FOCUSING...','正在对焦…'];
    if($('focus-en').textContent!==message[0])$('focus-en').textContent=message[0];
    if($('focus-zh').textContent!==message[1])$('focus-zh').textContent=message[1];
    text(control.children[0],focused?'REFOCUS':'CLICK TO FOCUS');
    text(control.children[1],focused?'重新对焦':'点击对焦');
    if(control.disabled!==!!animation)control.disabled=!!animation;
    const label=focused?'重新对焦，恢复尚未对焦状态 / Refocus':'点击对焦 / Click to focus';
    if(control.getAttribute('aria-label')!==label)control.setAttribute('aria-label',label);

  }
  function finish(next) {
    playhead=goal=next; animation=null; frame.removeAttribute('aria-busy');
    render();
    if(next)panel.focus({preventScroll:true});else trigger.focus({preventScroll:true});
  }
  function go(next) {
    cancelAnimationFrame(raf);raf=0;
    feedbackToken++;clearTimeout(feedbackTimer);feedback.replaceChildren();resetCopyLabels();
    const fromBlur=panel.style.filter==='none'?0:parseFloat(panel.style.filter.match(/[\d.]+/)?.[0]||'20');
    goal=next;
    if(reduced.matches){finish(next);return;}
    if(next===playhead){finish(next);return;}
    // Reversal starts from the current blur value; no geometry or content is replaced.
    animation={from:playhead,to:next,fromBlur,start:performance.now(),duration:(next?1800:650)*Math.abs(next-playhead)};
    frame.setAttribute('aria-busy','true');render();if(chapterVisible&&!document.hidden)raf=requestAnimationFrame(tick);
  }
  function tick(now) {
    raf=0;if(!animation||!chapterVisible||document.hidden)return;
    const t=Math.min(1,(now-animation.start)/animation.duration);
    playhead=animation.from+(animation.to-animation.from)*t;
    if(t===1||(animation.to===1&&playhead>=.85))finish(animation.to);else{render();if(chapterVisible&&!document.hidden)raf=requestAnimationFrame(tick);}
  }
  trigger.addEventListener('click',()=>{if(!animation)go(1);});
  control.addEventListener('click',()=>{if(!animation)go(playhead===1?0:1);});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&(playhead||goal)){event.preventDefault();go(0);}});
  reduced.addEventListener('change',()=>{if(reduced.matches&&animation){const end=goal;cancelAnimationFrame(raf);raf=0;finish(end);}});
  function emailValue(value) {
    if(value===null||value===undefined||value==='')return null;
    if(typeof value!=='string'||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()))throw new TypeError('请提供真实有效的邮箱地址');return value.trim();
  }
  function wechatValue(value) {
    if(value===null||value===undefined||value==='')return null;
    if(typeof value!=='string'||value.trim().length>100||/[\r\n]/.test(value))throw new TypeError('请提供真实微信号');return value.trim()||null;
  }
  function assetValue(value) {
    if(value===null||value===undefined||value==='')return null;
    if(typeof value!=='string')throw new TypeError('请提供真实文件地址');
    const url=new URL(value,document.baseURI);
    if(!['https:','http:'].includes(url.protocol)&&!(url.protocol==='file:'&&location.protocol==='file:'))throw new TypeError('文件只支持 HTTP(S) 或本地路径');return url.href;
  }
  function link(element,url,{download=false}={}) {
    if(url){element.href=url;element.removeAttribute('aria-disabled');if(download){element.setAttribute('download',window.PORTFOLIO_RESUME?.downloadName||'高明媛-个人简历.pdf');element.removeAttribute('target');element.removeAttribute('rel');}else{element.target='_blank';element.rel='noopener noreferrer';}}
    else{for(const attr of ['href','target','rel','download'])element.removeAttribute(attr);element.setAttribute('aria-disabled','true');}
  }
  function configure(next={}) {
    const merged={...contact,...next};
    const valid={email:emailValue(merged.email),wechat:wechatValue(merged.wechat),resumeUrl:assetValue(merged.resumeUrl),wechatQrUrl:assetValue(merged.wechatQrUrl)};
    contact=valid;copyEpoch++;feedbackToken++;clearTimeout(feedbackTimer);feedback.replaceChildren();resetCopyLabels();
    $('email-value').textContent=contact.email||'邮箱待接入';$('wechat-value').textContent=contact.wechat||'微信号待接入';$('resume-note').textContent=contact.resumeUrl?'PDF 个人简历':'PDF 简历待接入';
    if($('email').tagName==='BUTTON'){$('email').disabled=!contact.email;}
    else if(contact.email){$('email').href=`mailto:${encodeURIComponent(contact.email)}`;$('email').removeAttribute('aria-disabled');}else{$('email').removeAttribute('href');$('email').setAttribute('aria-disabled','true');}
    if($('wechat-value').tagName==='BUTTON')$('wechat-value').disabled=!contact.wechat;
    $('copy-email').disabled=!contact.email;$('copy-wechat').disabled=!contact.wechat;
    link($('resume-view'),contact.resumeUrl);link($('resume-download'),contact.resumeUrl,{download:true});
    link($('wechat-qr'),contact.wechatQrUrl);$('wechat-qr').hidden=!contact.wechatQrUrl;
  }
  function showFeedback(english,chinese) {
    feedback.replaceChildren();const en=document.createElement('span'),zh=document.createElement('span');en.lang='en';en.textContent=english;zh.textContent=chinese;feedback.append(en,zh);
  }
  function resetCopyLabels(){for(const field of ['email','wechat']){const button=$('copy-'+field);text(button.children[0],'COPY');text(button.children[1],'/ 复制');}}
  async function copyContact(field,event) {
    event?.preventDefault();
    if(!contact[field]||playhead!==1||goal!==1)return;
    const epoch=copyEpoch,ticket=++feedbackToken,value=contact[field];
    clearTimeout(feedbackTimer);feedback.replaceChildren();resetCopyLabels();
    try{
      if(!navigator.clipboard?.writeText)throw new Error('clipboard_unavailable');
      await navigator.clipboard.writeText(value);
      if(epoch===copyEpoch&&ticket===feedbackToken){
        showFeedback(field==='email'?'EMAIL COPIED.':'WECHAT COPIED.','已复制');
        text($('copy-'+field).children[0],'COPIED');text($('copy-'+field).children[1],'已复制');
        feedbackTimer=setTimeout(()=>{if(ticket===feedbackToken){feedback.replaceChildren();resetCopyLabels();}},1800);
      }
    }catch{
      if(epoch===copyEpoch&&ticket===feedbackToken)showFeedback('PLEASE COPY MANUALLY.','未能自动复制，请选中上方信息手动复制。');
    }
  }
  for(const field of ['email','wechat']){
    $('copy-'+field).addEventListener('click',event=>copyContact(field,event));
    const value=$(field==='email'?'email':'wechat-value');
    // Only the integrated chapter uses copy buttons; standalone mail links retain their behavior.
    if(value.tagName==='BUTTON')value.addEventListener('click',event=>copyContact(field,event));
  }
  window.PortfolioContact=Object.freeze({setActive(value){
    value=!!value;if(value===chapterVisible)return;
    if(!value){inactiveAt=performance.now();cancelAnimationFrame(raf);raf=0;}
    else if(animation)animation.start+=performance.now()-inactiveAt;
    chapterVisible=value;if(value&&animation&&!raf)raf=requestAnimationFrame(tick);
  }});
  window.ContactPrototype=Object.freeze({configure});configure(window.CONTACT_CONFIG||{});
  function layout() {
    // Preserve the approved final geometry, including its integer clientWidth rounding.
    const w=frame.clientWidth,h=frame.clientHeight,mobile=innerWidth<=650;
    if(document.documentElement.dataset.chapter==='contact'){
      const landscape=!mobile&&innerHeight<=500;
      Object.assign(panel.style,{left:`${mobile?4:w*.08}px`,top:`${mobile?(innerHeight<=700?54:76):landscape?64:78}px`,width:`${mobile?w-8:w*.84}px`,height:`${Math.max(0,h-(mobile?(innerHeight<=700?108:132):landscape?108:142))}px`});
    }else Object.assign(panel.style,{left:`${mobile?16:w*.08}px`,top:'100px',width:`${mobile?w-32:w*.84}px`,height:`${h-182}px`});
  }
  window.addEventListener('resize',layout);layout();render();
})();
