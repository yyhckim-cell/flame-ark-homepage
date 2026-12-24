/* 참여기관 소개 패널 (native dialog) */
(function(){
  var dlg=document.getElementById('orgDlg'),dbody=document.getElementById('orgDlgBody'),lastBtn=null;
  if(!dlg)return;
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function bandify(){
    var h=dbody.querySelector('.od-h'),kw=dbody.querySelector('.od-kw,.hp-chips');if(!h)return;
    var im=lastBtn&&lastBtn.querySelector('.lg img');
    var band=document.createElement('div');band.className='pp-head';
    var hl=document.createElement('div');hl.className='pp-hl';
    var ey=document.createElement('p');ey.className='pp-eyebrow';ey.textContent='PARTNER PROFILE';
    hl.appendChild(ey);hl.appendChild(h);if(kw){kw.classList.add('pp-chips');hl.appendChild(kw)}
    band.appendChild(hl);
    if(im){var lg=document.createElement('div');lg.className='pp-logo';var i2=document.createElement('img');i2.src=im.getAttribute('src');i2.alt='';lg.appendChild(i2);band.appendChild(lg)}
    var body=document.createElement('div');body.className='pp-body';
    while(dbody.firstChild)body.appendChild(dbody.firstChild);
    dbody.appendChild(band);dbody.appendChild(body);dbody.scrollTop=0;
  }
  function openOrg(name){
    var d=(window.ORGS||{})[name];if(!d)return;
    if(name==='하해호'&&window.HAHEHO_HTML){dbody.innerHTML=window.HAHEHO_HTML;dlg.classList.add('wide');bandify();
      var tb=dbody.querySelectorAll('.hp-tabs button'),pn=dbody.querySelectorAll('.hp-panel');
      Array.prototype.forEach.call(tb,function(b){b.addEventListener('click',function(){Array.prototype.forEach.call(tb,function(x,i){var on=x===b;x.setAttribute('aria-selected',on);pn[i].hidden=!on});dbody.scrollTop=0})});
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
    bandify();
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
