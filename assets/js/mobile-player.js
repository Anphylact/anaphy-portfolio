'use strict';
(() => {
  const video=document.getElementById('video'),frame=video?.closest('.video-frame');
  if(!video||!frame)return;
  const mobile=matchMedia('(max-width:650px), (max-width:950px) and (pointer:coarse)');
  const surface=document.createElement('button');surface.type='button';surface.className='mobile-video-surface';surface.hidden=true;
  surface.setAttribute('aria-label','显示播放控件，视频继续播放 / Show controls without pausing');
  const bar=document.createElement('div');bar.className='mobile-video-controls';bar.hidden=true;bar.setAttribute('role','group');bar.setAttribute('aria-label','视频播放控制 / Video controls');
  bar.innerHTML='<button type="button" class="mobile-video-toggle" aria-label="暂停 / Pause">暂停</button><input type="range" min="0" max="1000" step="1" value="0" aria-label="播放进度 / Playback position" disabled><span class="mobile-video-time" aria-live="off">0:00 / 0:00</span><button type="button" class="mobile-video-fullscreen" aria-label="全屏 / Fullscreen">全屏</button>';
  frame.append(surface,bar);
  const toggle=bar.querySelector('button'),seek=bar.querySelector('input'),time=bar.querySelector('span'),full=bar.querySelector('.mobile-video-fullscreen');
  let timer=0,scrubbing=false,scrubRect=null;
  const clock=t=>Number.isFinite(t)?`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`:'0:00';
  function hide(){clearTimeout(timer);bar.hidden=true;}
  function autoHide(){clearTimeout(timer);if(!video.paused&&!scrubbing&&!bar.contains(document.activeElement))timer=setTimeout(hide,2500);}
  function show(){if(!mobile.matches||video.hidden)return;bar.hidden=false;update();autoHide();}
  function update(){
    toggle.textContent=video.paused?'播放':'暂停';toggle.setAttribute('aria-label',video.paused?'播放 / Play':'暂停 / Pause');
    const duration=video.duration;seek.disabled=!Number.isFinite(duration)||duration<=0;
    if(!scrubbing)seek.value=seek.disabled?'0':String(Math.round(video.currentTime/duration*1000));
    time.textContent=`${clock(video.currentTime)} / ${clock(duration)}`;
    seek.setAttribute('aria-valuetext',`${clock(video.currentTime)} / ${clock(duration)}`);
  }
  function reset(){hide();surface.hidden=true;seek.value='0';seek.disabled=true;time.textContent='0:00 / 0:00';scrubbing=false;}
  function prepare(){video.controls=!mobile.matches;surface.hidden=!mobile.matches;hide();}
  surface.addEventListener('click',()=>{if(bar.hidden)show();else hide();});
  toggle.addEventListener('click',()=>{if(video.paused){hide();video.play()?.catch(show);}else video.pause();});
  function scrubAt(event){if(!scrubRect||!Number.isFinite(video.duration)||video.duration<=0)return;const fraction=Math.max(0,Math.min(1,(event.clientX-scrubRect.left)/scrubRect.width));seek.value=String(Math.round(fraction*1000));video.currentTime=fraction*video.duration;time.textContent=`${clock(video.currentTime)} / ${clock(video.duration)}`;}
  seek.addEventListener('pointerdown',event=>{if(seek.disabled)return;event.preventDefault();scrubbing=true;clearTimeout(timer);scrubRect=seek.getBoundingClientRect();seek.setPointerCapture(event.pointerId);seek.focus({preventScroll:true});scrubAt(event);});
  seek.addEventListener('pointermove',event=>{if(scrubbing){event.preventDefault();scrubAt(event);}});
  seek.addEventListener('input',()=>{if(Number.isFinite(video.duration)&&video.duration>0){video.currentTime=Number(seek.value)/1000*video.duration;time.textContent=`${clock(video.currentTime)} / ${clock(video.duration)}`;}});
  const endSeek=()=>{scrubbing=false;update();autoHide();};
  seek.addEventListener('change',endSeek);seek.addEventListener('pointerup',event=>{if(scrubbing)scrubAt(event);endSeek();scrubRect=null;});seek.addEventListener('pointercancel',()=>{endSeek();scrubRect=null;});
  bar.addEventListener('focusin',()=>clearTimeout(timer));bar.addEventListener('focusout',autoHide);
  full.addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.fullscreenEnabled&&frame.requestFullscreen)await frame.requestFullscreen();else if(video.webkitEnterFullscreen)video.webkitEnterFullscreen();}catch{if(video.webkitEnterFullscreen){try{video.webkitEnterFullscreen();}catch{/* Inline playback remains available if the host refuses fullscreen. */}}}});
  video.addEventListener('play',()=>{if(mobile.matches){surface.hidden=false;hide();}update();});
  video.addEventListener('pause',()=>{if(video.hasAttribute('src'))show();update();});
  for(const event of ['timeupdate','loadedmetadata','durationchange','ended'])video.addEventListener(event,update);
  video.addEventListener('ended',show);
  mobile.addEventListener('change',()=>{video.controls=!mobile.matches;surface.hidden=!mobile.matches||video.hidden;if(!mobile.matches)hide();else if(video.paused)show();});
  video.controls=!mobile.matches;
  video.setAttribute('webkit-playsinline','true');video.setAttribute('playsinline','');
  window.MobileProjectPlayer=Object.freeze({prepare,reset,show});
})();
