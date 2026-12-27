(function(){
var d=document.getElementById('leave');if(!d||!d.showModal)return;
var go=document.getElementById('leavego'),to=document.getElementById('leaveto');
document.addEventListener('click',function(e){
  var l=e.target.closest&&e.target.closest('a.ext');if(!l)return;
  e.preventDefault();go.href=l.href;to.textContent=l.hostname.replace(/^www[.]/,'');d.showModal();
});
go.addEventListener('click',function(){setTimeout(function(){d.close();},0);});
document.getElementById('leaveno').addEventListener('click',function(){d.close();});
})();
