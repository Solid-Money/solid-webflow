/* Solid site 2026: menu only, for the older pages. */
(function(){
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
})();
