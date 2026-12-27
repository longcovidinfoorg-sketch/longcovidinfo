(function(){
var d=window.LCI_RESEARCH||{items:[]};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e;}
function day(s){var p=String(s).split('-');if(p.length<3)return new Date(p[0],p[1]-1,1).toLocaleDateString('en-US',{month:'short',year:'numeric'});return new Date(p[0],p[1]-1,p[2]).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});}
var items=d.items.slice().sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:0;});
[].forEach.call(document.querySelectorAll('[data-research]'),function(box){
  var g=box.getAttribute('data-research');box.textContent='';
  items.filter(function(i){return i.group===g;}).forEach(function(it){
    var art=el('article','story item'),tags=el('p','tags'),h=el('h3'),a=el('a','',it.title);
    tags.appendChild(el('span','tag strong',it.journal));tags.appendChild(el('span','muted',day(it.date)));
    if(it.type)tags.appendChild(el('span','tag',it.type));
    if(/^https:/.test(it.url)){a.href=it.url;a.rel='noopener';}
    h.appendChild(a);art.appendChild(tags);art.appendChild(h);art.appendChild(el('p','',it.summary));
    if(it.pmid)art.appendChild(el('p','muted','PubMed ID '+it.pmid));
    box.appendChild(art);
  });
});
if(d.updated)[].forEach.call(document.querySelectorAll('[data-research-date]'),function(e){e.textContent=day(d.updated);});
})();
