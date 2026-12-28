(()=>{
 const films=[...document.querySelectorAll('.film30')];
 for(const f of films){
  const v=f.querySelector('video'),b=f.querySelector('.play30');
  if(!v)continue;
  if(b){b.hidden=false;b.onclick=()=>{v.focus();v.play().catch(()=>{b.hidden=true})};}
  v.addEventListener('play',()=>{if(b)b.hidden=true;for(const o of document.querySelectorAll('video'))if(o!==v)o.pause();});
  v.addEventListener('ended',()=>{if(b)b.hidden=false;});
 }
})();
