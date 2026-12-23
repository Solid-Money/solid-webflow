(function(){var n=0;
function fixH(){document.querySelectorAll('.ai-win .ai-field').forEach(function(f){var l=f.querySelector('.ai-field-label');if(l&&l.textContent.trim()==="ANTHROPIC_DEFAULT_HAIKU_MODEL"){var t=f.querySelector('.ai-input-text'),c=f.querySelector('[data-copy]');t&&(t.textContent="claude-haiku-5.5");c&&c.setAttribute("data-copy","claude-haiku-5.5")}})}
function go(){var p=document.querySelector('[data-ai="page"]');if(!(p&&p.classList.contains("ai-is-ready"))){if(++n<100)setTimeout(go,200);return}
var sn=document.querySelector(".ai-stat-num-row .ai-stat-num"),X=sn&&sn.textContent.trim();
if(/^\d+%$/.test(X)){document.querySelectorAll(".ai-acc-num").forEach(function(e){e.textContent=X});window.AIFT&&window.AIFT.or&&(window.AIFT.or=window.AIFT.or.replace(/\d+%/,X));var f=document.querySelector(".ai-table-foot"),o=f&&f.previousElementSibling;o&&o.classList.contains("ai-footnote-left")&&(o.textContent=o.textContent.replace(/\d+%/,X))}
fixH()}
document.addEventListener("click",function(e){e.target.closest&&e.target.closest('[data-ai="tool-tab"]')&&setTimeout(fixH,0)});
go()})();