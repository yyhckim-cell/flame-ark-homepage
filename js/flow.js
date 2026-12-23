/* 그림 위의 절제된 움직임
   1) 첫 화면(병원 연결 그림) : 병원에서 가운데 모델로 가는 느린 점 흐름과 은은한 글로우
   2) 03 핵심기술(입자 흐름 그림) : 같은 크기의 작은 점이 가장자리에서 가운데 모임 지점으로 천천히 모임 */
(function(){
  var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IW=1536,IH=1024;
  function layer(box,cv,cfg){
    var g=cv.getContext('2d'),W=0,H=0,vis=false,raf=0,t0=performance.now();
    function map(x,y){var s=Math.max(W/IW,H/IH),px=(cfg.mobilePx&&W<=900)?cfg.mobilePx:1;return{x:(W-IW*s)*px+x*s,y:(H-IH*s)*.5+y*s,s:s}}
    function size(){var d=Math.min(2,window.devicePixelRatio||1),r=box.getBoundingClientRect();W=r.width;H=r.height;cv.width=Math.round(W*d);cv.height=Math.round(H*d);g.setTransform(d,0,0,d,0,0);cfg.init&&cfg.init(W,H);draw(performance.now())}
    function draw(now){g.clearRect(0,0,W,H);cfg.draw(g,map,now-t0,W,H,reduced)}
    function loop(now){if(!vis){raf=0;return}draw(now);raf=requestAnimationFrame(loop)}
    function go(){if(!reduced&&!raf&&vis&&!window.__freezeHero)raf=requestAnimationFrame(loop)}
    window.addEventListener('resize',size);
    if('IntersectionObserver' in window){new IntersectionObserver(function(en){vis=en[0].isIntersecting;if(vis)go()}).observe(box)}else{vis=true;go()}
    size();
  }

  /* 1) 첫 화면 */
  var hv=document.getElementById('heroFlow'),cfgDots,cfgSphere;
  if(hv){
    var dots=[],FX=1120,FY=470;
    cfgDots={mobilePx:1,
      init:function(W,H){var n=W<=900?20:34;dots=[];for(var i=0;i<n;i++){var s=Math.random(),x,y;
        if(s<.5){x=-20;y=Math.random()*H}else if(s<.75){x=Math.random()*W;y=-20}else{x=Math.random()*W;y=H+20}
        dots.push({x:x,y:y,d:9000+Math.random()*5000,o:Math.random()*14000,c:Math.random()<.25?'#5fd1c4':'#cbef43'})}},
      draw:function(g,map,t,W,H,still){var f=map(FX,FY);
        dots.forEach(function(p){var u=still?(p.o/14000)*.8:((t+p.o)%p.d)/p.d,e=u*u*(3-2*u);
          var x=p.x+(f.x-p.x)*e,y=p.y+(f.y-p.y)*e,a=u<.12?u/.12:(u>.85?(1-u)/.15:1);
          g.globalAlpha=Math.max(0,a)*.85;g.fillStyle=p.c;g.beginPath();g.arc(x,y,2,0,6.2832);g.fill()});
        g.globalAlpha=1}};
  }

  /* 2) 03 핵심기술 배경 */
  var tb=document.getElementById('cloudBox');
  if(tb){
    var tc=document.createElement('canvas');tc.setAttribute('aria-hidden','true');tb.appendChild(tc);
    var C=[1043,500],PATHS=[
      [[1055,292],[1030,360],[1100,395],[1078,452]],
      [[1330,330],[1250,360],[1200,430],[1135,478]],
      [[1330,598],[1250,560],[1200,545],[1135,540]],
      [[1232,808],[1100,740],[1000,650],[1020,592]],
      [[740,690],[800,590],[880,525],[950,520]]],N=6;
    function bez(p,u,m){var a=1-u,x=a*a*a*p[0][0]+3*a*a*u*p[1][0]+3*a*u*u*p[2][0]+u*u*u*p[3][0],y=a*a*a*p[0][1]+3*a*a*u*p[1][1]+3*a*u*u*p[2][1]+u*u*u*p[3][1];return m(x,y)}
    cfgSphere={mobilePx:.68,
      draw:function(g,map,t,W,H,still){var c=map(C[0],C[1]),rad=150*c.s,pulse=still?.5:(.5+.5*Math.sin(t/1900));
        var gr=g.createRadialGradient(c.x,c.y,10*c.s,c.x,c.y,rad);
        gr.addColorStop(0,'rgba(203,239,67,'+(.10+.10*pulse)+')');gr.addColorStop(1,'rgba(203,239,67,0)');
        g.fillStyle=gr;g.beginPath();g.arc(c.x,c.y,rad,0,6.2832);g.fill();
        if(still)return;
        var tt=t*.00009;
        PATHS.forEach(function(p,k){for(var i=0;i<N;i++){var u=(tt+i/N+k*.13)%1,q=bez(p,u,map),a=Math.sin(u*Math.PI)*.75;
          g.fillStyle='rgba(203,239,67,'+a.toFixed(3)+')';g.beginPath();g.arc(q.x,q.y,Math.max(1.4,2.2*c.s),0,6.2832);g.fill()}});}};
    if(typeof cfgDots!=='undefined'&&hv){cfgSphere.mobilePx=1;cfgDots.mobilePx=.68;layer(hv.parentNode,hv,cfgSphere);layer(tb,tc,cfgDots)}
  }
})();

/* 3) 02 쉬운 설명 : 형광 박스 테두리를 따라 도는 작은 구슬, 단계가 바뀌면 다음 박스로 미끄러져 이동 */
(function(){
  var fig=document.querySelector('.easy-fig');if(!fig)return;
  var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var orb=document.createElement('i');orb.className='orb';orb.setAttribute('aria-hidden','true');fig.appendChild(orb);
  var hls=[].slice.call(fig.querySelectorAll('.hl')),cur=null,vis=false,raf=0,ang=0,last=0;
  function rect(h){return{x:h.offsetLeft,y:h.offsetTop,w:h.offsetWidth,h:h.offsetHeight}}
  function active(){for(var i=0;i<hls.length;i++)if(hls[i].classList.contains('on'))return i;return 0}
  var prev=null,from=null,t0=0,idx=-1;
  function onPerim(r,u){var P=2*(r.w+r.h),d=(u%1)*P,x,y;
    if(d<r.w){x=r.x+d;y=r.y}else if(d<r.w+r.h){x=r.x+r.w;y=r.y+d-r.w}else if(d<2*r.w+r.h){x=r.x+r.w-(d-r.w-r.h);y=r.y+r.h}else{x=r.x;y=r.y+r.h-(d-2*r.w-r.h)}
    return{x:x,y:y}}
  function frame(now){
    raf=0;if(!vis)return;
    var i=active(),r=rect(hls[i]);
    if(i!==idx){from=prev;idx=i;t0=now}
    var dt=last?now-last:16;last=now;if(!reduced)ang+=dt/5200;
    var q=onPerim(r,ang),k=Math.min(1,(now-t0)/700);
    if(from&&k<1){var e=k*k*(3-2*k);q={x:from.x+(q.x-from.x)*e,y:from.y+(q.y-from.y)*e}}
    prev=q;
    orb.style.transform='translate('+q.x.toFixed(1)+'px,'+q.y.toFixed(1)+'px)';
    if(!reduced)raf=requestAnimationFrame(frame)
  }
  function go(){if(!raf&&vis)raf=requestAnimationFrame(frame)}
  var wasV=vis;vis=true;frame(performance.now());vis=wasV;
  if('IntersectionObserver' in window){new IntersectionObserver(function(en){vis=en[0].isIntersecting;if(vis){last=0;go()}}).observe(fig)}else{vis=true;go()}
  window.addEventListener('resize',function(){if(reduced){last=0;frame(performance.now())}});
  if(reduced){vis=true;frame(performance.now());hls.forEach(function(h){new MutationObserver(function(){frame(performance.now())}).observe(h,{attributes:true})})}
})();
