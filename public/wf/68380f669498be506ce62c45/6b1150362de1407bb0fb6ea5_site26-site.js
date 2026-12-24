window.SolidInit=function(){
  var d=document, li=d.getElementById('navPersonal');
  if(li){
    var btn=li.querySelector('button'), t;
    function set(o){li.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);}
    btn.addEventListener('click',function(e){e.stopPropagation();set(!li.classList.contains('open'));});
    li.addEventListener('mouseenter',function(){clearTimeout(t);set(true);});
    li.addEventListener('mouseleave',function(){t=setTimeout(function(){set(false);},180);});
    d.addEventListener('click',function(e){if(!li.contains(e.target))set(false);});
    d.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
  }
  var sheet=d.getElementById('sheet'), bg=d.getElementById('burger'), x=d.getElementById('sheetX');
  if(sheet&&bg){
    function tog(o){sheet.classList.toggle('open',o);d.documentElement.style.overflow=o?'hidden':'';}
    bg.onclick=function(){tog(true);}; x.onclick=function(){tog(false);};
    [].forEach.call(sheet.querySelectorAll('a'),function(a){a.addEventListener('click',function(){tog(false);});});
  }
  [].forEach.call(d.querySelectorAll('.qa button'),function(b){b.onclick=function(){var q=b.parentNode,o=!q.classList.contains('open');q.classList.toggle('open',o);b.setAttribute('aria-expanded',o);};});
  var cs=d.querySelector('select[data-countries]');
  if(cs&&cs.options.length<3){
    var codes='AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI KH CM CA CV CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KW KG LA LV LB LS LR LY LI LT LU MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG MK NO OM PK PW PS PA PG PY PE PH PL PT QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA KR SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VE VN YE ZM ZW'.split(' '),dn;
    try{dn=new Intl.DisplayNames(['en'],{type:'region'});}catch(e){}
    codes.map(function(c){return dn?dn.of(c):c;}).sort().forEach(function(n){var o=d.createElement('option');o.textContent=n;cs.appendChild(o);});
  }
  [].forEach.call(d.querySelectorAll('form[data-wait]'),function(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    if(f.getAttribute('data-wait')==='hero'){
      var j=d.getElementById('join'),em=j&&j.querySelector('input[type=email]');
      if(em){em.value=f.querySelector('input').value;j.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(function(){(em.value?j.querySelector('input[name=company]'):em).focus({preventScroll:true});},700);}
    } else f.classList.add('sent');
  });});
  [].forEach.call(d.querySelectorAll('.cmp'),function(c){
    var bs=c.querySelectorAll('.cbg');
    c.addEventListener('mousemove',function(e){var h='';for(var i=0;i<bs.length;i++){var r=bs[i].getBoundingClientRect();if(r.width&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom){h=String(i+1);break;}}if(c.getAttribute('data-h')!==h)c.setAttribute('data-h',h);});
    c.addEventListener('mouseleave',function(){c.setAttribute('data-h','');});
    c.addEventListener('focusin',function(e){var t=e.target.closest('[data-c]');c.setAttribute('data-h',t?t.getAttribute('data-c'):'');});
  });
  var els=[].slice.call(d.querySelectorAll('.rise,.watch'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target);}});},{threshold:.18,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(el){io.observe(el);});
  } else els.forEach(function(el){el.classList.add('on');});
};
if(!window.SolidShell)window.SolidInit();
requestAnimationFrame(function(){requestAnimationFrame(function(){document.body.classList.add('ready');});});
