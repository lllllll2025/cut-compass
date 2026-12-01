const dims = ['Timeline control','Audio finishing','Automatic cuts','Stream-copy trimming','Scripting'];
const tasks = {
  vlog:['Vlog',[5,4,1,0,0]],talk:['Talking head',[2,3,5,0,1]],
  shorts:['Long to shorts',[2,1,5,0,1]],trim:['Lossless trim',[1,0,0,5,0]],
  batch:['Batch render',[0,2,1,0,5]],exchange:['Timeline exchange',[0,0,0,0,5]],
  all:['Directory',[1,1,1,1,1]]
};
const el=id=>document.getElementById(id);
let catalog=[], job='vlog', weights=[];
function change(key){
  job=key; weights=[...tasks[key][1]];
  for(const b of el('jobs').children)b.setAttribute('aria-pressed',String(b.value===job));
  el('weights').replaceChildren();
  dims.forEach((name,i)=>{
    const label=document.createElement('label'), input=document.createElement('input'), value=document.createElement('output');
    input.type='range'; input.min=0; input.max=5; input.value=weights[i]; value.value=weights[i];
    input.oninput=()=>{weights[i]=Number(input.value);value.value=input.value;render()};
    label.append(name+' ',input,' ',value);el('weights').append(label);
  });render();
}
function render(){
  const list=el('tools');list.replaceChildren();
  const total=weights.reduce((a,b)=>a+b,0), query=el('query').value.trim().toLowerCase();
  const rows=catalog.filter(d=>(job==='all'||d.uses.includes(job))&&(d.name+' '+d.note).toLowerCase().includes(query))
    .map(d=>({d,score:total?Math.round(50*d.s.reduce((n,v,i)=>n+v*weights[i],0)/total):null}))
    .sort((a,b)=>(job==='all'?0:b.score-a.score)||a.d.name.localeCompare(b.d.name));
  if(!rows.length)list.textContent='No matches for this task and search.';
  for(const {d,score} of rows){
    const item=document.createElement('article');
    item.innerHTML='<div><h3><a></a></h3><p></p><small></small><details><summary>Rating breakdown</summary><ul></ul></details></div><aside></aside>';
    const a=item.querySelector('a');a.href='https://github.com/'+d.repo;a.textContent=d.name;
    item.querySelector('p').textContent=d.note;
    item.querySelector('small').textContent=d.stars.toLocaleString('en')+' stars · License: '+(d.license==='NOASSERTION'?'see repository terms':d.license);
    item.querySelector('aside').textContent=job==='all'||score===null?'—':score+'/100';
    dims.forEach((name,i)=>{const li=document.createElement('li');li.textContent=name+' · '+d.s[i]+'/2';item.querySelector('ul').append(li)});
    list.append(item);
  }
}
for(const [key,[name]] of Object.entries(tasks)){
  const b=document.createElement('button');b.textContent=name;b.value=key;b.onclick=()=>change(key);el('jobs').append(b);
}
el('query').oninput=render;
try{const res=await fetch('./projects.json');if(!res.ok)throw Error();catalog=await res.json();change(job)}
catch{el('tools').textContent='Could not load the catalog. Reload the page or run a local HTTP server.'}
