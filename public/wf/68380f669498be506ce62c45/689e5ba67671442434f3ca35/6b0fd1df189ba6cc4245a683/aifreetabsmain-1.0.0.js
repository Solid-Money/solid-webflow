(function(){var A=window.AIFT;if(!A||!A.free)return;var el=A.el,n=0;
function run(p){var rows=p.querySelector('[data-ai="pricing-rows"]'),wrap=p.querySelector(".ai-table-wrap"),foot=p.querySelector(".ai-table-foot");if(!rows||!wrap||!foot||p.querySelector(".ai-ptabs"))return;
var paid=0;rows.querySelectorAll(".ai-group").forEach(function(g){var tr=[].slice.call(g.querySelectorAll(".ai-tr")),k=tr.filter(function(r){return!r.querySelector(".ai-free")});if(!k.length){g.remove();return}tr.forEach(function(r,i){i&&r.querySelector(".ai-free")&&r.remove()});paid+=k.length;var s=g.querySelector(".ai-expand span");s&&(s.textContent=s.textContent.replace(/\d+ models?/,k.length+(k.length>1?" models":" model")))});
var st=el("style");st.textContent=A.css;document.head.append(st);
var pe=[wrap,foot],x=wrap.nextElementSibling;x&&x!==foot&&pe.push(x);
var fp=el("div");fp.style.display="none";
var tb=el("div","ai-ptabs");tb.setAttribute("role","tablist");tb.setAttribute("aria-label","Model type");
var mk=function(l,c,f){var b=el("button","ai-ptab"+(f?" f":""),l);b.type="button";b.setAttribute("role","tab");b.append(el("i",null,String(c)));return b};
var bp=mk("Paid models",paid),bf=mk("Free models","…",1);tb.append(bp,bf);
var show=function(f){bp.setAttribute("aria-selected",String(!f));bf.setAttribute("aria-selected",String(f));pe.forEach(function(e){e.style.display=f?"none":""});fp.style.display=f?"":"none"};
bp.onclick=function(){show(false)};bf.onclick=function(){show(true)};show(false);
wrap.before(tb);foot.after(fp);
A.load(fp,bf,foot)}
function wait(){var p=document.querySelector('[data-ai="page"]');if(p&&p.classList.contains("ai-is-ready"))return run(p);if(++n<100)setTimeout(wait,200)}wait()})();