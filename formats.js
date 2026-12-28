(()=>{
const box=document.querySelector('#formats'),q=box.querySelector('#fmtq'),dir=box.querySelector('#fmtd');
const std=[...document.querySelectorAll('#standards30 details')],heads=[...document.querySelectorAll('#standards30 h4')];
const norm=v=>v.toLowerCase().replace(/[^a-z0-9]/g,'');
function update(){
 let count=0;
 const terms=q.value.trim().split(/\s+/).map(norm);
 for(const group of box.querySelectorAll('.direction')){
  let found=0;
  for(const row of group.querySelectorAll('.fmtrow')){
   let n=0;
   for(const item of row.querySelectorAll('[data-key]')){
    const text=norm([item.textContent,item.dataset.key,item.dataset.alias,row.firstElementChild.textContent].join(' '));
    item.hidden=!!(dir.value&&group.dataset.dir!==dir.value)||!terms.every(t=>text.includes(t));
    if(!item.hidden)n++;
   }
   row.hidden=!n;found+=n;
  }
  group.hidden=!found;count+=found;
 }
 let m=0;
 for(const d of std){
  const text=norm([d.textContent,d.dataset.alias].join(' ')),way=!dir.value||d.dataset.dir==='Both'||d.dataset.dir.toLowerCase()===dir.value.toLowerCase();
  d.hidden=!way||!terms.every(t=>text.includes(t));if(!d.hidden)m++;
 }
 for(const d of std)d.open=!!q.value.trim()&&!d.hidden&&m<4;
 for(const h of heads){let n=h.nextElementSibling,any=false;while(n&&n.tagName==='DETAILS'){any=any||!n.hidden;n=n.nextElementSibling}h.hidden=!any}
 const block=document.getElementById('standards30');if(block)block.hidden=!m;
 box.querySelector('#fmtcount').textContent=count||m?count+' of 83 entries shown'+(m?' · '+m+' related file '+(m===1?'type':'types')+' below':''):'No matching entries. Try a different name or ask us about your file.';
}
q.addEventListener('input',update);dir.addEventListener('change',update);
box.querySelector('#fmtreset').onclick=()=>{q.value='';dir.value='';update();q.focus()};
box.querySelector('.fmtbar').hidden=false;update()
})();
