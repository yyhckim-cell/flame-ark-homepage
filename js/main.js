(function(){
  var qs=new URLSearchParams(location.search);
  var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var freeze=qs.has('freeze')?parseFloat(qs.get('freeze')):null; // 캡처 검증용
  function $(s,r){return (r||document).querySelector(s)}
  function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}

  /* GNB */
  var burger=$('#burger'),nav=$('#gnbnav');
  burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
  $$('#gnbnav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false')})});
  var secs=$$('main section[id]');
  function spy(){
    var y=window.scrollY+120,cur=null;
    secs.forEach(function(s){if(s.offsetTop<=y)cur=s.id});
    if(cur==='roadmap')cur='solutions';
    $$('#gnbnav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur)});
  }
  window.addEventListener('scroll',spy,{passive:true});spy();
  /* 맨 위로 버튼 */
  var tt=$('#toTop');
  if(tt){
    var ttShow=function(){var on=window.scrollY>400;if(on===!tt.hidden)return;tt.hidden=!on};
    window.addEventListener('scroll',ttShow,{passive:true});ttShow();
    tt.addEventListener('click',function(e){e.preventDefault();window.scrollTo({top:0,behavior:reduced?'auto':'smooth'})});
  }

  /* 등장 효과 */
  var rv=$$('.reveal');
  if(reduced||!('IntersectionObserver' in window)||freeze!=null){rv.forEach(function(e){e.classList.add('in')})}
  else{
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    rv.forEach(function(e){io.observe(e)});
  }
  var road=$('#road');
  if(road&&(reduced||freeze!=null))road.classList.add('in');

  /* 쉬운 설명 : 단계마다 3.4초씩 자동 재생, 진행바, 번호로 이동, 마우스를 올리면 일시정지 */
  var secEasy=$('#easy'),stepLis=$$('#steps li'),hls=$$('.easy-fig .hl'),segs=$$('#easySeg li'),bars=$$('#easySeg .bar');
  var STEP=3400,cur=0,elapsed=0,hover=false,manualPause=false,inView=false,last=performance.now();
  var pp=$('#easyPP'),liveT=$('#easyLiveT'),cnt=$('#easyCnt'),ctl=$('#easyCtl');
  var forced=qs.has('easy')?parseFloat(qs.get('easy')):null;
  function show(i){
    cur=i;elapsed=0;
    [stepLis,hls,segs].forEach(function(list){list.forEach(function(e,k){e.classList.toggle('on',k===i)})});
    bars.forEach(function(b,k){b.style.transform='scaleX('+(k<i?1:0)+')'});
    cnt.textContent=(i+1)+' / 4';
  }
  function state(){
    var auto=!reduced&&!manualPause&&forced==null;
    ctl.classList.toggle('paused',!(auto&&!hover));
    pp.setAttribute('aria-pressed',manualPause);pp.textContent=manualPause?'재생':'일시정지';
    liveT.textContent=reduced?'단계 번호를 눌러 이동':(manualPause?'일시정지됨':(hover?'일시정지됨 (마우스를 올리는 동안)':'자동 재생 중'));
  }
  function tick(now){
    var dt=now-last;last=now;
    var auto=!reduced&&!manualPause&&!hover&&inView&&forced==null&&!document.hidden;
    if(auto){elapsed+=dt;if(elapsed>=STEP){show((cur+1)%4);}}
    if(bars[cur])bars[cur].style.transform='scaleX('+Math.min(1,elapsed/STEP)+')';
    requestAnimationFrame(tick);
  }
  if(secEasy){
    $$('#steps .n,#easySeg button').forEach(function(b){b.addEventListener('click',function(){show(parseInt(b.getAttribute('data-i'),10));state()})});
    $$('#steps li').forEach(function(li,i){li.addEventListener('click',function(e){if(e.target.tagName!=='BUTTON'){show(i)}})});
    pp.addEventListener('click',function(){manualPause=!manualPause;state()});
    var stick=$('#easy .explain-stick');
    stick.addEventListener('mouseenter',function(){hover=true;state()});stick.addEventListener('mouseleave',function(){hover=false;state()});
    stick.addEventListener('focusin',function(){hover=true;state()});stick.addEventListener('focusout',function(){hover=false;state()});
    if('IntersectionObserver' in window){new IntersectionObserver(function(en){inView=en[0].isIntersecting}).observe(secEasy)}else{inView=true}
    show(forced!=null?Math.min(3,Math.floor(forced*.999*4)):0);state();requestAnimationFrame(tick);
  }

  window.__ready=true;
})();
