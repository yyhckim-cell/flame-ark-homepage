/* 참여기관 소개 패널 (native dialog) */
(function(){
  var dlg=document.getElementById('orgDlg'),dbody=document.getElementById('orgDlgBody'),lastBtn=null;
  if(!dlg)return;
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function openOrg(name){
    var d=(window.ORGS||{})[name];if(!d)return;
    if(name==='하해호'&&window.HAHEHO_HTML){dbody.innerHTML=window.HAHEHO_HTML;dlg.classList.add('wide');
      var tb=dbody.querySelectorAll('.hp-tabs button'),pn=dbody.querySelectorAll('.hp-panel');
      Array.prototype.forEach.call(tb,function(b){b.addEventListener('click',function(){Array.prototype.forEach.call(tb,function(x,i){var on=x===b;x.setAttribute('aria-selected',on);pn[i].hidden=!on});dlg.scrollTop=0})});
      if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');document.body.style.overflow='hidden';return}
    dlg.classList.remove('wide');
    var h='<header class="od-h"><h3 id="orgDlgT">'+esc(d.title)+'</h3>'+(d.subtitle?'<p class="od-sub">'+esc(d.subtitle)+'</p>':'')+'</header>';
    if(d.keywords.length)h+='<ul class="od-kw" aria-label="키워드">'+d.keywords.map(function(k){return '<li>'+esc(k)+'</li>'}).join('')+'</ul>';
    h+='<section class="od-s"><h4>기관 소개</h4>';
    if(d.intro)h+='<p>'+esc(d.intro)+'</p>';
    if(d.caps.length)h+='<dl class="od-caps">'+d.caps.map(function(c){return '<div><dt>'+esc(c.label)+'</dt><dd>'+esc(c.desc)+'</dd></div>'}).join('')+'</dl>';
    h+='</section>';
    if(d.devs.length){
      h+='<section class="od-s"><h4>주요 연구 및 개발 내용</h4><ol class="od-dev">'+d.devs.map(function(x){
        return '<li><h5>'+esc(x.title)+'</h5><p>'+esc(x.desc)+'</p>'+(x.stages.length?'<ul class="od-st" aria-label="주요 단계">'+x.stages.map(function(s){return '<li>'+esc(s)+'</li>'}).join('')+'</ul>':'')+'</li>';
      }).join('')+'</ol></section>';
    }
    dbody.innerHTML=h;
    if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');
    document.body.style.overflow='hidden';
  }
  function closeOrg(){
    if(dlg.close)dlg.close();else dlg.removeAttribute('open');
    document.body.style.overflow='';
    if(lastBtn)lastBtn.focus();
  }
  Array.prototype.forEach.call(document.querySelectorAll('#orgGrid .org.has'),function(b){
    b.addEventListener('click',function(){lastBtn=b;openOrg(b.getAttribute('data-org'))});
  });
  document.getElementById('orgDlgX').addEventListener('click',closeOrg);
  dlg.addEventListener('click',function(e){if(e.target===dlg)closeOrg()});
  dlg.addEventListener('close',function(){document.body.style.overflow=''});
})();
