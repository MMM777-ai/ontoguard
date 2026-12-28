(()=>{
 const mode=document.getElementById('home-pr-variant'),out=document.getElementById('home-pr-detail');
 function render(){
  const same=mode.value==='original';
  out.innerHTML='<dl>'+[['Approved amount','$250,000'],['Proposed amount',same?'$250,000':'$260,000'],['Decision',same?'Authorized':'Refused'],['Observed commits',same?'1':'0'],['TRACE',same?'Emitted':'None']].map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl><p>'+(same?'The payment matched the approved amount.':'The $10,000 increase fell outside the original approval. The payment remained pending.')+'</p>';
 }
 mode.onchange=render;render()
})();
