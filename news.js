(function(){
var d=window.LCI_NEWS||{items:[]};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e;}
function day(s){var p=String(s).split('-');return new Date(p[0],p[1]-1,p[2]).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});}
var items=d.items.slice().sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:0;});
[].forEach.call(document.querySelectorAll('[data-news]'),function(box){
  var n=box.getAttribute('data-news'),h=box.getAttribute('data-h')||'h2';
  box.textContent='';
  (n==='all'?items:items.slice(0,+n)).forEach(function(it){
    var art=el('article','story item'),tags=el('p','tags');
    tags.appendChild(el('span','tag strong',it.source));tags.appendChild(el('span','muted',day(it.date)));
    if(it.note)tags.appendChild(el('span','tag warn',it.note));
    var head=el(h),link=el('a','',it.headline);
    if(/^https:/.test(it.url)){link.href=it.url;link.rel='noopener';}
    head.appendChild(link);art.appendChild(tags);art.appendChild(head);art.appendChild(el('p','',it.summary));box.appendChild(art);
  });
});
if(d.updated)[].forEach.call(document.querySelectorAll('[data-news-date]'),function(e){e.textContent=day(d.updated);});
var p=window.LCI_PODCASTS;if(!p||!p.items||!p.items.length)return;
var eps=p.items.slice().sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:0;});
function link(t,u,c){var a=el('a',c||'',t);if(/^https:/.test(u)){a.href=u;a.rel='noopener';}return a;}
[].forEach.call(document.querySelectorAll('[data-pods]'),function(box){
  box.textContent='';
  eps.forEach(function(it){
    var art=el('article','story item'),tags=el('p','tags'),h=el('h3');
    tags.appendChild(el('span','tag strong',it.show));tags.appendChild(el('span','muted',day(it.date)));
    if(it.note)tags.appendChild(el('span','tag',it.note));
    h.appendChild(link(it.title,it.url));art.appendChild(tags);art.appendChild(h);art.appendChild(el('p','',it.summary));box.appendChild(art);
  });
});
[].forEach.call(document.querySelectorAll('[data-pod-feature]'),function(box){
  var it=eps[0],btn=el('p');box.textContent='';
  box.appendChild(el('p','muted',it.show+' · '+day(it.date)+(it.note?' · '+it.note:'')));
  box.appendChild(el('h3','',it.title));box.appendChild(el('p','',it.summary));
  btn.appendChild(link('Listen to this episode',it.url,'btn'));box.appendChild(btn);
});
[].forEach.call(document.querySelectorAll('[data-pod-date]'),function(e){e.textContent=day(p.updated);});
})();
