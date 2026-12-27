(function(){
var list=document.getElementById('artlist');if(!list)return;
var items=[].slice.call(list.querySelectorAll('.item'));
var fs=document.getElementById('f-subj'),fj=document.getElementById('f-jrnl'),fc=document.getElementById('f-ctry'),fd=document.getElementById('f-date'),rs=document.getElementById('f-reset'),count=document.getElementById('count');
var empty=document.createElement('p');empty.className='muted';empty.hidden=true;empty.setAttribute('role','status');
empty.textContent='No articles match this combination of filters. Change a filter or use Reset filters.';
list.parentNode.insertBefore(empty,list);
function cutoff(m){var d=new Date();d.setMonth(d.getMonth()-m);return d.toISOString().slice(0,10);}
function match(el,s,j,c,dv){
  var d=el.getAttribute('data-d'),y=d.slice(0,4),min=dv==='m6'?cutoff(6):dv==='m12'?cutoff(12):'';
  if(s&&el.getAttribute('data-subj').split('|').indexOf(s)<0)return false;
  if(j&&el.getAttribute('data-jrnl')!==j)return false;
  if(c&&el.getAttribute('data-ctry').split('|').indexOf(c)<0)return false;
  if(min&&d<min)return false;
  if(dv.charAt(0)==='y'){var yy=dv.slice(1);if(yy==='2023'?y>'2023':y!==yy)return false;}
  return true;
}
function run(){
  var n=0,s=fs.value,j=fj.value,c=fc.value,dv=fd.value;
  items.forEach(function(el){var ok=match(el,s,j,c,dv);el.hidden=!ok;if(ok)n++;});
  count.textContent=n+' of '+items.length+' articles shown';
  empty.hidden=n>0;
  rs.hidden=!(s||j||c||dv);
  // grey out options that would return nothing with the other filters as set
  [[fs,0],[fj,1],[fc,2],[fd,3]].forEach(function(p){
    var sel=p[0],i=p[1];
    [].forEach.call(sel.options,function(o){
      if(!o.value||o.value===sel.value){o.disabled=false;return;}
      var v=[s,j,c,dv];v[i]=o.value;
      o.disabled=!items.some(function(el){return match(el,v[0],v[1],v[2],v[3]);});
    });
  });
}
[fs,fj,fc,fd].forEach(function(e){e.addEventListener('change',run);});
rs.addEventListener('click',function(){fs.value='';fj.value='';fc.value='';fd.value='';run();});
run();
})();
