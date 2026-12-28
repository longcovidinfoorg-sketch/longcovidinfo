(function(){
var defs=window.LCI_DEFS||{},items=[].slice.call(document.querySelectorAll('.item'));
if(!items.length)return;
var byId={};
items.forEach(function(el){
  var h=el.querySelector('h3'),name=h.textContent;byId[el.id]={el:el,name:name};
  var a=document.createElement('a');a.href='#'+el.id;a.textContent=name;h.textContent='';h.appendChild(a);
});
function target(a){var h=a.getAttribute('href')||'';return h.charAt(0)==='#'?byId[h.slice(1)]:null;}
var dlg=document.createElement('dialog');
if(typeof dlg.showModal!=='function'){
  [].forEach.call(document.querySelectorAll('a[href^="#"]'),function(a){if(target(a)){a.href='symptoms.html'+a.getAttribute('href');a.target='_blank';a.rel='noopener';}});
  return;
}
dlg.className='sympop';dlg.setAttribute('aria-labelledby','sympop-title');document.body.appendChild(dlg);
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
function open(it){
  dlg.textContent='';
  var close=el('button','close','Close');close.type='button';close.addEventListener('click',function(){dlg.close();});
  var title=el('h2','',it.name);title.id='sympop-title';
  dlg.appendChild(close);dlg.appendChild(title);
  dlg.appendChild(el('h3','','Definition'));
  dlg.appendChild(el('p','',defs[it.name]||'No definition has been written for this entry yet.'));
  if(defs[it.name])dlg.appendChild(el('p','muted','Plain-language summary written for this site, not quoted from a medical source.'));
  dlg.appendChild(el('p','muted','Body system: '+it.el.getAttribute('data-group')));
  dlg.appendChild(el('h3','','Site sources and research links'));
  [].forEach.call(it.el.children,function(c){
    if(c.tagName==='H3'||c.classList.contains('bsys'))return;
    var k=c.cloneNode(true);if(k.tagName==='DETAILS')k.open=true;dlg.appendChild(k);
  });
  var p=el('p'),s=el('a','','Search PubMed for this symptom and long COVID');
  s.href='https://pubmed.ncbi.nlm.nih.gov/?term='+encodeURIComponent('("long covid" OR "post-acute sequelae") AND '+it.name.replace(/\s*\(.*?\)/g,'').split(' / ')[0]);
  s.target='_blank';s.rel='noopener noreferrer';p.appendChild(s);dlg.appendChild(p);
  if(!dlg.open)dlg.showModal();
  dlg.scrollTop=0;
}
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a');if(!a||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey)return;
  var it=target(a);if(it){e.preventDefault();open(it);}
});
dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});
})();
