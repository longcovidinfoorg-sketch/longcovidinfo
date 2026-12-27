(function(){
var d=window.LCI_CHANGELOG||{items:[]};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e;}
function day(s){var p=String(s).split('-');return new Date(p[0],p[1]-1,p[2]).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});}
var items=d.items.slice().sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:0;});
[].forEach.call(document.querySelectorAll('[data-changelog]'),function(box){
  box.textContent='';
  items.forEach(function(it){
    var art=el('article','story item'),tags=el('p','tags');
    tags.appendChild(el('span','tag strong',it.area));tags.appendChild(el('span','muted',day(it.date)));tags.appendChild(el('span','tag',it.by));
    art.appendChild(tags);art.appendChild(el('p','',it.change));box.appendChild(art);
  });
});
[].forEach.call(document.querySelectorAll('[data-changelog-note]'),function(e){e.textContent=d.note||'';});
})();
