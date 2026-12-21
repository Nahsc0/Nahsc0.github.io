const cases=[["Restaurant",40,52,0,1,0,1,3,1],["Hotel",10,52,0,0,2,3,5,2],["Local shop",35,52,1,0,0,1,0,0],["School",5,39,0,0,1,2,2,0],["Café",30,52,1,0,0,1,2,0],["Pub",15,52,0,1,0,1,1,3],["Takeaway",20,52,0,1,0,1,2,0],["Office",15,52,1,0,0,1,0,0],["Care home",5,52,0,0,1,2,3,0],["Grocer",5,52,0,1,0,2,3,0],["Community hall",0,52,1,0,0,1,0,1],["Warehouse",0,52,0,0,1,3,0,0],["Event",0,1,0,0,2,2,2,2]];
const rates=[10,21,34,12,11,8],names=['General · 240 L','General · 660 L','General · 1,100 L','Dry recycling · 660 L','Food · 120 L','Glass · 240 L'];
const $=id=>document.getElementById(id), gbp=x=>x.toLocaleString('en-GB',{style:'currency',currency:'GBP'});
cases.forEach(([title],i)=>$('site').add(new Option(title,i)));
function calculate(){
 const fields=[...document.querySelectorAll('#plan input')];
 if(fields.some(x=>!x.value || !x.validity.valid)){$('month').textContent='Check entries';$('amounts').textContent='Use 1–52 weeks, 0–99 whole lifts and £0–999 per bin.';$('period').textContent='';return}
 const weeks=Number($('weeks').value);
 let total=0,n=0;
 names.forEach((_,i)=>{const count=Number($('n'+i).value);n+=count;total+=count*Number($('p'+i).value)});
 $('month').textContent=gbp(total*weeks/12);
 $('period').textContent='Average per calendar month';
 $('amounts').innerHTML=[['Lifts per active week',n],['Average per lift',n?gbp(total/n):'—'],['Per active week',gbp(total)],['Annual total',gbp(total*weeks)]].map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('');
}
function reset(){
 const [title,,weeks,...lifts]=cases[$('site').selectedIndex];$('weeks').value=weeks;$('name').textContent=title+' estimate';
 $('bins').innerHTML=names.map((s,i)=>'<tr><th scope="row">'+s+'</th><td><input aria-label="'+s+' lifts" id="n'+i+'" type="number" min="0" max="99" value="'+lifts[i]+'"></td><td><input aria-label="'+s+' pounds" id="p'+i+'" type="number" min="0" max="999" step="0.01" value="'+rates[i]+'"></td></tr>').join('');calculate()
}
$('site').onchange=reset;$('plan').oninput=calculate;$('reset').onclick=reset;$('print').onclick=()=>window.print();reset();
$('place').onchange=()=>{$('tip').textContent=['A tenement close may serve flats and a café. Agree private storage with the factor, keep exits clear and separate household bins from trade waste.','Ask restaurants about event nights at the Hydro. Arrange extra food capacity in advance and avoid delivery queues on Argyle Street.','Check the Low Emission Zone and loading restrictions before dispatch. Agree a daytime glass collection window with neighbours.','Check access through back lanes before choosing a large bin. Ask cafés on Kilmarnock Road about peak weekend volumes.'][$('place').selectedIndex]};$('place').onchange();
$('search').oninput=()=>{const q=$('search').value.trim().toLowerCase();let any=false;for(const item of $('guide').children){item.hidden=!item.textContent.toLowerCase().includes(q);item.open=!!q&&!item.hidden;any ||= !item.hidden}$('none').hidden=any};
$('tonnes').oninput=()=>{let t=Number($('tonnes').value);$('mass').textContent=t+' t';$('yield').textContent=(t*120).toLocaleString('en-GB')+' m³ of raw gas could deliver '+(490*t).toLocaleString('en-GB')+' kWh of useful heat per month.'};$('tonnes').oninput();
