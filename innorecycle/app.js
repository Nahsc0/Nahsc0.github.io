const el = id => document.getElementById(id);
const menu = el('toggle'), nav = el('links'), narrow = matchMedia('(max-width:800px)');
function showMenu(open) {
  menu.hidden = !narrow.matches;
  menu.setAttribute('aria-expanded', String(open));
  nav.hidden = narrow.matches && !open;
}
showMenu(false);
narrow.addEventListener('change',()=>showMenu(false));
menu.onclick = ()=>showMenu(nav.hidden);
nav.onclick = ()=>showMenu(false);
document.addEventListener('keydown',e=>{
  if (e.key==='Escape' && narrow.matches && !nav.hidden) {showMenu(false); menu.focus();}
});
el('find').hidden=false;
const cards = [...el('items').children];
el('find').oninput = e=>{
  const query=e.target.value.trim().toLowerCase();
  for (const card of cards) {
    const keywords=(card.dataset.tags+' '+card.querySelector('summary').textContent).toLowerCase();
    card.hidden=!query.split(/\s+/).every(word=>keywords.includes(word.replace(/s$/,'')));
    card.open=!!query && !card.hidden;
  }
  el('none').hidden=cards.some(c=>!c.hidden);
};
const tabs=document.querySelector('.tabs'), guides=document.querySelectorAll('article');
tabs.hidden=false;
[...tabs.children].forEach((button,index)=>{
  button.onclick=()=>guides.forEach((guide,i)=>{
    guide.hidden=i!==index;
    tabs.children[i].setAttribute('aria-pressed',String(i===index));
  });
});
tabs.firstElementChild.click();
el('print').hidden=false;
el('print').onclick=()=>window.print();
const slider=el('mass');
slider.disabled=false;
slider.oninput=()=>{
  const gas=Number(slider.value)*120;
  el('tons').value=slider.value;
  el('gas').textContent=gas.toLocaleString('en-NG')+' m³';
  el('heat').textContent=Math.round(gas*21/3.6*.7).toLocaleString('en-NG')+' kWh';
};
slider.oninput();
