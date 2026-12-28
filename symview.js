(function(){
var count=document.getElementById('count'),filters=document.querySelector('.filters');
if(!count||!filters)return;
var groups=[].slice.call(document.querySelectorAll('section.group'));
var items=[];
groups.forEach(function(g){[].forEach.call(g.querySelectorAll('.item'),function(el){
  var h=el.querySelector('h3');
  if(!el.id)el.id='s-'+h.textContent.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  var tag=document.createElement('p');tag.className='muted bsys';tag.textContent='Body system: '+el.getAttribute('data-group');
  h.insertAdjacentElement('afterend',tag);
  items.push({el:el,name:h.textContent,home:g});
});});
var sorted=items.slice().sort(function(a,b){return a.name.localeCompare(b.name,'en',{sensitivity:'base'});});
function make(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
var bar=make('div','viewbar');bar.setAttribute('role','group');bar.setAttribute('aria-label','Browse symptoms');
var az=make('button','','Alphabetical'),body=make('button','','By body system');az.type=body.type='button';
bar.appendChild(az);bar.appendChild(body);
var letters=make('nav','letters');letters.setAttribute('aria-label','Jump to letter');
var master=make('details','master');master.open=true;master.appendChild(make('summary','','Master list, A to Z'));
var list=make('ul');master.appendChild(list);
var box=make('div');
filters.parentNode.insertBefore(bar,filters);
count.insertAdjacentElement('afterend',letters);letters.insertAdjacentElement('afterend',master);master.insertAdjacentElement('afterend',box);
var sections={};
sorted.forEach(function(it){
  var L=it.name.charAt(0).toUpperCase();
  if(!sections[L]){var s=make('section','group');s.id='letter-'+L;s.appendChild(make('h2','',L));sections[L]=s;}
  var li=make('li'),a=make('a','',it.name);a.href='#'+it.el.id;li.appendChild(a);list.appendChild(li);it.li=li;
});
var mode;
function refresh(){
  items.forEach(function(it){it.li.hidden=it.el.hidden;});
  letters.textContent='';
  if(mode!=='az')return;
  Object.keys(sections).sort().forEach(function(L){
    var s=sections[L],on=!!s.querySelector('.item:not([hidden])');s.hidden=!on;
    if(on){var a=make('a','',L);a.href='#letter-'+L;letters.appendChild(a);}
  });
}
function show(m){
  mode=m;var isAz=m==='az';
  az.setAttribute('aria-pressed',isAz);body.setAttribute('aria-pressed',!isAz);
  master.hidden=!isAz;
  if(isAz){
    Object.keys(sections).sort().forEach(function(L){box.appendChild(sections[L]);});
    sorted.forEach(function(it){sections[it.name.charAt(0).toUpperCase()].appendChild(it.el);});
    groups.forEach(function(g){g.remove();});
  }else{
    groups.forEach(function(g){box.appendChild(g);});
    items.forEach(function(it){it.home.appendChild(it.el);});
    groups.forEach(function(g){g.hidden=!g.querySelector('.item:not([hidden])');});
    Object.keys(sections).forEach(function(L){sections[L].remove();});
  }
  items.forEach(function(it){it.el.querySelector('.bsys').hidden=!isAz;});
  refresh();
}
az.addEventListener('click',function(){show('az');});
body.addEventListener('click',function(){show('body');});
[].forEach.call(document.querySelectorAll('#q,select[data-filter]'),function(c){c.addEventListener('input',refresh);c.addEventListener('change',refresh);});
show('az');
if(location.hash){var t=document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView();}
})();
