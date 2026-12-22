/* 과제 전체 구조 : 화면에 들어오면 위에서 아래로 한 번만 나타남 */
(function(){
  var el=document.getElementById('arch');if(!el)return;
  var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(rm||!('IntersectionObserver' in window))return;
  el.classList.add('js');
  var io=new IntersectionObserver(function(es){
    if(es[0].isIntersecting){el.classList.add('go');io.disconnect()}
  },{threshold:.12});
  io.observe(el);
})();
