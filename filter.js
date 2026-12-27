(function(){
var q=document.getElementById('q');if(!q)return;
var items=[].slice.call(document.querySelectorAll('.item'));
var sels=[].slice.call(document.querySelectorAll('select[data-filter]'));
var count=document.getElementById('count');
function run(){
  var t=q.value.trim().toLowerCase(),n=0;
  items.forEach(function(el){
    var ok=!t||el.textContent.toLowerCase().indexOf(t)>-1;
    sels.forEach(function(s){if(s.value&&el.getAttribute('data-'+s.dataset.filter)!==s.value)ok=false;});
    el.hidden=!ok;if(ok)n++;
  });
  [].forEach.call(document.querySelectorAll('.group'),function(g){g.hidden=!g.querySelector('.item:not([hidden])');});
  count.textContent=n+' of '+items.length+' shown';
}
q.addEventListener('input',run);sels.forEach(function(s){s.addEventListener('change',run);});run();
})();
