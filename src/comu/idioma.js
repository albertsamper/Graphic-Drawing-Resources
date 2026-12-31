(function(){
var ES={{@dict {{app}}/castella.json}};
var L='ca';try{L=localStorage.getItem('gd-lang')||'ca'}catch(e){}
try{var q=new URLSearchParams(location.search).get('lang');if(q==='es'||q==='ca')L=q}catch(e){}
window.GDLANG=L;
var MAP=null,RX=null,C=new Map();
function lc(v){return v.length>1&&v[1]===v[1].toLowerCase()?v[0].toLowerCase()+v.slice(1):v}
function uc(v){return v[0].toUpperCase()+v.slice(1)}
var SUB={'\u2081':'','\u2082':'\u2032','\u2083':'\u2033','\u2084':'\u2034'};function pn(x){return x.replace(/[\u2081-\u2084]/g,function(c){return SUB[c]})}
function build(){MAP=new Map();var k;for(k in ES)MAP.set(k,ES[k]);for(k in ES)if(/[\u2081-\u2084]/.test(k)){var k2=pn(k);if(!MAP.has(k2))MAP.set(k2,pn(ES[k]))}for(k in ES){var a=k[0].toLowerCase()+k.slice(1),b=uc(k);if(!MAP.has(a))MAP.set(a,lc(ES[k]));if(!MAP.has(b))MAP.set(b,uc(ES[k]))}
 var ks=Array.from(MAP.keys()).filter(function(x){return x.length>=3}).sort(function(x,y){return y.length-x.length}).map(function(x){return x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')});
 RX=new RegExp('(?<![\\p{L}\\p{N}])(?:'+ks.join('|')+')(?![\\p{L}])','gu')}
function T(s){if(L!=='es'||s==null)return s;s=String(s);if(s.length<2||!/[a-zà-ÿ]/i.test(s))return s;var r=C.get(s);if(r!==undefined)return r;
 if(MAP===null)build();var m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s),core=m[2],t=MAP.get(core);
 if(t===undefined){t=core.replace(RX,function(x){return MAP.get(x)});if(window.__GDM)window.__GDM.set(core,t)}
 r=m[1]+t+m[3];if(C.size<30000)C.set(s,r);return r}
window.GDT=T;
if(L!=='es')return;
document.documentElement.lang='es';
var P=CanvasRenderingContext2D.prototype;['fillText','strokeText'].forEach(function(f){var o=P[f];P[f]=function(t){var a=Array.prototype.slice.call(arguments);a[0]=T(t);return o.apply(this,a)}});
var mt=P.measureText;P.measureText=function(t){return mt.call(this,T(t))};
var TX=new WeakMap(),AT=new WeakMap(),ATS=['title','aria-label','placeholder','alt','content'];
function skip(el){return !el||el.nodeName==='SCRIPT'||el.nodeName==='STYLE'||(el.closest&&el.closest('[data-nt]'))}
function trN(n){var d=n.data,rec=TX.get(n);if(rec===d)return;var e=T(d);TX.set(n,e);if(e!==d)n.data=e}
function trA(el,a){var v=el.getAttribute(a);if(!v)return;var m=AT.get(el)||{};if(m[a]===v)return;if(a==='content'&&el.nodeName!=='META')return;var e=T(v);m[a]=e;AT.set(el,m);if(e!==v)el.setAttribute(a,e)}
function walk(root){if(root.nodeType===3){if(!skip(root.parentNode))trN(root);return}if(root.nodeType!==1)return;if(skip(root))return;ATS.forEach(function(a){trA(root,a)});
 var w=document.createTreeWalker(root,5),n;while((n=w.nextNode())){if(n.nodeType===3){if(!skip(n.parentNode))trN(n)}else if(!skip(n))ATS.forEach(function(a){trA(n,a)})}}
new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData'){if(!skip(m.target.parentNode))trN(m.target)}else if(m.type==='childList'){m.addedNodes.forEach(walk)}else if(m.type==='attributes'&&ATS.indexOf(m.attributeName)>=0&&!skip(m.target))trA(m.target,m.attributeName)})}).observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATS});
walk(document.documentElement);
document.addEventListener('DOMContentLoaded',function(){walk(document.documentElement)});
})();
document.addEventListener('DOMContentLoaded',function(){
 var bx=document.querySelector('.brand .bx')||document.querySelector('header');if(!bx||document.getElementById('lang'))return;
 var b=document.createElement('button');b.className='btn ib';b.id='lang';b.type='button';b.setAttribute('data-nt','');
 var es=window.GDLANG==='es';b.title=es?'Cambiar idioma: català':'Canvia la llengua: castellano';
 b.innerHTML=es?'<span style="opacity:.55">CA</span> · <b>ES</b>':'<b>CA</b> · <span style="opacity:.55">ES</span>';
 b.addEventListener('click',function(){try{localStorage.setItem('gd-lang',es?'ca':'es')}catch(e){}var u=new URL(location.href);u.searchParams.set('lang',es?'ca':'es');location.replace(u.toString())});
 bx.insertBefore(b,bx.firstChild);
});
