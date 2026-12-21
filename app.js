/* HFARAA — logique de l’appli. Voir README.md et CLAUDE.md. */
(() => {
// Secours pour les vieux navigateurs sans <dialog> (iOS < 15.4)
if(!window.HTMLDialogElement||!HTMLDialogElement.prototype.showModal){document.documentElement.classList.add('nodlg');document.querySelectorAll('dialog').forEach(d=>{d.showModal=function(){this.setAttribute('open','')};d.close=function(){if(!this.hasAttribute('open'))return;this.removeAttribute('open');this.dispatchEvent(new Event('close'))};try{Object.defineProperty(d,'open',{get(){return this.hasAttribute('open')},configurable:true})}catch(e){}})}
const CATS=[
  {id:'burger',n:'Burger',c:'#d62828'},
  {id:'pizza',n:'Pizza',c:'#e76f51'},
  {id:'kapsalon',n:'Kapsalon',c:'#b5651d'},
  {id:'tacos',n:'Tacos',c:'#2a9d8f'},
  {id:'hotdog',n:'Hot-dog',c:'#c2410c'},
  {id:'sandwich',n:'Sandwich',c:'#a16207'},
  {id:'snack',n:'Snack / pita',c:'#6a4c93'},
  {id:'grill',n:'Grillades',c:'#7f1d1d'},
  {id:'poulet',n:'Poulet',c:'#d97706'},
  {id:'pates',n:'Pâtes',c:'#c99700'},
  {id:'dessert',n:'Dessert',c:'#db2777'},
  {id:'autre',n:'Autre',c:'#57534e'}
];
const LIV=[{id:'ubereats',n:'Uber Eats',c:'#06c167',t:'#000'},{id:'deliveroo',n:'Deliveroo',c:'#00ccbc',t:'#fff'},{id:'takeaway',n:'Takeaway',c:'#ff8000',t:'#fff'}];
const livOf=r=>{const o=r&&r.liv&&typeof r.liv==='object'?r.liv:{};return LIV.filter(p=>o[p.id])};
const livUrl=(r,p)=>{const v=r.liv&&r.liv[p.id];if(typeof v==='string'&&v.startsWith('https://'))return v;const q=encodeURIComponent(r.nom);return p.id==='ubereats'?'https://www.ubereats.com/be/search?q='+q:'https://www.google.com/search?q='+q+'+'+encodeURIComponent(p.n+' Bruxelles')};
let fliv=new Set(),lfs='',pay='';
function drawLivf(){$('livf').innerHTML='<span>Livraison :</span>'+[['oui','Oui'],['non','Non']].map(([k,n])=>`<button type="button" data-lf="${k}" aria-pressed="${lfs===k}">${n}</button>`).join('')}
const CM={};let custom=[],ALL=[];
// Types ajoutés par la bande (collection « cats »), affichés avant « Autre »
const PAL=['#0f766e','#7c3aed','#be185d','#1d4ed8','#b45309','#15803d','#9f1239','#4338ca','#0e7490','#a21caf'];
function rebuild(){ALL=[...CATS.filter(c=>c.id!=='autre'),...custom,CATS.find(c=>c.id==='autre')];Object.keys(CM).forEach(k=>delete CM[k]);ALL.forEach(c=>CM[c.id]=c)}
rebuild();
const COMMUNES={'1000':'Bruxelles-Ville','1020':'Laeken','1030':'Schaerbeek','1040':'Etterbeek','1050':'Ixelles','1060':'Saint-Gilles','1070':'Anderlecht','1080':'Molenbeek','1081':'Koekelberg','1082':'Berchem-Ste-Agathe','1083':'Ganshoren','1090':'Jette','1120':'Neder-Over-Heembeek','1130':'Haren','1140':'Evere','1150':'Woluwe-St-Pierre','1160':'Auderghem','1170':'Watermael-Boitsfort','1180':'Uccle','1190':'Forest','1200':'Woluwe-St-Lambert','1210':'Saint-Josse','1800':'Vilvorde'};
const $=i=>document.getElementById(i);
function isNight(){const m=document.documentElement.dataset.mode;if(m)return m==='dark';const t=document.documentElement.dataset.theme;if(t)return t==='dark';return matchMedia('(prefers-color-scheme: dark)').matches}
const THEMES=[['light','Jour','linear-gradient(135deg,#f4f4f2 50%,#06c167 50%)'],['dark','Nuit','linear-gradient(135deg,#06c167,#00b3a4)'],['bleu','Nuit bleue','linear-gradient(135deg,#4c8dff,#22d3ee)'],['cyber','Cyberpunk','linear-gradient(135deg,#fcee0a,#00f0ff)'],['miami','Miami (GTA 6)','linear-gradient(135deg,#ff8a3d,#ff2e88)']];
function setMode(m){const r=document.documentElement;if(m==='violet')m='cyber';if(m==='bleu'||m==='cyber'||m==='miami'){r.dataset.tint=m;m='dark'}else delete r.dataset.tint;if(m)r.dataset.mode=m;const tc=document.querySelector('meta[name=theme-color]');if(tc)tc.content=r.dataset.tint==='bleu'?'#4c8dff':r.dataset.tint==='cyber'?'#fcee0a':r.dataset.tint==='miami'?'#ff2e88':'#06c167';document.querySelectorAll('#thm button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===curTheme()));r.classList.toggle('night',isNight());$('modet').textContent='Thème';favTheme();appIcon()}
try{setMode(localStorage.getItem('hfaraa-mode')||'')}catch(e){setMode('')}
function appIcon(){const t=document.documentElement.dataset.tint,s=t==='bleu'||t==='cyber'||t==='miami'?t:'vert',mf=document.getElementById('manif'),ai=document.getElementById('appleicon');if(mf){const u=s==='vert'?'manifest.webmanifest':'manifest-'+s+'.webmanifest';if(!mf.href.endsWith(u))mf.href=u}if(ai)ai.href='assets/icons/'+s+'-180.png?v=3'}
function favTheme(){try{const lg=document.querySelector('.logo svg.lg'),f=document.getElementById('favsvg');if(!lg||!f)return;const cs=getComputedStyle(document.documentElement),v=k=>cs.getPropertyValue(k).trim();let x=lg.outerHTML.replace(/var\(--g1\)/g,v('--g1')).replace(/var\(--g2\)/g,v('--g2')).replace(/var\(--on\)/g,v('--on')).replace(/class="lg"[^>]*?aria-hidden="true"/,'xmlns="http://www.w3.org/2000/svg"');f.href='data:image/svg+xml,'+encodeURIComponent(x)}catch(e){}}
function curTheme(){const r=document.documentElement;return r.dataset.tint||(isNight()?'dark':'light')}
function pickTheme(m){setMode(m);try{localStorage.setItem('hfaraa-mode',m)}catch(e){}}
$('mode').addEventListener('click',()=>{const i=THEMES.findIndex(t=>t[0]===curTheme()),n=THEMES[(i+1)%THEMES.length];pickTheme(n[0]);toast('Thème : '+n[1])});
$('thm').innerHTML=THEMES.map(([k,n,c])=>`<button type="button" data-t="${k}" aria-pressed="false"><i style="background:${c}"></i>${n}</button>`).join('');
$('thm').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b)pickTheme(b.dataset.t)});document.querySelectorAll('#thm button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===curTheme()));
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>setMode(''));
new MutationObserver(()=>setMode('')).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let rows=[],users=[],cat='',mine=false,disc=false,db=null,editing=null,fsel=new Set(),fmain='';

function toast(t){const e=$('toast');e.textContent=t;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',2600)}
const priceNum=p=>{const m=String(p||'').match(/\d+([.,]\d+)?/);return m?parseFloat(m[0].replace(',','.')):999};
const noteNum=n=>{const v=parseFloat(String(n??'').replace(',','.'));return isNaN(v)?null:Math.min(10,Math.max(0,v))};
const comName=cp=>COMMUNES[cp]||(cp?cp:'');

const JOURS=['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'];
const hm=s=>{const m=/^(\d{1,2})[:h](\d{2})$/.exec(s.trim());return m&&+m[1]<=24&&+m[2]<60?+m[1]*60+ +m[2]:null};
const slots=s=>String(s||'').split(',').map(x=>x.trim()).filter(Boolean).map(x=>x.split('-').map(hm)).filter(x=>x.length===2&&x[0]!=null&&x[1]!=null);
const hOf=r=>Array.isArray(r.horaires)&&r.horaires.length===7&&r.horaires.some(Boolean)?r.horaires:null;
function openNow(r,d){const h=hOf(r);if(!h)return null;d=d||new Date();const t=(d.getDay()+6)%7,y=(t+6)%7,m=d.getHours()*60+d.getMinutes();
  if(slots(h[t]).some(([o,c])=>c>o?m>=o&&m<c:m>=o))return true;return slots(h[y]).some(([o,c])=>c<=o&&m<c)}
const hTxt=s=>slots(s).map(([o,c])=>[o,c].map(v=>String(Math.floor(v/60)%24).padStart(2,'0')+':'+String(v%60).padStart(2,'0')).join(' – ')).join(', ')||'Fermé';
let here=null,openf=false,shown=[];
const geoOf=x=>x&&x.geo&&isFinite(x.geo.lat)&&isFinite(x.geo.lng)?x.geo:null;
const km=(a,b)=>{const R=6371,t=Math.PI/180,dl=(b.lat-a.lat)*t,dg=(b.lng-a.lng)*t,s=Math.sin(dl/2)**2+Math.cos(a.lat*t)*Math.cos(b.lat*t)*Math.sin(dg/2)**2;return 2*R*Math.asin(Math.sqrt(s))};
const distOf=r=>{if(!here)return null;const ds=[geoOf(r),...(Array.isArray(r.autres)?r.autres.map(geoOf):[])].filter(Boolean).map(g=>km(here,g));return ds.length?Math.min(...ds):null};
const kmTxt=d=>d<1?Math.round(d*1000/50)*50+' m':(d<10?d.toFixed(1).replace('.',','):Math.round(d))+' km';
async function geocode(a,cp){try{const c=new AbortController(),t=setTimeout(()=>c.abort(),5000);const j=await (await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=be&q='+encodeURIComponent(a+(cp&&!a.includes(cp)?', '+cp:'')),{signal:c.signal})).json();clearTimeout(t);return j[0]?{lat:+(+j[0].lat).toFixed(6),lng:+(+j[0].lon).toFixed(6)}:null}catch(e){return null}}
const allAdr=r=>[{adresse:r.adresse,cp:r.cp},...(Array.isArray(r.autres)?r.autres:[])].filter(x=>x&&(x.adresse||x.cp));
const cpOf=t=>{const m=String(t||'').match(/\b([1-9]\d{3})\b/);return m?m[1]:''};
function xrow(v,c){const d=document.createElement('div');d.className='xr';d.innerHTML='<input class="xa" maxlength="120" placeholder="Autre adresse : rue, numéro" aria-label="Autre adresse"><input class="xc" inputmode="numeric" maxlength="4" placeholder="CP *" aria-label="Code postal de cette adresse"><button type="button" aria-label="Retirer cette adresse">×</button>';const a=d.querySelector('.xa'),k=d.querySelector('.xc');a.value=v||'';k.value=c||cpOf(v);a.oninput=()=>{const m=cpOf(a.value);if(m&&!k.dataset.t)k.value=m};k.oninput=()=>{k.dataset.t=k.value?'1':''};if(c)k.dataset.t='1';d.querySelector('button').onclick=()=>d.remove();$('extra').append(d);return d}
const avisOf=r=>Array.isArray(r.avis)?r.avis.filter(a=>a&&(a.nom||a.note!=null)):((r.par||noteNum(r.note)!=null)?[{nom:r.par||'',note:noteNum(r.note)}]:[]);
const MIN_NOTES=3;
const telClean=s=>{let t=String(s||'').replace(/[^\d+]/g,'');if(t.startsWith('0032'))t='0'+t.slice(4);else if(t.startsWith('+32'))t='0'+t.slice(3);return /^0\d{8,9}$/.test(t)?t:''};
const telFmt=t=>t.length===10?t.replace(/(\d{4})(\d{2})(\d{2})(\d{2})/,'$1 $2 $3 $4'):t.replace(/(\d{2,3})(\d{2})(\d{2})(\d{2})$/,'$1 $2 $3 $4');
const telHref=t=>'tel:+32'+t.slice(1);
const avgOf=r=>{const n=avisOf(r).map(a=>noteNum(a.note)).filter(v=>v!=null);return n.length>=MIN_NOTES?Math.round(n.reduce((x,y)=>x+y,0)/n.length*10)/10:null};
const nCount=r=>avisOf(r).filter(a=>noteNum(a.note)!=null).length;
const myName=()=>{try{return localStorage.getItem('hfaraa-nom')||''}catch(e){return ''}};
const setMyName=n=>{try{if(n)localStorage.setItem('hfaraa-nom',n)}catch(e){}};
const same=(a,b)=>String(a||'').trim().toLowerCase()===String(b||'').trim().toLowerCase();
const canon=n=>{n=String(n||'').trim().replace(/\s+/g,' ').slice(0,30);if(!n)return '';const u=users.find(x=>same(x.nom,n));if(u)return String(u.nom).trim();const k=(typeof knownNames==='function'?knownNames():[]).find(x=>same(x,n));return k||n};
const slug=n=>String(n).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'x';
const userAnon=n=>users.some(u=>same(u.nom,n)&&u.anon===true);
const isAnon=a=>!!a&&(a.anon===true||userAnon(a.nom));
const dispName=a=>{const me=myName();if(isAnon(a)){if(typeof isAdmin==='function'&&isAdmin()&&!same(a.nom,me))return 'Anonyme ('+(a.nom||'?')+')';return same(a.nom,me)?'Toi (anonyme)':'Anonyme'}return same(a&&a.nom,me)?'Toi':((a&&a.nom)||'?')};
const phOf=a=>Array.isArray(a&&a.ph)?a.ph.filter(x=>/^p[a-z0-9]{6,30}$/.test(x)).slice(0,3):[];
const keepAv=a=>({nom:a.nom,note:noteNum(a.note),...(a.txt?{txt:String(a.txt)}:{}),...(a.anon?{anon:true}:{}),...(phOf(a).length?{ph:phOf(a)}:{})});
const isMine=r=>{const me=myName();return !!me&&avisOf(r).some(a=>same(a.nom,me))};
function trow(nm,nt,lock){const d=document.createElement('div');d.className='tr';d.innerHTML='<input class="tn" maxlength="30" placeholder="Prénom" aria-label="Prénom"><input class="tv" inputmode="decimal" maxlength="4" placeholder="Note /10" aria-label="Note sur 10"><button type="button" aria-label="Retirer">×</button>';d.querySelector('.tn').value=nm||'';d.querySelector('.tv').value=nt!=null&&nt!==''?String(nt).replace('.',','):'';d.querySelector('button').onclick=()=>{d.remove();$('addtr').hidden=false};if(lock){d.classList.add('lock');d.querySelectorAll('input').forEach(x=>{x.readOnly=true;x.tabIndex=-1});d.querySelector('button').hidden=true}$('trs').append(d);return d}

/* ===== Mode Monde : collection monde/<id> = {nom, adresse, ville, pays (code ISO), cats, main, prix, cash, place, menu, tel, horaires, geo, par, ts} — sans notes ni avis ===== */
let world=false,bxRows=[],wRows=[];
const W_CODES=['BE','FR','NL','DE','LU','GB','IE','ES','PT','IT','CH','AT','GR','TR','MA','DZ','TN','EG','SN','CI','CM','AE','SA','QA','KW','OM','JO','LB','US','CA','MX','BR','AR','JP','KR','CN','TH','ID','MY','SG','IN','PL','CZ','HU','HR','BA','AL','XK','RS','MK','RO','BG','UA','SE','NO','DK','FI','IS','AU','NZ','ZA'];
const cName=c=>{try{return new Intl.DisplayNames(['fr'],{type:'region'}).of(String(c||'').toUpperCase())||c}catch(e){return c||''}};
const wPlace=r=>[r.ville,r.pays?cName(r.pays):''].filter(Boolean).join(', ');
const wTel=v=>{const t=String(v||'').replace(/[^\d+]/g,'');return /^\+?\d{6,16}$/.test(t)?t:''};
function setWorld(on,silent){world=!!on;try{localStorage.setItem('hfaraa-zone',world?'monde':'bx')}catch(e){}
  document.body.classList.toggle('world',world);rows=world?wRows:bxRows;cat='';mine=false;disc=false;$('com').value='';$('wcity').value='';
  const so=$('sort');so.querySelector('[value=note]').hidden=world;if(world&&so.value==='note')so.value='new';if(!world&&so.value==='new'&&!silent)so.value='note';
  $('world').setAttribute('aria-pressed',world);$('worldt').textContent=world?'Bruxelles':'Monde';$('world').setAttribute('aria-label',world?'Revenir à Bruxelles':'Mode monde : adresses hors Bruxelles');
  document.querySelector('.logo span').textContent=world?'Graille le monde':'Graille Bruxelles';$('wbanner').hidden=!world;
  drawCats();draw();if($('mapdlg').open){lfit=true;gfit=true;drawMap()}if(!silent)window.scrollTo({top:0,behavior:'smooth'})}
async function geocodeW(a,ville,pays){try{const c=new AbortController(),t=setTimeout(()=>c.abort(),6000);const q=[a,ville&&!a.toLowerCase().includes(ville.toLowerCase())?ville:''].filter(Boolean).join(', ');const j=await (await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1'+(pays?'&countrycodes='+pays.toLowerCase():'')+'&q='+encodeURIComponent(q),{signal:c.signal})).json();clearTimeout(t);return j[0]?{lat:+(+j[0].lat).toFixed(6),lng:+(+j[0].lon).toFixed(6)}:null}catch(e){return null}}

const vKey=v=>String(v||'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function citiesOf(pays){const m=new Map();wRows.filter(r=>(!pays||r.pays===pays)&&r.ville&&String(r.ville).trim()).forEach(r=>{const k=vKey(r.ville);const o=m.get(k)||{n:String(r.ville).trim(),c:0};o.c++;m.set(k,o)});return [...m.entries()].sort((x,y)=>x[1].n.localeCompare(y[1].n,'fr'))}
function drawCities(){const s=$('wcity'),p=$('com').value,cur=s.value;if(!p){s.innerHTML='<option value="">Choisis d’abord un pays</option>';s.disabled=true;return}
  const cs=citiesOf(p);s.disabled=!cs.length;s.innerHTML='<option value="">'+(cs.length?'Toutes les villes':'Aucune ville renseignée')+'</option>'+cs.map(([k,o])=>`<option value="${esc(k)}">${esc(o.n)} (${o.c})</option>`).join('');s.value=cs.some(([k])=>k===cur)?cur:''}
function fillVilles(){const p=$('f_pays').value;$('f_villes').innerHTML=citiesOf(p).map(([k,o])=>`<option value="${esc(o.n)}"></option>`).join('')}
function drawCats(){queueMicrotask(()=>{if(world)drawCities()});
  const cnt={};rows.forEach(r=>(r.cats||[]).forEach(c=>cnt[c]=(cnt[c]||0)+1));
  const mineN=rows.filter(isMine).length;$('minebtn').hidden=!myName();$('minen').textContent=mineN;$('minebtn').setAttribute('aria-pressed',mine);$('discbtn').hidden=!myName();$('discn').textContent=rows.length-mineN;$('discbtn').setAttribute('aria-pressed',disc);const srt=ALL.filter(c=>cnt[c.id]).map((c,i)=>[c,i]).sort((x,y)=>cnt[y[0].id]-cnt[x[0].id]||x[1]-y[1]).map(x=>x[0]);
  const top=srt.filter(c=>cnt[c.id]>=2).slice(0,7);if(cat&&!top.some(c=>c.id===cat)&&CM[cat])top.push(CM[cat]);const rest=srt.filter(c=>!top.includes(c));
  $('cats').innerHTML=[{id:'',n:'Tout'}].concat(top).map(c=>`<button class="cat" type="button" data-c="${c.id}" aria-pressed="${cat===c.id}">${esc(c.n)}</button>`).join('')+(rest.length?`<button class="cat more" type="button" id="catmore">+ Plus</button>`:'');
  $('mlist').innerHTML=srt.map(c=>`<button type="button" data-c="${c.id}" aria-pressed="${cat===c.id}"><span class="dot" style="background:${c.c}"></span>${esc(c.n)}<b>${cnt[c.id]}</b></button>`).join('');
  const sel=$('com'),cur=sel.value;let cps;
  if(world){cps=[...new Set(rows.map(r=>r.pays).filter(Boolean))].sort((x,y)=>cName(x).localeCompare(cName(y),'fr'));sel.setAttribute('aria-label','Pays');$('comlbl').textContent='Pays';sel.innerHTML='<option value="">Tous les pays</option>'+cps.map(c=>`<option value="${esc(c)}">${esc(cName(c))} (${rows.filter(r=>r.pays===c).length})</option>`).join('')}
  else{cps=[...new Set(rows.flatMap(r=>allAdr(r).map(x=>x.cp)).filter(Boolean))].sort();sel.setAttribute('aria-label','Commune');$('comlbl').textContent='Commune';sel.innerHTML='<option value="">Toutes les communes</option>'+cps.map(cp=>`<option value="${esc(cp)}">${esc(comName(cp))} (${esc(cp)})</option>`).join('')}
  if(cps.includes(cur))sel.value=cur;
}

function draw(){
  const q=$('q').value.trim().toLowerCase(),am=$('amb').value,cp=$('com').value,s=$('sort').value,wc=world&&cp?$('wcity').value:'';
  let l=rows.filter(r=>(!cat||(r.cats||[]).includes(cat))&&(!mine||isMine(r))&&(!disc||!isMine(r))&&(!cp||(world?r.pays===cp:allAdr(r).some(x=>x.cp===cp)))&&(!world||!wc||vKey(r.ville)===wc)&&(world||!am||r.amb===am||r.amb==='deux')&&(!pay||(pay==='carte'?r.cash==='non':r.cash==='oui'))&&(!lfs||(lfs==='oui')===(livOf(r).length>0))&&(!openf||openNow(r)===true)&&(!q||[r.nom,r.menu,r.commentaire,...avisOf(r).map(a=>(isAnon(a)&&!isAdmin()?'':a.nom)+' '+(a.txt||'')),...allAdr(r).map(x=>x.adresse+' '+comName(x.cp)),world?wPlace(r):''].join(' ').toLowerCase().includes(q)));
  shown=l;if((lmap||gmap)&&$('mapdlg').open)drawMap();
  l.sort((a,b)=>(s==='near'?(distOf(a)??1e9)-(distOf(b)??1e9):s==='prix'?priceNum(a.prix)-priceNum(b.prix):s==='nom'?String(a.nom).localeCompare(b.nom,'fr'):s==='new'?(b.ts||0)-(a.ts||0):(avgOf(b)??-1)-(avgOf(a)??-1))||(cat?(b.main===cat)-(a.main===cat):0));
  $('fcount').textContent=([cp,am,pay].filter(Boolean).length+(lfs?1:0)+(openf?1:0))||'';$('info').textContent=rows.length?`${l.length} adresse${l.length>1?'s':''}${cat?' · '+CM[cat].n:''}${cp?' · '+(world?cName(cp):comName(cp)):''}`:'';
  $('fapply').textContent=l.length?'Voir '+(l.length>1?'les '+l.length+' adresses':'l’adresse'):'Aucune adresse';
  if(!l.length){$('list').innerHTML=`<div class="empty">${rows.length?'Rien pour ce filtre.':world?'Aucune adresse hors Bruxelles pour l’instant.':'Aucune adresse pour l’instant.'}<br><button type="button" id="${rows.length?'reset':'add2'}">${rows.length?'Tout afficher':'Ajouter la première'}</button></div>`;return}
  if(world){$('list').innerHTML=l.map(r=>`<article class="r wr" data-det="${esc(r.id)}"><div class="top"><div><h2>${esc(r.nom)}</h2><div class="where">${esc([wPlace(r),r.prix?r.prix+' €':''].filter(Boolean).join(' · ')||'Adresse à compléter')}${distOf(r)!=null?' · <b class="dist">'+kmTxt(distOf(r))+'</b>':''}</div></div></div>
      <div class="tags">${[...(r.cats||[])].filter(c=>CM[c]).sort((a,b)=>(b===r.main)-(a===r.main)).map(c=>`<span class="tag${c===r.main?' main':''}" style="background:${CM[c].c}">${c===r.main?'★ ':''}${esc(CM[c].n)}</span>`).join('')}${r.cash==='oui'?'<span class="flag">Cash only</span>':''}${r.place==='non'?'<span class="flag">Pas sur place</span>':''}${openNow(r)===true?'<span class="topen">Ouvert</span>':openNow(r)===false?'<span class="tclosed">Fermé</span>':''}</div>
      ${r.menu?`<div class="one"><span class="avt">À prendre : ${esc(r.menu)}</span></div>`:''}
      <div class="act"><button type="button" class="go" data-go="${esc(r.id)}">Y aller</button><button type="button" data-det="${esc(r.id)}">Voir la fiche</button></div></article>`).join('');return}
  $('list').innerHTML=l.map(r=>{
    const n=avgOf(r),av=avisOf(r),nc=nCount(r),mc=r.main&&CM[r.main]?r.main:(r.cats||[]).find(c=>CM[c]),rest=(r.cats||[]).filter(c=>CM[c]&&c!==mc).length;
    const myA=av.find(a=>same(a.nom,myName())),myN=myA?noteNum(myA.note):null;const tx=av.filter(a=>a.txt),one=tx.find(a=>same(a.nom,myName()))||tx[tx.length-1];
    return `<article class="r${myA?' mine':''}" data-det="${esc(r.id)}">${myA?'<span class="done"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>Déjà noté</span>':''}
      <div class="top"><div><h2>${esc(r.nom)}</h2><div class="where">${esc([comName(r.cp)||'',r.prix?r.prix+' €':''].filter(Boolean).join(' · ')||'Adresse à compléter')}${allAdr(r).length>1?' · '+allAdr(r).length+' adresses':''}${distOf(r)!=null?' · <b class="dist">'+kmTxt(distOf(r))+'</b>':''}</div></div>
      ${n!=null?`<div class="note">${esc(String(n).replace('.',','))}<small>/10 · ${nc} avis</small></div>`:nc?`<div class="note none few" title="La note générale arrive à ${MIN_NOTES} avis">${nc}/${MIN_NOTES}<small>avis</small></div>`:'<div class="note none">pas<br>noté</div>'}</div>
      <div class="tags">${[...(r.cats||[])].filter(c=>CM[c]).sort((a,b)=>(b===r.main)-(a===r.main)).map(c=>`<span class="tag${c===r.main?' main':''}" style="background:${CM[c].c}">${c===r.main?'★ ':''}${esc(CM[c].n)}</span>`).join('')||'<span class="tag" style="background:#999">À classer</span>'}${r.cash==='oui'?'<span class="flag">Cash only</span>':''}${r.place==='non'?'<span class="flag">Pas sur place</span>':''}${livOf(r).length?'<span class="tliv">Livraison</span>':''}${openNow(r)===true?'<span class="topen">Ouvert</span>':openNow(r)===false?'<span class="tclosed">Fermé</span>':''}</div>
      ${one?`<div class="one"><span class="avt">${esc(one.txt)}</span><cite>— ${esc(dispName(one))}${phOf(one).length?` · <button type="button" class="phmini" data-ph="${esc(r.id)}" data-pn="${esc(one.nom)}">photo</button>`:''}${noteNum(one.note)!=null?' · '+esc(String(noteNum(one.note)).replace('.',','))+'/10':''}${thread(r.id,one.nom).length?' · '+thread(r.id,one.nom).length+' réponse'+(thread(r.id,one.nom).length>1?'s':''):''}</cite></div>`:''}
      <button type="button" class="seeall" data-det="${esc(r.id)}">${av.length>1?'Voir les '+av.length+' avis et notes':av.length?'Voir l’avis et la fiche':'Voir la fiche'}<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <div class="act"><button type="button" class="go" data-go="${esc(r.id)}">Y aller</button><button type="button" data-rate="${esc(r.id)}"${myA?' class="rated"':''}>${myA?'<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg> Ta note '+(myN!=null?esc(String(myN).replace('.',',')):'?'):'Noter'}</button></div>
    </article>`}).join('');
}

function drawFcats(){$('fcats').innerHTML=ALL.map(c=>`<button type="button" data-fc="${c.id}" aria-pressed="${fsel.has(c.id)}" style="${fsel.has(c.id)?'background:'+c.c:''}">${esc(c.n)}</button>`).join('');if(!fsel.has(fmain))fmain='';const sel=ALL.filter(c=>fsel.has(c.id)&&c.id!=='autre');$('newcat').hidden=!fsel.has('autre');$('mainw').hidden=sel.length<1;$('fmain').innerHTML=sel.map(c=>`<button type="button" data-fm="${c.id}" aria-pressed="${fmain===c.id}">${fmain===c.id?'★ ':''}${esc(c.n)}</button>`).join('')}

let afterLogin=null;
function needAccount(why,then){if(myName())return false;afterLogin=then||null;$('h_why').textContent=why;$('h_why').hidden=false;$('h_err').textContent='';['det','rate','dlg','acct'].forEach(i=>{if($(i).open)$(i).close()});$('hello').showModal();setTimeout(()=>$('h_nom').focus(),50);return true}
let picked=null,acSeq=0,acItems=[];
const OSM_D=['Mo','Tu','We','Th','Fr','Sa','Su'];
function osmHours(s){s=String(s||'').trim();if(!s)return null;if(s==='24/7')return Array(7).fill('00:00-23:59');const out=Array(7).fill(null);
  for(const part of s.split(';').map(x=>x.trim()).filter(Boolean)){const m=/^((?:Mo|Tu|We|Th|Fr|Sa|Su|PH)(?:\s*[-,]\s*(?:Mo|Tu|We|Th|Fr|Sa|Su|PH))*)?\s*(.*)$/.exec(part);if(!m)return null;
    let days=[];if(m[1]){for(const g of m[1].split(',').map(x=>x.trim())){if(g==='PH')continue;const r=g.split('-').map(x=>OSM_D.indexOf(x.trim()));if(r.some(x=>x<0))return null;if(r.length===1)days.push(r[0]);else for(let i=r[0];;i=(i+1)%7){days.push(i);if(i===r[1])break}}if(!days.length)continue}else days=[0,1,2,3,4,5,6];
    const t=m[2].trim();let v;if(/^(off|closed)$/i.test(t))v='';else{const sl=t.split(',').map(x=>x.trim());if(!sl.every(x=>/^\d{1,2}:\d{2}-\d{1,2}:\d{2}\+?$/.test(x)))return null;v=sl.map(x=>x.replace('+','').replace(/^(\d):/,'0$1:').replace(/-(\d):/,'-0$1:').replace('24:00','00:00')).join(',')}
    days.forEach(i=>out[i]=v)}
  return out.some(x=>x)?out.map(x=>x||''):null}
function acClose(){$('acl').hidden=true;$('f_nom').setAttribute('aria-expanded','false')}
const GKEY=((window.HFARAA_CONFIG||{}).googleKey||'').trim(),GMAX=25,FBU=((window.HFARAA_CONFIG||{}).firebaseUrl||'').replace(/\/$/,'');
// Compteur partagé : quota/<AAAA-MM-JJ> dans Firebase ; les règles n'acceptent que +1 et jamais plus de 25
async function gTicket(){if(!GKEY||!FBU)return false;try{const d=new Date().toISOString().slice(0,10),u=FBU+'/quota/'+d+'.json';
  for(let k=0;k<2;k++){const n=(await (await fetch(u)).json())||0;if(n>=GMAX)return false;const p=await fetch(u,{method:'PUT',body:String(n+1)});if(p.ok)return true}return false}catch(e){return false}}
function gHours(oh){const P=oh&&Array.isArray(oh.periods)?oh.periods:null;if(!P||!P.length)return null;if(P.length===1&&P[0].open&&!P[0].close)return Array(7).fill('00:00-23:59');
  const out=Array(7).fill(null).map(()=>[]),f=(h,m)=>String(h||0).padStart(2,'0')+':'+String(m||0).padStart(2,'0');
  for(const p of P){if(!p.open||!p.close)continue;const i=(p.open.day+6)%7;out[i].push(f(p.open.hour,p.open.minute)+'-'+f(p.close.hour,p.close.minute))}
  return out.map(x=>x.join(','))}
async function gSearch(q){const c=new AbortController(),tm=setTimeout(()=>c.abort(),10000);
  const r=await fetch('https://places.googleapis.com/v1/places:searchText',{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json','X-Goog-Api-Key':GKEY,'X-Goog-FieldMask':'places.displayName,places.addressComponents,places.location,places.nationalPhoneNumber,places.regularOpeningHours'},
    body:JSON.stringify(world?{textQuery:q,languageCode:'fr',pageSize:5}:{textQuery:q,languageCode:'fr',regionCode:'BE',pageSize:5,locationBias:{circle:{center:{latitude:50.8466,longitude:4.3517},radius:20000}}})});clearTimeout(tm);
  if(!r.ok)throw new Error('google '+r.status);const j=await r.json();
  return (j.places||[]).map(p=>{const ac=t=>((p.addressComponents||[]).find(x=>(x.types||[]).includes(t))||{}).longText||'';const street=[ac('route'),ac('street_number')].filter(Boolean).join(' ');
    const ph=String(p.nationalPhoneNumber||'');const sh=t=>((p.addressComponents||[]).find(x=>(x.types||[]).includes(t))||{}).shortText||'';return{name:(p.displayName||{}).text||q,street,pays:sh('country'),town:ac('locality')||ac('postal_town')||ac('administrative_area_level_2'),cp:ac('postal_code'),city:ac('sublocality')||ac('locality'),lat:p.location?p.location.latitude:NaN,lng:p.location?p.location.longitude:NaN,hrs:gHours(p.regularOpeningHours),tags:{phone:ph},src:'Google'}}).filter(x=>x.street||x.cp)}
async function acSearch(){const q=$('f_nom').value.trim();if(q.length<3){$('acmsg').textContent='Tape au moins 3 lettres du nom.';$('acmsg').hidden=false;return}
  const my=++acSeq,btn=$('acgo');btn.disabled=true;btn.textContent='…';$('acmsg').hidden=true;
  try{if(GKEY&&await gTicket()){try{const g=await gSearch(q);if(my!==acSeq)return;if(g.length){acItems=g;$('acl').innerHTML=acItems.map((x,i)=>`<button type="button" role="option" data-ac="${i}"><b>${esc(x.name)}</b><span>${esc([x.street,[x.cp,x.city].filter(Boolean).join(' ')].filter(Boolean).join(', ')||'Adresse inconnue')}</span></button>`).join('')+'<div class="acsrc">Résultats Google</div>';$('acl').hidden=false;$('f_nom').setAttribute('aria-expanded','true');return}}catch(e){}}
  const OK=/^(amenity:(fast_food|restaurant|cafe|food_court|ice_cream|bar|pub)|shop:(bakery|pastry|deli|butcher|convenience))$/;
  const nq=async(t,bx)=>{const c=new AbortController(),tm=setTimeout(()=>c.abort(),10000);const u='https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&extratags=1&limit=8'+(world?'':'&countrycodes=be')+(bx&&!world?'&viewbox=4.24,50.92,4.49,50.76&bounded=1':'')+'&accept-language=fr&q='+encodeURIComponent(t);
    const j=await (await fetch(u,{signal:c.signal})).json();clearTimeout(tm);return (Array.isArray(j)?j:[]).filter(x=>x.name&&OK.test(x.category+':'+x.type))};
  const wait=()=>new Promise(r=>setTimeout(r,1100));
  // 1) Bruxelles, nom tel quel ; 2) sans « snack/chez/le… » devant ; 3) toute la Belgique (max 1 requête par seconde)
  const q2=q.replace(/^(snack|resto|restaurant|friterie|chez|le|la|les|l['’])\s*/i,'').trim();
  let j=await nq(q,world?0:1);if(my!==acSeq)return;
  if(!j.length&&q2.length>=3&&q2.toLowerCase()!==q.toLowerCase()){await wait();if(my!==acSeq)return;j=await nq(q2,1)}
  if(!j.length){await wait();if(my!==acSeq)return;j=await nq(q2.length>=3?q2:q,0)}
  if(my!==acSeq)return;
  acItems=j.map(x=>{const a=x.address||{},street=[a.road||a.pedestrian||a.square,a.house_number].filter(Boolean).join(' ');return{name:x.name,street,pays:String(a.country_code||'').toUpperCase(),town:a.city||a.town||a.village||a.municipality||'',cp:a.postcode||'',city:a.city_district||a.municipality||a.town||a.city||a.village||a.suburb||'',lat:+x.lat,lng:+x.lon,tags:x.extratags||{}}});
  if(!acItems.length){$('acl').innerHTML='<div class="acnone">Pas encore sur OpenStreetMap : remplis à la main (essaie aussi le nom complet).</div>';$('acl').hidden=false;return}
  $('acl').innerHTML=acItems.map((x,i)=>`<button type="button" role="option" data-ac="${i}"><b>${esc(x.name)}</b><span>${esc([x.street,[x.cp,x.city].filter(Boolean).join(' ')].filter(Boolean).join(', ')||'Adresse inconnue')}</span></button>`).join('')+'<div class="acsrc">Données © OpenStreetMap</div>';$('acl').hidden=false;$('f_nom').setAttribute('aria-expanded','true')}
  catch(e){if(my===acSeq){acClose();$('acmsg').textContent='La recherche ne répond pas : remplis à la main.';$('acmsg').hidden=false}}
  finally{btn.disabled=false;btn.textContent='Chercher'}}
function acPick(x){acClose();if(world){if(x.pays&&!$('f_pays').value&&[...$('f_pays').options].some(o=>o.value===x.pays))$('f_pays').value=x.pays;if(x.town&&!$('f_ville').value.trim())$('f_ville').value=x.town;fillVilles()}$('f_nom').value=x.name.slice(0,60);
  const adr=[x.street,[x.cp,x.city].filter(Boolean).join(' ')].filter(Boolean).join(', ');if(x.street&&!$('f_adr').value.trim())$('f_adr').value=adr.slice(0,120);if(/^\d{4}$/.test(x.cp)&&!$('f_cp').value.trim())$('f_cp').value=x.cp;
  picked={adr:$('f_adr').value.trim(),geo:isFinite(x.lat)&&isFinite(x.lng)?{lat:+x.lat.toFixed(6),lng:+x.lng.toFixed(6)}:null};
  const got=[x.street?'adresse':null],t=x.tags;
  const h=x.hrs||osmHours(t.opening_hours);if(h){let n=0;document.querySelectorAll('#fh input').forEach((el,i)=>{if(!el.value.trim()){el.value=h[i]||'fermé';n++}});if(n)got.push('horaires')}
  const tel=telClean(t.phone||t['contact:phone']||'');if(tel&&!$('f_tel').value.trim()){$('f_tel').value=telFmt(tel);got.push('numéro')}
  const g=got.filter(Boolean);$('acmsg').textContent=g.length?'Rempli tout seul : '+g.join(', ')+'. Vérifie et complète le reste.':'Trouvé, mais sans détails : complète à la main.';$('acmsg').hidden=false;
  if(g.includes('horaires')||g.includes('numéro'))$('opt').open=true}
function openForm(r){
  if(needAccount('Crée ton compte pour ajouter ou modifier une adresse : c’est juste ton blaze, sans mot de passe.',()=>openForm(r)))return;
  editing=r?r.id:null;$('extra').innerHTML='';(Array.isArray(r?.autres)?r.autres:[]).forEach(x=>xrow(x.adresse,x.cp));$('f_cp').dataset.touched=r?.cp?'1':'';fsel=new Set(r?.cats||[]);fmain=r?.main||'';
  $('ftitle').textContent=r?'Modifier '+r.nom:'Nouvelle adresse';
  $('f_nom').value=r?.nom||'';$('f_adr').value=r?.adresse||'';$('f_cp').value=r?.cp||'';$('f_prix').value=r?.prix||'';$('f_tel').value=r?.tel?telFmt(r.tel):'';$('acl').hidden=true;$('acmsg').hidden=true;$('acgo').hidden=true;picked=null;
  $('trs').innerHTML='';const av0=r?avisOf(r):[];const lk=a=>!!r&&!isAdmin()&&!same(a.nom,myName());if(av0.length)av0.forEach(a=>{const t=trow(lk(a)&&isAnon(a)?'Anonyme':a.nom,a.note,lk(a));if(isAnon(a)&&!lk(a))t.title='Note anonyme'});else trow(myName(),'');$('addtr').hidden=!!r&&!isAdmin()&&av0.some(a=>same(a.nom,myName()));$('trlock').hidden=!(r&&!isAdmin()&&av0.some(lk));$('f_cash').value=r?.cash||'?';$('f_place').value=r?.place||'?';$('f_menu').value=r?.menu||'';
  $('f_com').value=r?.commentaire||'';$('f_reco').value=r?.reco||'oui';$('f_amb').value=r?.amb||'';fliv=new Set(livOf(r||{}).map(p=>p.id));drawFliv();const hh=r&&hOf(r)||[];document.querySelectorAll('#fh input').forEach((x,i)=>{x.value=hh[i]?hTxt(hh[i]).replace(/ – /g,'-').replace(/, /g,', '):(r&&hOf(r)?'fermé':'');x.classList.remove('bad')});
  $('f_pays').innerHTML='<option value="">Choisis…</option>'+W_CODES.map(c=>[c,cName(c)]).sort((x,y)=>x[1].localeCompare(y[1],'fr')).map(([c,n])=>`<option value="${c}">${esc(n)}</option>`).join('');$('f_pays').value=r?.pays||'';$('f_ville').value=r?.ville||'';fillVilles();if(world){$('ftitle').textContent=r?'Modifier '+r.nom:'Nouvelle adresse (monde)';if(r&&r.tel)$('f_tel').value=r.tel;$('f_tel').placeholder='+33 6 12 34 56 78'}else $('f_tel').placeholder='0489 12 34 56';
  $('del').hidden=!r;$('err').textContent='';['f_nom','f_adr','f_cp','f_amb','fcats','f_pays'].forEach(i=>$(i).classList.remove('bad'));$('opt').open=!!r;drawFcats();$('dlg').showModal();
}

async function save(e){
  e.preventDefault();
  if(!db){$('err').textContent='Connecte-toi à Claude pour enregistrer.';return}
  if(world)return saveW();
  const nom=$('f_nom').value.trim(),adr=$('f_adr').value.trim(),cp=$('f_cp').value.trim(),am=$('f_amb').value,cpok=/^\d{4}$/.test(cp);
  const miss=[[!nom,'f_nom','le nom'],[!adr,'f_adr','l’adresse'],[!cpok,'f_cp','le code postal (4 chiffres)'],[!am,'f_amb','l’ambiance'],[!fsel.size,'fcats','le type de graille']];
  miss.forEach(m=>$(m[1]).classList.toggle('bad',m[0]));
  const xs=[...$('extra').querySelectorAll('.xr')].map(d=>({d,a:d.querySelector('.xa'),k:d.querySelector('.xc')})).filter(x=>x.a.value.trim()||x.k.value.trim());
  let xbad=false;xs.forEach(x=>{const b1=!x.a.value.trim(),b2=!/^\d{4}$/.test(x.k.value.trim());x.a.classList.toggle('bad',b1);x.k.classList.toggle('bad',b2);if(b1||b2)xbad=true});
  const ms=miss.filter(m=>m[0]);if(xbad)ms.push([1,'','l’adresse ou le code postal d’une autre adresse']);
  if(ms.length){$('err').textContent='Il manque : '+ms.map(m=>m[2]).join(', ')+'.';return}
  const trs=[...$('trs').querySelectorAll('.tr')].map(d=>({n:d.querySelector('.tn'),v:d.querySelector('.tv')})).filter(t=>t.n.value.trim()||t.v.value.trim());
  let tbad=false;trs.forEach(t=>{const vv=t.v.value.trim(),b=vv&&parseFloat(vv.replace(",","."))>10||vv&&noteNum(vv)==null||(vv&&!/^\d+([.,]\d)?$/.test(vv));t.v.classList.toggle('bad',!!b);if(b)tbad=true});
  if(tbad){$('err').textContent='Les notes doivent être des chiffres entre 0 et 10.';return}
  const oldAv=editing?avisOf(rows.find(x=>x.id===editing)||{}):[];const avis=trs.map(t=>{const nm=t.n.value.trim(),o=oldAv.find(a=>same(a.nom,nm));return{nom:canon(nm),note:noteNum(t.v.value.trim()),...(o&&o.txt?{txt:o.txt}:{}),...(o&&o.anon?{anon:true}:{}),...(o&&phOf(o).length?{ph:phOf(o)}:{})}}).filter(a=>a.nom&&(a.note!=null||a.txt)).filter((a,i,all)=>!all.slice(i+1).some(b=>same(b.nom,a.nom)));
  const old=rows.find(x=>x.id===editing);
  if(editing&&!isAdmin()){const me=myName(),own=avis.find(a=>same(a.nom,me));const keep=oldAv.filter(a=>!same(a.nom,me)).map(keepAv);avis.length=0;avis.push(...keep);if(own)avis.push(own)}
  const hin=[...document.querySelectorAll('#fh input')];let hbad=false;const hv=hin.map(x=>{const v=x.value.trim().toLowerCase();if(!v||/^ferm/.test(v))return '';const ok=v.split(',').every(p=>slots(p).length===1);x.classList.toggle('bad',!ok);if(!ok)hbad=true;return slots(v).map(([o,c])=>[o,c].map(m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')).join('-')).join(',')});
  if($('f_tel').value.trim()&&!telClean($('f_tel').value)){$('err').textContent='Le numéro de téléphone n’est pas bon (ex : 0489 12 34 56).';$('opt').open=true;$('f_tel').focus();return}
  if(hbad){$('err').textContent='Horaires : écris par exemple 12:00-23:00, ou 12:00-14:30, 18:00-22:00, ou laisse vide.';$('opt').open=true;return}
  const autres=xs.map(x=>({adresse:x.a.value.trim(),cp:x.k.value.trim()}));const d={nom,adresse:adr,cp,autres,prix:$('f_prix').value.trim(),...(telClean($('f_tel').value)?{tel:telClean($('f_tel').value)}:{}),avis,cash:$('f_cash').value,place:$('f_place').value,menu:$('f_menu').value.trim(),commentaire:$('f_com').value.trim(),reco:$('f_reco').value,amb:am,main:fmain,liv:(()=>{const o={},prev=(rows.find(x=>x.id===editing)||{}).liv||{};fliv.forEach(k=>o[k]=typeof prev[k]==='string'?prev[k]:true);return o})(),cats:[...fsel],ts:old?.ts||Date.now()};
  if(hv.some(Boolean))d.horaires=hv;
  const id=editing||('r'+Date.now().toString(36)+Math.random().toString(36).slice(2,6));
  $('save').disabled=true;
  const og=old&&old.adresse===adr&&old.cp===cp?geoOf(old):null;d.geo=og||(picked&&picked.adr===adr&&picked.geo?picked.geo:null)||await geocode(adr,cp);if(!d.geo)delete d.geo;
  for(const x of d.autres){const p=(Array.isArray(old?.autres)?old.autres:[]).find(o=>o.adresse===x.adresse&&o.cp===x.cp);const g=geoOf(p)||await geocode(x.adresse,x.cp);if(g)x.geo=g}
  try{if(editing){let srv=null;try{const ref=db.doc('restos/'+id);srv=ref.get?await ref.get():null}catch(e){}
      if(srv){const sAv=avisOf(srv).map(keepAv);if(!isAdmin()){const me=myName(),own=d.avis.find(a=>same(a.nom,me));d.avis=[...sAv.filter(a=>!same(a.nom,me)),...(own?[own]:[])]}else{d.avis.push(...sAv.filter(a=>!oldAv.some(o=>same(o.nom,a.nom))&&!d.avis.some(o=>same(o.nom,a.nom))))}}}
    await db.doc('restos/'+id).set(d);$('dlg').close();toast(editing?'Modifié':'Adresse ajoutée')}
  catch(err){$('err').textContent='Impossible d’enregistrer (tu as peut-être seulement le droit de lire).'}
  finally{$('save').disabled=false}
}


async function saveW(){const nom=$('f_nom').value.trim(),adr=$('f_adr').value.trim(),pays=$('f_pays').value;let ville=$('f_ville').value.trim();{const e=citiesOf(pays).find(([k])=>k===vKey(ville));if(e)ville=e[1].n}
  const miss=[[!nom,'f_nom','le nom'],[!adr,'f_adr','l’adresse'],[!pays,'f_pays','le pays'],[!fsel.size,'fcats','le type de graille']];miss.forEach(m=>$(m[1]).classList.toggle('bad',m[0]));
  const ms=miss.filter(m=>m[0]);if(ms.length){$('err').textContent='Il manque : '+ms.map(m=>m[2]).join(', ')+'.';return}
  const hin=[...document.querySelectorAll('#fh input')];let hbad=false;const hv=hin.map(x=>{const v=x.value.trim().toLowerCase();if(!v||/^ferm/.test(v))return '';const ok=v.split(',').every(p=>slots(p).length===1);x.classList.toggle('bad',!ok);if(!ok)hbad=true;return slots(v).map(([o,c])=>[o,c].map(m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')).join('-')).join(',')});
  const tv=$('f_tel').value.trim();if(tv&&!wTel(tv)){$('err').textContent='Le numéro de téléphone n’est pas bon (ex : +33 6 12 34 56 78).';$('opt').open=true;return}
  if(hbad){$('err').textContent='Horaires : écris par exemple 12:00-23:00, ou laisse vide.';$('opt').open=true;return}
  const old=rows.find(x=>x.id===editing);const d={nom,adresse:adr,ville,pays,cats:[...fsel],main:fmain,prix:$('f_prix').value.trim(),cash:$('f_cash').value,place:$('f_place').value,menu:$('f_menu').value.trim(),par:old?.par||myName(),ts:old?.ts||Date.now(),...(wTel(tv)?{tel:wTel(tv)}:{})};
  if(hv.some(Boolean))d.horaires=hv;
  const id=editing||('w'+Date.now().toString(36)+Math.random().toString(36).slice(2,6));$('save').disabled=true;
  const og=old&&old.adresse===adr&&old.pays===pays&&(old.ville||'')===ville?geoOf(old):null;d.geo=og||(picked&&picked.adr===adr&&picked.geo?picked.geo:null)||await geocodeW(adr,ville,pays);if(!d.geo)delete d.geo;
  try{await db.doc('monde/'+id).set(d);$('dlg').close();toast(editing?'Modifié':'Adresse ajoutée au monde')}catch(err){$('err').textContent='Pas réussi à enregistrer : vérifie ta connexion et réessaie.'}finally{$('save').disabled=false}}
function openGo(r,k){
  const list=allAdr(r);k=k||0;const cur=list[k]||{adresse:'',cp:r.cp};
  const full=world?[cur.adresse,r.ville&&!String(cur.adresse||'').toLowerCase().includes(String(r.ville).toLowerCase())?r.ville:'',r.pays?cName(r.pays):''].filter(Boolean).join(', '):cur.adresse;
  const dest=world?[r.nom,full].filter(Boolean).join(', '):[r.nom,cur.adresse||comName(cur.cp),cur.adresse?'':'Bruxelles'].filter(Boolean).join(', '),a=encodeURIComponent(full||dest),q=encodeURIComponent(dest);
  const apps=[
    ['Google Maps','#1a73e8','G','https://www.google.com/maps/dir/?api=1&destination='+q,'gmaps'],
    ['Waze','#33ccff','W','https://waze.com/ul?q='+a+'&navigate=yes','waze'],
    ['Plans (iPhone)','#111','P','https://maps.apple.com/?daddr='+a,'apple'],
    ['Citymapper (transports)','#2fb34a','C','https://citymapper.com/directions?endaddress='+a+'&endname='+encodeURIComponent(r.nom),'citymapper'],
    ['Uber','#000','U','https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]='+a,'uber']
  ];

  $('goname').textContent='Aller chez '+r.nom;$('goadr').textContent=list.length>1?'Choisis l’adresse :':(cur.adresse||comName(cur.cp)||'');
  $('gopick').innerHTML=list.length>1?list.map((x,i)=>`<button type="button" data-k="${i}" aria-pressed="${i===k}">${esc(x.adresse||comName(x.cp))}</button>`).join(''):'';
  $('gopick').onclick=e=>{const b=e.target.closest('[data-k]');if(b)openGo(r,+b.dataset.k)};
  const dl=livOf(r);$('godel').hidden=!dl.length;$('delapps').innerHTML=dl.map(p=>`<a href="${esc(livUrl(r,p))}" target="_blank" rel="noopener"><i style="background:${p.c};color:${p.t}">${p.n[0]}</i>Commander sur ${p.n}</a>`).join('');$('apps').innerHTML=apps.map(x=>`<a href="${x[3]}" target="_blank" rel="noopener" data-nav="${x[4]}"><i style="background:${x[1]}">${x[2]}</i>${x[0]}</a>`).join('')+`<button type="button" id="copy"><i style="background:#555"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="#fff" stroke-width="2"/><path d="M16 5H6a2 2 0 0 0-2 2v9" fill="none" stroke="#fff" stroke-width="2"/></svg></i>Copier l’adresse</button>`;
  $('copy').onclick=async()=>{const t=cur.adresse||dest;try{await navigator.clipboard.writeText(t);toast('Adresse copiée')}catch(e){toast(t)}};
  if(!$('go').open)$('go').showModal();
}
let detId=null,reps=[],repsInit=false,seenIds=new Set();
const thread=(rid,to)=>reps.filter(x=>x.r===rid&&same(x.to,to)).sort((a,b)=>a.ts-b.ts);
const ago=t=>{const s=(Date.now()-t)/1000;return s<60?'à l’instant':s<3600?Math.floor(s/60)+' min':s<86400?Math.floor(s/3600)+' h':Math.floor(s/86400)+' j'};
// Notifs : réponses à mes avis, et réponses dans les fils où j'ai répondu
function myNotifs(){const me=myName();if(!me)return[];return reps.filter(x=>!same(x.par,me)&&(same(x.to,me)||reps.some(y=>y.r===x.r&&same(y.to,x.to)&&same(y.par,me)&&y.ts<x.ts))).sort((a,b)=>b.ts-a.ts)}
const lastSeen=()=>{try{return +localStorage.getItem('hfaraa-notif-vu')||0}catch(e){return 0}};
function drawBell(){const n=myNotifs().filter(x=>x.ts>lastSeen()).length;$('bell').hidden=!myName();$('belln').textContent=n>9?'9+':n||'';$('belln').hidden=!n}
function openNotifs(){const me=myName(),l=myNotifs(),vu=lastSeen();
  $('nlist').innerHTML=l.map(x=>{const r=rows.find(y=>y.id===x.r);return `<li class="${x.ts>vu?'new':''}"><button type="button" data-nr="${esc(x.r)}" data-nm="${esc(x.id)}"><div><b>${esc(x.par)}</b> a répondu ${same(x.to,me)?'à ton avis':'dans la discussion'} sur <b>${esc(r?r.nom:'un resto')}</b></div><span>« ${esc(x.txt)} »</span><small>${esc(ago(x.ts))}</small></button></li>`}).join('')||'<li class="none">Pas encore de réponse. Quand quelqu’un répond à ton avis, ça arrive ici.</li>';
  const can='Notification' in window;$('npush').hidden=!can||Notification.permission==='granted';$('nok').hidden=!(can&&Notification.permission==='granted');$('nno').hidden=can;
  try{localStorage.setItem('hfaraa-notif-vu',Date.now())}catch(e){}drawBell();$('notifs').showModal()}
async function pushNotif(x){try{if(!('Notification' in window)||Notification.permission!=='granted')return;const r=rows.find(y=>y.id===x.r),title=x.par+' t’a répondu',body=(r?r.nom+' : ':'')+x.txt;
  const reg=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();if(reg)reg.showNotification(title,{body,icon:'assets/icon-192.png',tag:x.id,data:{r:x.r,m:x.id}});else new Notification(title,{body,icon:'assets/icon-192.png'})}catch(e){}}
function onReps(list){reps=list;const mine=myNotifs();if(repsInit){mine.filter(x=>!seenIds.has(x.id)).forEach(pushNotif)}mine.forEach(x=>seenIds.add(x.id));repsInit=true;drawBell();draw();if($('det').open){const r=rows.find(x=>x.id===detId);if(r)openDet(r)}}
async function sendReply(to,txt){const me=myName();if(!me){needAccount('Crée ton compte pour répondre aux avis : c’est juste ton blaze, sans mot de passe.');return false}txt=txt.trim().slice(0,300);if(!txt||!db)return false;
  const id='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);try{await db.doc('reps/'+id).set({r:detId,to,par:me,txt,ts:Date.now()});return true}catch(e){toast('Réponse pas envoyée, réessaie');return false}}

const isAdmin=()=>same(myName(),'Aiman');
let hiRep=null,hiT=null;
function goRep(rid,mid){const r=rows.find(x=>x.id===rid);if(!r)return false;hiRep=mid||null;['notifs','acct','catdlg'].forEach(i=>{if($(i).open)$(i).close()});openDet(r);
  if(mid){let n=0;clearInterval(hiT);hiT=setInterval(()=>{const el=document.getElementById('rep-'+mid);if(el||++n>30){clearInterval(hiT);if(el)el.scrollIntoView({behavior:'smooth',block:'center'})}},200);setTimeout(()=>{hiRep=null},6000)}return true}
function openDet(r){if(!r)return;detId=r.id;const av=avisOf(r),g=avgOf(r),me=myName(),ad=allAdr(r);
  $('dtitle').textContent=r.nom;
  const facts=[r.prix?esc(r.prix)+' €':'',r.cash==='oui'?'<span class="cash">Cash only</span>':r.cash==='non'?'Carte OK':'',r.place==='non'?'<span class="cash">Pas sur place</span>':r.place==='oui'?'Sur place OK':'',r.amb==='classe'?'<b>Classe / avec madame</b>':r.amb==='drari'?'<b>Avec les drari</b>':r.amb==='deux'?'<b>Classe, madame et drari</b>':''].filter(Boolean).map(x=>`<span>${x}</span>`).join('');
  $('dbody').innerHTML=`
    <div class="dnote">${g!=null?`<b>${esc(String(g).replace('.',','))}</b><span>/10 · ${nCount(r)} avis</span>`:nCount(r)?`<span>${nCount(r)} avis sur ${MIN_NOTES} : la note générale arrive à ${MIN_NOTES} avis</span>`:'<span>Pas encore noté</span>'}</div>
    ${r.tel&&telClean(r.tel)?`<a class="hbtn tel" href="${telHref(telClean(r.tel))}"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>${esc(telFmt(telClean(r.tel)))}</a>`:''}
    ${hOf(r)?`<button type="button" class="hbtn" data-hgo><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>Horaires · <b class="${openNow(r)?'on':'off'}">${openNow(r)?'Ouvert':'Fermé'}</b><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`:''}
    <div class="dsec">${ad.map(x=>`<div class="dadr">${esc(x.adresse||comName(x.cp))}</div>`).join('')||'<div class="dadr">Adresse à compléter</div>'}</div>
    <div class="tags">${[...(r.cats||[])].sort((a,b)=>(b===r.main)-(a===r.main)).map(c=>CM[c]?`<span class="tag${c===r.main?' main':''}" style="background:${CM[c].c}">${c===r.main?'★ ':''}${esc(CM[c].n)}${c===r.main?' · main event':''}</span>`:'').join('')}</div>
    ${facts?`<div class="facts">${facts}</div>`:''}
    ${livOf(r).length?`<div class="liv"><span>Livraison :</span>${livOf(r).map(p=>`<a href="${esc(livUrl(r,p))}" target="_blank" rel="noopener" style="background:${p.c};color:${p.t}">${p.n}</a>`).join('')}</div>`:''}
    ${r.menu?`<p class="menu"><b>À prendre :</b> ${esc(r.menu)}</p>`:''}
    ${r.commentaire?`<p class="menu">${esc(r.commentaire)}</p>`:''}
    <div class="gol">Les avis</div>
    <ul class="dav">${[...av].sort((a,b)=>(!!b.txt)-(!!a.txt)).map(a=>`<li><div class="avh"><b>${esc(dispName(a))}</b>${noteNum(a.note)!=null?`<span class="avn">${esc(String(noteNum(a.note)).replace('.',','))}/10</span>`:''}</div>${a.txt?`<p>${esc(a.txt)}</p>`:phOf(a).length?'':'<p class="none">A juste mis une note</p>'}${phOf(a).length?`<button type="button" class="phbtn" data-ph="${esc(r.id)}" data-pn="${esc(a.nom)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>Voir ${phOf(a).length>1?'les '+phOf(a).length+' photos':'la photo'}</button>`:''}${thread(r.id,a.nom).map(x=>`<div class="rep${x.id===hiRep?' hi':''}" id="rep-${esc(x.id)}"><b>${esc(same(x.par,me)?'Toi':x.par)}</b> ${esc(x.txt)}<span class="rts">${esc(ago(x.ts))}</span>${same(x.par,me)?`<button type="button" class="rdel" data-rdel="${esc(x.id)}" aria-label="Supprimer ma réponse">×</button>`:''}</div>`).join('')}${a.nom?`<button type="button" class="rbtn" data-rto="${esc(a.nom)}">Répondre</button><div class="rform" data-rf="${esc(a.nom)}" hidden><textarea maxlength="300" rows="2" placeholder="Ta réponse à ${esc(isAnon(a)?'Anonyme':a.nom)}…"></textarea><button type="button" class="rsend" data-rsend="${esc(a.nom)}">Envoyer</button></div>`:''}</li>`).join('')||'<li><p class="none">Personne n’a encore donné son avis.</p></li>'}</ul>
    ${hOf(r)?`<div class="hrs"><div class="gol">Horaires ${openNow(r)?'<span class="topen">Ouvert maintenant</span>':'<span class="tclosed">Fermé maintenant</span>'}</div>${hOf(r).map((s,i)=>`<div class="hr${i===(new Date().getDay()+6)%7?' today':''}"><span>${JOURS[i]}</span><span>${esc(hTxt(s))}</span></div>`).join('')}</div>`:''}`;
  {const m=av.find(a=>same(a.nom,me));$('drate').textContent=m?'Changer ma note':'Noter';}
  $('drate').hidden=world;
  if(world){const b=$('dbody');b.querySelector('.dnote')?.remove();[...b.querySelectorAll('.gol')].filter(x=>/avis/i.test(x.textContent)).forEach(x=>x.remove());b.querySelectorAll('.dav,.rform,.liv').forEach(x=>x.remove());
    const da=b.querySelector('.dadr');if(da)da.textContent=[r.adresse,wPlace(r)].filter(Boolean).join(' · ')||'Adresse à compléter';
    const t=wTel(r.tel);if(t&&!b.querySelector('.hbtn.tel')){const x=document.createElement('a');x.className='hbtn tel';x.href='tel:'+t;x.textContent=t;b.prepend(x)}}
  $('det').scrollTop=0;if(!$('det').open)$('det').showModal()}
$('dclose').onclick=()=>$('det').close();
$('dbody').addEventListener('click',async e=>{const b=e.target.closest('[data-rto]');if(b){const rid=detId;if(needAccount('Crée ton compte pour répondre aux avis : c’est juste ton blaze, sans mot de passe.',()=>openDet(rows.find(x=>x.id===rid))))return;const f=[...$('dbody').querySelectorAll('[data-rf]')].find(x=>x.dataset.rf===b.dataset.rto);if(f){f.hidden=!f.hidden;if(!f.hidden)f.querySelector('textarea').focus()}return}
  const s=e.target.closest('[data-rsend]');if(s){const f=s.closest('.rform'),t=f.querySelector('textarea');s.disabled=true;if(await sendReply(s.dataset.rsend,t.value)){t.value='';toast('Réponse envoyée')}s.disabled=false;return}
  const d=e.target.closest('[data-rdel]');if(d){if(d.dataset.sure!=='1'){d.dataset.sure='1';d.textContent='Sûr ?';setTimeout(()=>{d.dataset.sure='';d.textContent='×'},3000);return}try{await db.doc('reps/'+d.dataset.rdel).delete()}catch(err){toast('Suppression impossible')}}});
$('det').addEventListener('click',e=>{if(e.target.id==='det')$('det').close()});
async function share(r){if(!r)return;const a=allAdr(r)[0]||{},adr=world?[r.adresse,wPlace(r)].filter(Boolean).join(', '):(a.adresse||'')+(a.cp&&!String(a.adresse||'').includes(a.cp)?', '+a.cp+' '+comName(a.cp):'');if(!adr.trim())return toast('Pas d’adresse pour ce resto');
  if(navigator.share){try{await navigator.share({text:adr});return}catch(e){if(e&&e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(adr);toast('Adresse copiée')}catch(e){window.open('https://wa.me/?text='+encodeURIComponent(adr),'_blank','noopener')}}
$('dbody').addEventListener('click',e=>{if(e.target.closest('[data-hgo]')){const h=$('dbody').querySelector('.hrs');if(h){h.scrollIntoView({behavior:'smooth',block:'start'});h.classList.remove('flash');void h.offsetWidth;h.classList.add('flash')}}});
$('dshare').onclick=()=>share(rows.find(x=>x.id===detId));
$('dedit').onclick=()=>{const r=rows.find(x=>x.id===detId);$('det').close();openForm(r)};
$('drate').onclick=()=>{const r=rows.find(x=>x.id===detId);$('det').close();openRate(r)};
$('dgo').onclick=()=>{const r=rows.find(x=>x.id===detId);$('det').close();openGo(r)};
function openAvis(r){if(!r)return;const av=avisOf(r),g=avgOf(r),me=myName();
  $('avtitle').textContent='Avis sur '+r.nom;$('avinfo').textContent=g!=null?`Note générale : ${String(g).replace('.',',')}/10 · ${nCount(r)} avis`:nCount(r)?`${nCount(r)} avis sur ${MIN_NOTES} : la note générale arrive à ${MIN_NOTES} avis.`:'Pas encore de note.';
  const sorted=[...av].sort((a,b)=>(!!b.txt)-(!!a.txt));
  $('avlist').innerHTML=sorted.map(a=>`<li><div class="avh"><b>${esc(dispName(a))}</b>${noteNum(a.note)!=null?`<span class="avn">${esc(String(noteNum(a.note)).replace('.',','))}/10</span>`:''}</div>${a.txt?`<p>${esc(a.txt)}</p>`:'<p class="none">Pas d’avis écrit</p>'}</li>`).join('')||'<li><p class="none">Personne n’a encore donné son avis.</p></li>';
  $('avrate').onclick=()=>{$('avd').close();openRate(r)};$('avd').showModal()}
$('avclose').onclick=()=>$('avd').close();
$('avd').addEventListener('click',e=>{if(e.target.id==='avd')$('avd').close()});
let rateId=null;
const rv=v=>String(v).replace('.',',');
$('r_qk').innerHTML=[2,3,4,5,6,7,7.5,8,8.5,9,9.5,10].map(v=>`<button type="button" data-v="${v}">${rv(v)}</button>`).join('');
$('r_qk').onclick=e=>{const b=e.target.closest('[data-v]');if(b){$('r_rng').value=b.dataset.v;$('r_val').textContent=rv(b.dataset.v)}};
$('r_rng').oninput=()=>$('r_val').textContent=rv($('r_rng').value);
function openRate(r){if(needAccount('Crée ton compte pour noter et donner ton avis : c’est juste ton blaze, sans mot de passe.',()=>openRate(r)))return;rateId=r.id;const me=myName(),mine=avisOf(r).find(a=>me&&same(a.nom,me));
  $('rtitle').textContent='Noter '+r.nom;const g=avgOf(r);$('rinfo').textContent=g!=null?`Note générale : ${rv(g)}/10 (${nCount(r)} avis). Ta note s’ajoute à la moyenne.`:nCount(r)?`Déjà ${nCount(r)} avis. La note générale s’affiche à partir de ${MIN_NOTES} avis.`:'Personne n’a encore noté. Sois le premier.';
  $('r_nom').value=me;$('r_nomw').hidden=!!me;$('r_as').hidden=!me;$('r_as').textContent=me?'Tu notes en tant que '+me+'.':'';const v=mine&&noteNum(mine.note)!=null?noteNum(mine.note):8;$('r_txt').value=mine&&mine.txt?mine.txt:'';$('r_anonh').hidden=!userAnon(me);$('r_rng').value=v;$('r_val').textContent=rv(v);$('rerr').textContent='';rPh=[];drawRPh();if(mine)phLoadRate(mine);$('rate').showModal()}
$('rcancel').onclick=()=>$('rate').close();
$('rate').addEventListener('click',e=>{if(e.target.id==='rate')$('rate').close()});
$('r_txt').addEventListener('focus',()=>setTimeout(()=>$('rsave').scrollIntoView({block:'nearest'}),350));
$('rsave').onclick=async()=>{
  const nm=canon(myName());if(!nm){$('rate').close();needAccount('Crée ton compte pour noter et donner ton avis : c’est juste ton blaze, sans mot de passe.',()=>openRate(rows.find(x=>x.id===rateId)));return}
  if(!db){$('rerr').textContent='Connecte-toi à Claude pour noter.';return}
  const r=rows.find(x=>x.id===rateId);if(!r)return;
  const tx=$('r_txt').value.trim().slice(0,300);const val=parseFloat($('r_rng').value);const mine0=avisOf(r).find(a=>same(a.nom,nm));let was=!!mine0;
  if(!myName())login(nm);$('rsave').disabled=true;
  try{if(rPh.some(p=>p.neu))$('rsave').textContent='Envoi des photos…';const ph=await phSave(r,nm,mine0?phOf(mine0):[]);
    const apply=av=>{const i=av.findIndex(a=>same(a.nom,nm));was=i>=0;const me=i>=0?av[i]:{nom:nm};me.note=val;if(tx)me.txt=tx;else delete me.txt;delete me.anon;if(ph.length)me.ph=ph;else delete me.ph;if(i<0)av.push(me);return av};
    if(db.tx&&(Array.isArray(r.avis)||!(r.par||noteNum(r.note)!=null)))await db.tx('restos/'+r.id+'/avis',cur=>apply((Array.isArray(cur)?cur:[]).filter(a=>a&&(a.nom||a.note!=null)).map(keepAv)));
    else{const av=apply(avisOf(r).map(keepAv));const ref=db.doc('restos/'+r.id);if(ref.update)await ref.update({avis:av});else{const{id,...rest}=r;await ref.set({...rest,avis:av})}}
    $('rate').close();toast(was?'Ta note est modifiée':'Merci, note ajoutée')}
  catch(e){$('rerr').textContent='Pas réussi à enregistrer : vérifie ta connexion et réessaie.'}
  finally{$('rsave').disabled=false;$('rsave').textContent='Enregistrer ma note'}
};

/* ===== Photos des avis : collection photos/<pid> = {r, par, d (JPEG base64), ts} ; l'avis garde ph:[pid] ===== */
const phCache={};let rPh=[];
async function photoGet(pid){if(phCache[pid])return phCache[pid];if(!db)return null;const ref=db.doc('photos/'+pid);let o=null;try{o=ref.get?await ref.get():null}catch(e){}if(o&&typeof o.d==='string'&&o.d.startsWith('data:image/jpeg;base64,'))phCache[pid]=o;return phCache[pid]||null}
function shrink(file){return new Promise((ok,ko)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{URL.revokeObjectURL(u);let w=im.naturalWidth,h=im.naturalHeight,m=1280,q=.72,out;
  for(let k=0;k<4;k++){const s=Math.min(1,m/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);out=c.toDataURL('image/jpeg',q);if(out.length<380000)break;m=Math.round(m*.8);q=Math.max(.5,q-.08)}
  out.startsWith('data:image/jpeg;base64,')&&out.length<580000?ok(out):ko(new Error('trop lourd'))};im.onerror=()=>{URL.revokeObjectURL(u);ko(new Error('image'))};im.src=u})}
function drawRPh(){$('r_phl').innerHTML=rPh.map((p,i)=>`<span class="phth">${p.d?`<img src="${p.d}" alt="">`:'<i>…</i>'}<button type="button" data-rphx="${i}" aria-label="Retirer la photo">×</button></span>`).join('');$('r_phadd').hidden=rPh.length>=3}
$('r_ph').addEventListener('change',async e=>{const fs=[...e.target.files].slice(0,3-rPh.length);e.target.value='';for(const f of fs){if(!/^image\//.test(f.type))continue;try{rPh.push({d:await shrink(f),neu:true});drawRPh()}catch(err){toast('Photo impossible à ajouter')}}});
$('r_phl').addEventListener('click',e=>{const b=e.target.closest('[data-rphx]');if(b){rPh.splice(+b.dataset.rphx,1);drawRPh()}});
async function phLoadRate(a){rPh=phOf(a).map(id=>({id}));drawRPh();for(const p of rPh){const o=await photoGet(p.id);if(o){p.d=o.d;drawRPh()}}}
async function phSave(r,nm,oldIds){const keep=rPh.filter(p=>p.id).map(p=>p.id),out=[...keep];
  for(const p of rPh.filter(p=>p.neu)){const pid='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);await db.doc('photos/'+pid).set({r:r.id,par:nm,d:p.d,ts:Date.now()});phCache[pid]={d:p.d,par:nm};out.push(pid)}
  for(const id of oldIds.filter(x=>!keep.includes(x)))db.doc('photos/'+id).delete().catch(()=>{});
  return out.slice(0,3)}
let phList=[],phI=0;
async function openPh(rid,nom){const r=rows.find(x=>x.id===rid);if(!r)return;const a=avisOf(r).find(x=>same(x.nom,nom));if(!a)return;phList=phOf(a);phI=0;$('phwho').textContent='Photo de '+dispName(a)+' · '+r.nom;$('phdlg').showModal();showPh()}
async function showPh(){const n=phList.length;$('phimg').removeAttribute('src');$('phload').hidden=false;$('phprev').hidden=$('phnext').hidden=n<2;$('phcount').textContent=n>1?(phI+1)+' / '+n:'';const o=await photoGet(phList[phI]);$('phload').hidden=true;if(o)$('phimg').src=o.d;else $('phload').hidden=false,$('phload').textContent='Photo introuvable'}
$('phx').onclick=()=>$('phdlg').close();
$('phprev').onclick=()=>{phI=(phI-1+phList.length)%phList.length;showPh()};$('phnext').onclick=()=>{phI=(phI+1)%phList.length;showPh()};
$('phdlg').addEventListener('click',e=>{if(e.target.id==='phdlg')$('phdlg').close()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-ph]');if(b){e.stopPropagation();openPh(b.dataset.ph,b.dataset.pn)}},true);

/* ===== Mise à jour automatique : si version.txt change, l'appli se recharge (dès qu'aucune fenêtre n'est ouverte) ===== */
const BUILD='202612212225';let needReload=false;
async function checkVersion(){try{const t=(await (await fetch('version.txt?x='+Date.now(),{cache:'no-store'})).text()).trim();if(t&&/^\d{8,14}$/.test(t)&&t!==BUILD)needReload=true}catch(e){}tryReload()}
function tryReload(){if(needReload&&!document.querySelector('dialog[open]')&&!document.body.classList.contains('fopen'))location.reload()}
setTimeout(checkVersion,4000);setInterval(checkVersion,180000);setInterval(tryReload,5000);addEventListener('visibilitychange',()=>{if(!document.hidden)checkVersion()});
const LINK=window.claude?'https://claude.ai/artifact/BdzUor2ECqfceW2s1M4zJ3':location.origin+location.pathname;
function osTab(o){document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.os===o));$('ios').hidden=o!=='ios';$('and').hidden=o!=='and'}
function openInstall(){const ua=navigator.userAgent,and=/android/i.test(ua);osTab(and?'and':'ios');
  const app=/Instagram/i.test(ua)?'Instagram':/FBAN|FBAV/i.test(ua)?'Facebook':/Snapchat/i.test(ua)?'Snapchat':/TikTok|musical_ly|Bytedance/i.test(ua)?'TikTok':/WhatsApp/i.test(ua)?'WhatsApp':/Claude/i.test(ua)?'Claude':'';
  $('inapp').hidden=!app;if(app)$('inapp').textContent=`Tu es dans ${app} : ça ne marche pas d’ici. Touche « Copier le lien », puis colle-le dans ${and?'Chrome':'Safari'}.`;
  const st=matchMedia('(display-mode: standalone)').matches||navigator.standalone;$('already').hidden=!st;
  $('install').showModal()}
$('inst').addEventListener('click',openInstall);
document.querySelector('.tabs').addEventListener('click',e=>{const b=e.target.closest('[data-os]');if(b)osTab(b.dataset.os)});
$('iok').addEventListener('click',()=>$('install').close());
$('clink').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(LINK);toast('Lien copié')}catch(e){toast(LINK)}});
async function login(n){
  n=String(n||'').trim().slice(0,30);if(!n)return false;
  n=canon(n);
  setMyName(n);drawMe();drawCats();draw();
  try{if(db){const id=slug(n),old=users.find(u=>u.id===id);await db.doc('users/'+id).set({nom:n,depuis:old?.depuis||Date.now(),vu:Date.now(),...(old&&old.anon?{anon:true}:{})})}}catch(e){}
  return true;
}
function drawMe(){const me=myName();$('mei').textContent=me?me[0].toUpperCase():'?';$('me').classList.toggle('anon',!me);$('me').setAttribute('aria-label',me?'Mon compte : '+me:'Créer mon compte')}
function knownNames(){const names=[];[...users.map(u=>u.nom),...rows.flatMap(r=>avisOf(r).map(a=>a.nom))].forEach(n=>{n=String(n||'').trim();if(n&&n.length<=30&&!names.some(x=>same(x,n)))names.push(n)});return names}
function drawUsers(){}
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
function lev(a,b){if(a===b)return 0;const m=a.length,n=b.length;if(!m||!n)return m||n;let p=[...Array(n+1).keys()];for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
function nearName(n){const a=norm(n);if(a.length<3)return null;let best=null,bd=9;for(const k of knownNames()){const b=norm(k);if(!b)continue;const d=lev(a,b),lim=Math.max(a.length,b.length)>=7?2:1;if(d<=lim&&d<bd){best=k;bd=d}}return best}
function askWho(title,msg,no){return new Promise(res=>{$('w_title').textContent=title;$('w_msg').textContent=msg;$('w_no').textContent=no;const done=v=>{$('w_yes').onclick=$('w_no').onclick=null;$('who').onclose=null;if($('who').open)$('who').close();res(v)};$('w_yes').onclick=()=>done(true);$('w_no').onclick=()=>done(false);$('who').onclose=()=>done(false);$('who').showModal()})}
// Vérifie le blaze tapé. Renvoie le blaze à utiliser, ou null s'il faut en choisir un autre.
async function checkName(n,inp,errEl){n=String(n||'').trim().slice(0,30);if(!n)return null;if(same(n,myName()))return myName();
  const ex=knownNames().find(k=>same(k,n));
  if(ex){if(await askWho('Ce blaze existe déjà','Un compte « '+ex+' » existe déjà. C’est bien toi ?','Changer de nom'))return ex;errEl.textContent='Choisis un autre blaze (ajoute une initiale, par exemple).';$(inp).focus();$(inp).select();return null}
  const near=nearName(n);
  if(near){if(await askWho('Tu es « '+near+' » ?','Il y a déjà « '+near+' » dans la bande. C’est toi ?','Non, je suis nouveau'))return near;return n}
  return n}
$('hok').addEventListener('click',async()=>{$('h_err').textContent='';const t=$('h_nom').value.trim();if(!t){$('h_err').textContent='Mets ton blaze pour garder tes notes.';$('h_nom').focus();return}const n=await checkName(t,'h_nom',$('h_err'));if(!n)return;await login(n);try{localStorage.setItem('hfaraa-hello','1')}catch(e){}$('hello').close();$('h_why').hidden=true;toast('Salut '+myName()+' !');const f=afterLogin;afterLogin=null;if(f)setTimeout(f,200)});
$('hinst').addEventListener('click',()=>{openInstall()});
$('hello').addEventListener('cancel',e=>{if(!myName())e.preventDefault()});
function openAcct(){const me=myName();if(!me){$('h_err').textContent='';$('hello').showModal();return}
  const n=rows.filter(isMine).length;$('a_title').textContent='Salut '+me;$('a_info').textContent=n?`Tu as noté ${n} adresse${n>1?'s':''}. Sur un autre téléphone, mets le même blaze pour retrouver tes notes.`:'Tu n’as encore rien noté. Touche « Noter » sur une adresse.';
  $('a_anon').checked=userAnon(me);$('a_nom').value='';$('a_err').textContent='';drawUsers();$('acct').showModal()}
$('a_anon').addEventListener('change',async()=>{const me=myName(),on=$('a_anon').checked;if(!me||!db)return;const id=slug(me),old=users.find(u=>u.id===id)||users.find(u=>same(u.nom,me));
  try{await db.doc('users/'+(old?old.id:id)).set({nom:old?old.nom:me,depuis:old?.depuis||Date.now(),vu:Date.now(),...(on?{anon:true}:{})});const u=users.find(x=>same(x.nom,me));if(u){if(on)u.anon=true;else delete u.anon}else users.push({id,nom:me,...(on?{anon:true}:{})});draw();toast(on?'Mode anonyme activé : tes notes et avis affichent « Anonyme »':'Mode anonyme désactivé')}
  catch(e){$('a_anon').checked=!on;toast('Impossible de changer le mode anonyme')}});
$('me').addEventListener('click',openAcct);
$('bell').addEventListener('click',openNotifs);
$('acgo').addEventListener('click',acSearch);
$('f_nom').addEventListener('input',()=>{acClose();$('acgo').hidden=!!editing||$('f_nom').value.trim().length<3});
$('acl').addEventListener('click',e=>{const b=e.target.closest('[data-ac]');if(b)acPick(acItems[+b.dataset.ac])});
$('f_nom').addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('acl').hidden){e.preventDefault();e.stopPropagation();acClose()}else if(e.key==='Enter'&&!editing){e.preventDefault();acSearch()}});
$('mlist').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=cat===b.dataset.c?'':b.dataset.c;$('catdlg').close();drawCats();draw()});$('mclose').addEventListener('click',()=>$('catdlg').close());
$('nclose').onclick=()=>$('notifs').close();
$('notifs').addEventListener('click',e=>{if(e.target.id==='notifs'){$('notifs').close();return}const b=e.target.closest('[data-nr]');if(b){$('notifs').close();goRep(b.dataset.nr,b.dataset.nm)}});
$('npush').onclick=async()=>{try{const p=await Notification.requestPermission();if(p==='granted'){toast('Notifs activées sur ce téléphone');$('npush').hidden=true;$('nok').hidden=false}else toast('Notifs refusées : tu peux les réactiver dans les réglages du navigateur')}catch(e){}};

/* ===== Carte (Leaflet chargé seulement à l'ouverture, depuis unpkg avec empreinte SRI) ===== */
let LM=null,lmap=null,ltiles=null,llayer=null,lme=null,lfit=true;
function loadLeaflet(){if(window.L)return Promise.resolve(window.L);if(LM)return LM;LM=new Promise((ok,ko)=>{const c=document.createElement('link');c.rel='stylesheet';c.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';c.integrity='sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';c.crossOrigin='';document.head.appendChild(c);const s=document.createElement('script');s.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';s.integrity='sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';s.crossOrigin='';s.onload=()=>ok(window.L);s.onerror=()=>{LM=null;ko()};document.head.appendChild(s)});return LM}
function mapPts(r){return [{k:0,adresse:r.adresse,cp:r.cp,geo:geoOf(r)},...(Array.isArray(r.autres)?r.autres.map((x,i)=>({k:i+1,adresse:x.adresse,cp:x.cp,geo:geoOf(x)})):[])].filter(p=>p.geo)}
function mapPop(r,p){if(world){const o=openNow(r),d=here?km(here,p.geo):null;return `<div class="mpop"><div class="mtop"><b>${esc(r.nom)}</b></div><span class="msub">${esc(wPlace(r))}${r.prix?' · '+esc(r.prix)+' €':''}${d!=null?' · '+esc(kmTxt(d)):''}${o===true?' · <i class="on">Ouvert</i>':o===false?' · <i class="off">Fermé</i>':''}</span><div class="mtags">${[r.main,...(r.cats||[]).filter(c=>c!==r.main)].filter(c=>c&&CM[c]).slice(0,4).map(c=>`<em style="background:${/^#[0-9a-f]{6}$/i.test(CM[c].c)?CM[c].c:'#666'}">${esc(CM[c].n)}</em>`).join('')}</div><div class="mbtn"><button type="button" class="go" data-mapgo="${esc(r.id)}" data-k="0">Y aller</button><button type="button" data-mapdet="${esc(r.id)}">Voir la fiche</button></div></div>`}const g=avgOf(r),o=openNow(r),av=avisOf(r),nn=av.filter(a=>noteNum(a.note)!=null).length,d=here?km(here,p.geo):null;
  const cats=[r.main,...(r.cats||[]).filter(c=>c!==r.main)].filter(c=>c&&CM[c]).slice(0,4).map(c=>`<em style="background:${/^#[0-9a-f]{6}$/i.test(CM[c].c)?CM[c].c:'#666'}">${c===r.main?'★ ':''}${esc(CM[c].n)}</em>`).join('');
  const flags=[r.cash==='oui'?'<em class="fl red">Cash only</em>':'',r.place==='non'?'<em class="fl red">Pas sur place</em>':'',livOf(r).length?'<em class="fl">Livraison</em>':''].join('');
  const txt=[...av].sort((x,y)=>(!!y.txt)-(!!x.txt)).slice(0,2).map(a=>`<q>${a.txt?esc(String(a.txt).slice(0,110))+(String(a.txt).length>110?'…':''):'A juste mis une note'}<cite>— ${esc(dispName(a))}${noteNum(a.note)!=null?' · '+esc(String(noteNum(a.note)).replace('.',','))+'/10':''}${phOf(a).length?` · <button type="button" class="phmini" data-ph="${esc(r.id)}" data-pn="${esc(a.nom)}">photo</button>`:''}</cite></q>`).join('');
  return `<div class="mpop"><div class="mtop"><b>${esc(r.nom)}</b><span class="mnote${g==null?' nn':''}">${g!=null?esc(String(g).replace('.',','))+'<small>/10</small>':nn+'/'+MIN_NOTES+'<small> avis</small>'}</span></div>
  <span class="msub">${esc(comName(p.cp))}${r.prix?' · '+esc(r.prix)+' €':''}${d!=null?' · '+esc(kmTxt(d)):''}${o===true?' · <i class="on">Ouvert</i>':o===false?' · <i class="off">Fermé</i>':''}</span>
  ${cats||flags?`<div class="mtags">${cats}${flags}</div>`:''}${txt?`<div class="mav">${txt}</div>`:''}
  <div class="mbtn"><button type="button" class="go" data-mapgo="${esc(r.id)}" data-k="${p.k}">Y aller</button><button type="button" data-mapdet="${esc(r.id)}">${av.length?'Tous les avis':'Voir la fiche'}</button></div></div>`}
function mapTiles(){const night=isNight()||!!document.documentElement.dataset.tint;lmap.getContainer().classList.toggle('mapnight',night);if(ltiles)return;ltiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(lmap)}
function drawMap(){if(gUse&&gmap){drawG();return}if(!lmap)return;mapTiles();llayer.clearLayers();const b=[];let n=0;
  for(const r of shown){const g=avgOf(r),o=openNow(r),pts=mapPts(r);if(pts.length)n++;
    for(const p of pts){const lbl=g!=null?String(g).replace('.',','):'•';
      const ic=L.divIcon({className:'mkw',html:`<span class="mk${g==null&&!world?' nn':''}${o===false?' off':''}"><b>${esc(lbl)}</b></span>`,iconSize:[36,36],iconAnchor:[18,36],popupAnchor:[0,-34]});
      const m=L.marker([p.geo.lat,p.geo.lng],{icon:ic,title:r.nom,keyboard:true}).addTo(llayer);
      m.bindPopup(()=>mapPop(r,p),{maxWidth:290,minWidth:240,autoPanPadding:[20,70]});b.push([p.geo.lat,p.geo.lng])}}
  $('mapn').textContent=n+' adresse'+(n>1?'s':'');
  if(lfit){const bx=world?[]:b.filter(([la,ln])=>la>50.76&&la<50.92&&ln>4.24&&ln<4.49);if(bx.length)lmap.fitBounds(bx,{padding:[40,40],maxZoom:15});else if(b.length)lmap.fitBounds(b,{padding:[40,40],maxZoom:15});else lmap.setView([50.8466,4.3517],12);lfit=false}}
function mapIsG(){return gUse&&!!gmap}
let gUse=false;
async function openMap(){$('mapdlg').showModal();lfit=true;gfit=true;
  if(GKEY){try{await openG();return}catch(e){toast('Google Maps ne répond pas : carte de secours')}}
  await openL()}
async function openL(){gUse=false;$('gmap').hidden=true;$('map').hidden=false;try{await loadLeaflet()}catch(e){$('map').innerHTML='<p class="mapload">La carte ne charge pas. Vérifie ta connexion et réessaie.</p>';return}
  if(!lmap){$('map').innerHTML='';lmap=L.map('map',{zoomControl:true,attributionControl:true}).setView([50.8466,4.3517],12);llayer=L.layerGroup().addTo(lmap)}
  setTimeout(()=>{lmap.invalidateSize();drawMap();if(here)showMe(true);else locateMe(true)},60)}
/* ===== Google Maps (Maps JavaScript API, plafonnée à 300 ouvertures/jour côté Google) ===== */
let GM=null,gmap=null,gmk=[],giw=null,gme=null,gfit=true,gNight=null;
const G_DARK=[{elementType:'geometry',stylers:[{color:'#1d1f24'}]},{elementType:'labels.text.fill',stylers:[{color:'#9aa0aa'}]},{elementType:'labels.text.stroke',stylers:[{color:'#16181c'}]},{featureType:'road',elementType:'geometry',stylers:[{color:'#2c2f36'}]},{featureType:'road.highway',elementType:'geometry',stylers:[{color:'#3c3f47'}]},{featureType:'water',elementType:'geometry',stylers:[{color:'#0e1626'}]},{featureType:'poi',stylers:[{visibility:'off'}]},{featureType:'transit',stylers:[{visibility:'simplified'}]},{featureType:'landscape.man_made',elementType:'geometry',stylers:[{color:'#23262c'}]}];
const G_LIGHT=[{featureType:'poi',stylers:[{visibility:'off'}]}];
function loadG(){if(window.google&&google.maps&&google.maps.Map)return Promise.resolve();if(GM)return GM;GM=new Promise((ok,ko)=>{window.__gmInit=()=>ok();window.gm_authFailure=()=>{GM=null;toast('Google Maps ne répond pas : carte de secours');openL()};const s=document.createElement('script');s.src='https://maps.googleapis.com/maps/api/js?key='+encodeURIComponent(GKEY)+'&v=weekly&language=fr&region=BE&callback=__gmInit';s.async=true;s.onerror=()=>{GM=null;ko()};document.head.appendChild(s);setTimeout(()=>ko(new Error('timeout')),12000)});return GM}
function gPin(g1,g2,on,grey){const id='p'+Math.random().toString(36).slice(2,7);const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="40" height="50" viewBox="0 0 40 50"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${grey?'#8a8a8a':g1}"/><stop offset="1" stop-color="${grey?'#8a8a8a':g2}"/></linearGradient></defs><path d="M20 48C20 48 3 30 3 19a17 17 0 0 1 34 0c0 11-17 29-17 29z" fill="url(#${id})" stroke="#fff" stroke-width="2.5"/></svg>`;return 'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(svg)}
async function openG(){await loadG();gUse=true;$('map').hidden=true;$('gmap').hidden=false;
  const night=isNight()||!!document.documentElement.dataset.tint;
  if(!gmap){gmap=new google.maps.Map($('gmap'),{center:{lat:50.8466,lng:4.3517},zoom:12,styles:night?G_DARK:G_LIGHT,disableDefaultUI:true,zoomControl:true,clickableIcons:false,gestureHandling:'greedy'});giw=new google.maps.InfoWindow({maxWidth:300})}
  else if(gNight!==night)gmap.setOptions({styles:night?G_DARK:G_LIGHT});gNight=night;
  setTimeout(()=>{drawMap();if(here)showMe(true);else locateMe(true)},60)}
function drawG(){gmk.forEach(m=>m.setMap(null));gmk=[];const cs=getComputedStyle(document.documentElement),g1=cs.getPropertyValue('--g1').trim(),g2=cs.getPropertyValue('--g2').trim(),on=cs.getPropertyValue('--on').trim();
  const bx=new google.maps.LatLngBounds(),bb=new google.maps.LatLngBounds();let n=0,nb=0,na=0;
  for(const r of shown){const g=avgOf(r),o=openNow(r),pts=mapPts(r);if(pts.length)n++;
    for(const p of pts){const lbl=g!=null?String(g).replace('.',','):'';const m=new google.maps.Marker({map:gmap,position:{lat:p.geo.lat,lng:p.geo.lng},title:r.nom,opacity:o===false?.65:1,icon:{url:gPin(g1,g2,on,g==null&&!world),scaledSize:new google.maps.Size(36,45),labelOrigin:new google.maps.Point(18,17)},label:lbl?{text:lbl,color:on,fontWeight:'900',fontSize:'12px',fontFamily:'Rubik, system-ui, sans-serif'}:null});
      m.addListener('click',()=>{giw.setContent(mapPop(r,p));giw.open({map:gmap,anchor:m})});gmk.push(m);na++;bx.extend(m.getPosition());const la=p.geo.lat,ln=p.geo.lng;if(!world&&la>50.76&&la<50.92&&ln>4.24&&ln<4.49){bb.extend(m.getPosition());nb++}}}
  $('mapn').textContent=n+' adresse'+(n>1?'s':'');
  if(gfit){if(nb)gmap.fitBounds(bb,40);else if(na)gmap.fitBounds(bx,40);gfit=false}}
function showMe(pan){if(gUse&&gmap&&here){const pos={lat:here.lat,lng:here.lng};if(gme)gme.setPosition(pos);else gme=new google.maps.Marker({map:gmap,position:pos,clickable:false,zIndex:9999,icon:{path:google.maps.SymbolPath.CIRCLE,scale:9,fillColor:'#2f80ff',fillOpacity:1,strokeColor:'#fff',strokeWeight:3}});if(pan){gmap.setCenter(pos);if(gmap.getZoom()<14)gmap.setZoom(14)}return}if(!lmap||!here)return;if(lme)lme.setLatLng([here.lat,here.lng]);else lme=L.marker([here.lat,here.lng],{icon:L.divIcon({className:'mkw',html:'<span class="meDot"></span>',iconSize:[22,22],iconAnchor:[11,11]}),keyboard:false,interactive:false,zIndexOffset:1000}).addTo(lmap);if(pan)lmap.setView([here.lat,here.lng],Math.max(lmap.getZoom(),14))}
$('mapbtn').addEventListener('click',openMap);
$('world').addEventListener('click',()=>setWorld(!world));$('wback').addEventListener('click',()=>setWorld(false));$('mapfab').addEventListener('click',openMap);
$('mapx').addEventListener('click',()=>$('mapdlg').close());
$('mapdlg').addEventListener('click',e=>{const bt=e.target.closest('[data-mapdet]');if(bt)openDet(rows.find(x=>x.id===bt.dataset.mapdet));const gb=e.target.closest('[data-mapgo]');if(gb)openGo(rows.find(x=>x.id===gb.dataset.mapgo),+gb.dataset.k||0)});
$('mapdlg').addEventListener('cancel',()=>{});
function locateMe(quiet){if(!navigator.geolocation){if(!quiet)toast('Ton téléphone ne donne pas ta position');return}if(!quiet)toast('On cherche où t’es…');navigator.geolocation.getCurrentPosition(p=>{here={lat:p.coords.latitude,lng:p.coords.longitude};showMe(true);draw()},()=>{if(!quiet)toast('Position refusée. Autorise la localisation pour HFARAA.')},{enableHighAccuracy:true,timeout:10000,maximumAge:60000})}
$('mapme').addEventListener('click',()=>locateMe(false));
if('serviceWorker' in navigator&&location.protocol==='https:'){navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.r)goRep(e.data.r,e.data.m)})}
const pr=new URLSearchParams(location.search).get('r'),pm=new URLSearchParams(location.search).get('m');
$('minebtn').addEventListener('click',()=>{mine=!mine;if(mine)disc=false;drawCats();draw()});
$('discbtn').addEventListener('click',()=>{disc=!disc;if(disc)mine=false;drawCats();draw()});
$('a_close').addEventListener('click',()=>$('acct').close());
$('a_inst').addEventListener('click',()=>{$('acct').close();openInstall()});
$('a_mine').addEventListener('click',()=>{mine=true;disc=false;$('acct').close();drawCats();draw();scrollTo({top:0,behavior:'smooth'})});
$('a_ok').addEventListener('click',async()=>{$('a_err').textContent='';const t=$('a_nom').value.trim();if(!t){$('a_err').textContent='Écris ton blaze.';return}const n=await checkName(t,'a_nom',$('a_err'));if(!n)return;await login(n);$('acct').close();toast('Tu es maintenant '+myName())});
drawMe();
if(!myName())$('hello').showModal();
for(const d of ['install','acct'])$(d).addEventListener('click',e=>{if(e.target.id===d)$(d).close()});
$('goclose').addEventListener('click',()=>$('go').close());
$('go').addEventListener('click',e=>{if(e.target.id==='go')$('go').close()});
{const c=$('cats'),w=$('catw');
  const edge=()=>{w.classList.toggle('cl',c.scrollLeft>4);w.classList.toggle('cr',c.scrollLeft+c.clientWidth<c.scrollWidth-4)};
  c.addEventListener('scroll',edge,{passive:true});new ResizeObserver(edge).observe(c);new MutationObserver(edge).observe(c,{childList:true});
  $('cprev').onclick=()=>c.scrollBy({left:-c.clientWidth*.7,behavior:'smooth'});$('cnext').onclick=()=>c.scrollBy({left:c.clientWidth*.7,behavior:'smooth'});
  c.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&c.scrollWidth>c.clientWidth){c.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
  let sx=0,sl=0,down=false,moved=false;
  c.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;moved=false;sx=e.clientX;sl=c.scrollLeft});
  addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>5){moved=true;c.classList.add('drag')}if(moved)c.scrollLeft=sl-dx});
  addEventListener('pointerup',()=>{if(!down)return;down=false;setTimeout(()=>c.classList.remove('drag'),0)});
  c.addEventListener('click',e=>{if(moved){e.stopImmediatePropagation();e.preventDefault();moved=false}},true);
}
$('cats').addEventListener('click',e=>{if(e.target.closest('#catmore')){$('catdlg').showModal();return}const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;drawCats();draw()});
['q','com','amb'].forEach(i=>$(i).addEventListener('input',draw));
$('com').addEventListener('input',()=>{if(world){$('wcity').value='';drawCities();draw()}});$('wcity').addEventListener('input',draw);
$('f_pays').addEventListener('change',fillVilles);
let lastSort='note';$('sort').addEventListener('input',()=>{const s=$('sort').value;if(s!=='near'){lastSort=s;draw();return}
  if(here){draw();return}if(!navigator.geolocation){toast('Ton téléphone ne donne pas ta position');$('sort').value=lastSort;return}
  toast('On cherche où t’es…');navigator.geolocation.getCurrentPosition(p=>{here={lat:p.coords.latitude,lng:p.coords.longitude};toast('Trié du plus proche au plus loin');draw()},()=>{toast('Position refusée. Autorise la localisation pour HFARAA.');$('sort').value=lastSort;draw()},{enableHighAccuracy:false,timeout:10000,maximumAge:300000})});
$('fhcopy').addEventListener('click',()=>{const a=[...document.querySelectorAll('#fh input')];a.forEach(x=>x.value=a[0].value)});
$('openf').addEventListener('click',()=>{openf=!openf;$('openf').querySelector('button').setAttribute('aria-pressed',openf);draw()});
setInterval(()=>{if(!document.hidden)draw()},60000);
$('list').addEventListener('click',e=>{if(!e.target.closest('[data-go],[data-rate],[data-e],[data-ph],a,#reset,#add2')){const dt=e.target.closest('[data-det]');if(dt){openDet(rows.find(r=>r.id===dt.dataset.det));return}}const g=e.target.closest('[data-go]');if(g)openGo(rows.find(r=>r.id===g.dataset.go));const av_=e.target.closest('[data-avis]');if(av_)openAvis(rows.find(r=>r.id===av_.dataset.avis));const rt=e.target.closest('[data-rate]');if(rt)openRate(rows.find(r=>r.id===rt.dataset.rate));const b=e.target.closest('[data-e]');if(b)openForm(rows.find(r=>r.id===b.dataset.e));if(e.target.id==='reset'){cat='';$('q').value='';$('com').value='';$('amb').value='';lfs='';drawLivf();openf=false;$('openf').querySelector('button').setAttribute('aria-pressed','false');pay='';document.querySelectorAll('[data-pay]').forEach(b=>b.setAttribute('aria-pressed','false'));drawCats();draw()}if(e.target.id==='add2')openForm()});
$('f_adr').addEventListener('input',()=>{const m=$('f_adr').value.match(/\b([1-9]\d{3})\b/);if(m&&!$('f_cp').dataset.touched)$('f_cp').value=m[1]});
$('f_cp').addEventListener('input',()=>{$('f_cp').dataset.touched=$('f_cp').value?'1':''});
$('fmain').addEventListener('click',e=>{const b=e.target.closest('[data-fm]');if(!b)return;fmain=fmain===b.dataset.fm?'':b.dataset.fm;drawFcats()});
async function addCat(){
  const n=$('nc_in').value.trim().replace(/\s+/g,' ').slice(0,24);if(!n){$('nc_in').focus();return}
  const ex=ALL.find(c=>same(c.n,n));if(ex){fsel.add(ex.id);fsel.delete('autre');$('nc_in').value='';drawFcats();return}
  const id='c-'+slug(n),col=PAL[[...id].reduce((h,ch)=>h+ch.charCodeAt(0),0)%PAL.length],d={n,c:col,par:myName()||'',ts:Date.now()};
  custom.push({id,...d});rebuild();fsel.add(id);fsel.delete('autre');$('nc_in').value='';drawFcats();drawCats();
  try{if(db)await db.doc('cats/'+id).set(d);toast('Nouveau type « '+n+' » ajouté pour tout le monde')}catch(e){toast('Le type n’a pas pu être enregistré')}
}
$('nc_add').addEventListener('click',addCat);
$('nc_in').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();addCat()}});
function drawFliv(){$('fliv').innerHTML=LIV.map(p=>`<button type="button" data-lv="${p.id}" aria-pressed="${fliv.has(p.id)}" style="${fliv.has(p.id)?'background:'+p.c+';color:'+p.t+';border-color:transparent':''}">${p.n}</button>`).join('')}
drawLivf();
$('payf').addEventListener('click',e=>{const b=e.target.closest('[data-pay]');if(!b)return;pay=pay===b.dataset.pay?'':b.dataset.pay;document.querySelectorAll('[data-pay]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.pay===pay));draw()});
$('livf').addEventListener('click',e=>{const b=e.target.closest('[data-lf]');if(!b)return;lfs=lfs===b.dataset.lf?'':b.dataset.lf;drawLivf();draw()});
$('fliv').addEventListener('click',e=>{const b=e.target.closest('[data-lv]');if(!b)return;const k=b.dataset.lv;fliv.has(k)?fliv.delete(k):fliv.add(k);drawFliv()});
$('fcats').addEventListener('click',e=>{const b=e.target.closest('[data-fc]');if(!b)return;const c=b.dataset.fc;fsel.has(c)?fsel.delete(c):fsel.add(c);drawFcats();if(fsel.size)$('fcats').classList.remove('bad')});
$('add').addEventListener('click',()=>openForm());
$('fab').addEventListener('click',()=>openForm());
$('addtr').addEventListener('click',()=>{if(editing&&!isAdmin()){const t=trow(myName(),'');t.querySelector('.tn').readOnly=true;$('addtr').hidden=true;t.querySelector('.tv').focus()}else trow('','').querySelector('.tn').focus()});
$('addadr').addEventListener('click',()=>xrow('').querySelector('.xa').focus());
function openF(o){$('sels').classList.toggle('open',o);$('fback').hidden=!o;document.body.classList.toggle('fopen',o);$('ftog').setAttribute('aria-expanded',o)}
$('ftog').addEventListener('click',()=>openF(!$('sels').classList.contains('open')));
['fclose','fback','fapply'].forEach(i=>$(i).addEventListener('click',()=>openF(false)));
$('fclear').addEventListener('click',()=>{$('com').value='';$('wcity').value='';$('amb').value='';$('sort').value=world?'new':'note';pay='';document.querySelectorAll('[data-pay]').forEach(b=>b.setAttribute('aria-pressed','false'));lfs='';drawLivf();openf=false;$('openf').querySelector('button').setAttribute('aria-pressed','false');draw()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('sels').classList.contains('open'))openF(false)});
$('cancel').addEventListener('click',()=>$('dlg').close());
$('f').addEventListener('submit',save);
$('del').addEventListener('click',async()=>{
  if($('del').dataset.sure!=='1'){$('del').dataset.sure='1';$('del').textContent='Sûr ? Re-clique';setTimeout(()=>{$('del').dataset.sure='';$('del').textContent='Supprimer'},3000);return}
  try{await db.doc((world?'monde/':'restos/')+editing).delete();$('dlg').close();toast('Supprimé')}catch(err){$('err').textContent='Suppression refusée.'}
  $('del').dataset.sure='';$('del').textContent='Supprimer';
});

addEventListener('claude:export',e=>e.detail.setRows('#list',rows.map(r=>({Nom:r.nom,Types:(r.cats||[]).map(c=>CM[c]?.n).join(', '),'Main event':CM[r.main]?.n||'',Adresse:allAdr(r).map(x=>x.adresse).join(' | '),Commune:comName(r.cp),Prix:r.prix,Note:avgOf(r),'Testé par':avisOf(r).map(a=>a.nom+(a.note!=null?' ('+a.note+')':'')).join(', '),Cash:r.cash,Menu:r.menu,Avis:r.commentaire,Ambiance:r.amb,Livraison:livOf(r).map(p=>p.n).join(', '),Recommandé:r.reco}))));

// Hors de Claude (ex. GitHub Pages ou fichier ouvert en local) : petite base de remplacement
// qui imite l'API db de Claude (collection().onSnapshot, doc().set/update/delete) avec localStorage.
// Base partagée Firebase Realtime Database, par son API REST, sans librairie.
// Les modifications des autres arrivent en direct par EventSource (flux SSE de Firebase).
function firebaseDb(url){
  const root=url.replace(/\/+$/,''),cols={};
  const col=name=>{if(cols[name])return cols[name];
    const c={subs:[],cache:{},live:false,started:false,base:root+'/'+name};
    c.snap=()=>({docs:Object.keys(c.cache||{}).map(id=>({id,data:()=>c.cache[id]}))});
    c.load=async()=>{const r=await fetch(c.base+'.json');if(!r.ok)throw new Error('HTTP '+r.status);c.cache=(await r.json())||{};c.subs.forEach(f=>f(c.snap()))};
    c.start=()=>{if(c.started)return;c.started=true;
      try{const es=new EventSource(c.base+'.json');const on=()=>{c.live=true;c.load().catch(()=>{})};es.addEventListener('put',on);es.addEventListener('patch',on);es.onerror=()=>{c.live=false}}catch(e){}
      setInterval(()=>{if(!c.live)c.load().catch(()=>{})},20000);
      addEventListener('visibilitychange',()=>{if(!document.hidden)c.load().catch(()=>{})})};
    return cols[name]=c};
  const call=async(path,method,body)=>{const [name,id]=path.split('/');const r=await fetch(root+'/'+name+'/'+encodeURIComponent(id)+'.json',{method,headers:{'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body)});if(!r.ok)throw new Error('HTTP '+r.status);if(cols[name])await cols[name].load()};
  // Écriture protégée : relit avec ETag, applique fn, écrit avec if-match ; recommence si quelqu'un a écrit entre-temps
  const tx=async(path,fn)=>{const u=root+'/'+path.split('/').map(encodeURIComponent).join('/')+'.json';let r=await fetch(u,{headers:{'X-Firebase-ETag':'true'}});if(!r.ok)throw new Error('HTTP '+r.status);let tag=r.headers.get('ETag'),cur=await r.json();
    for(let k=0;k<6;k++){const nv=fn(cur);const w=await fetch(u,{method:'PUT',headers:{'Content-Type':'application/json','if-match':tag},body:JSON.stringify(nv)});if(w.ok){const done=cols[path.split('/')[0]];if(done)done.load().catch(()=>{});return nv}if(w.status!==412)throw new Error('HTTP '+w.status);tag=w.headers.get('ETag');cur=await w.json()}throw new Error('conflit')};
  return{
    tx,
    collection:name=>({onSnapshot:(f,err)=>{const c=col(name);c.subs.push(f);c.load().catch(e=>err&&err(e));c.start();return()=>{}}}),
    doc:path=>({set:d=>call(path,'PUT',d),update:d=>call(path,'PATCH',d),delete:()=>call(path,'DELETE'),get:async()=>{const [n,id]=path.split('/');const r=await fetch(root+'/'+n+'/'+encodeURIComponent(id)+'.json');if(!r.ok)throw new Error('HTTP '+r.status);return await r.json()}})
  };
}
function localDb(){
  const key=n=>'hfaraa-local-'+n,subs={};
  const read=n=>{try{return JSON.parse(localStorage.getItem(key(n))||'{}')}catch(e){return{}}};
  const write=(n,o)=>{try{localStorage.setItem(key(n),JSON.stringify(o))}catch(e){}(subs[n]||[]).forEach(f=>f(snap(n)))};
  const snap=n=>{const o=read(n);return{docs:Object.keys(o).map(id=>({id,data:()=>o[id]}))}};
  return{
    tx:async(path,fn)=>{const [n,id,sub]=path.split('/');const o=read(n);if(!o[id])throw new Error('absent');const cur=sub?o[id][sub]:o[id];const nv=fn(cur);if(sub)o[id][sub]=nv;else o[id]=nv;write(n,o);return nv},
    collection:n=>({onSnapshot:(f)=>{(subs[n]=subs[n]||[]).push(f);setTimeout(()=>f(snap(n)),0);return()=>{}}}),
    doc:path=>{const [n,id]=path.split('/');return{
      set:async d=>{const o=read(n);o[id]=d;write(n,o)},
      update:async d=>{const o=read(n);if(!o[id])throw new Error('absent');o[id]={...o[id],...d};write(n,o)},
      delete:async()=>{const o=read(n);delete o[id];write(n,o)},
      get:async()=>read(n)[id]||null
    }}
  };
}
const timer=setTimeout(()=>{if(!rows.length)$('info').textContent='Les adresses mettent du temps à charger… vérifie ta connexion.'},10000);
(async()=>{
  try{db=window.claude?await window.claude.use('db'):null}catch(e){db=null}
  const FB=(window.HFARAA_CONFIG||{}).firebaseUrl||'';
  if(!db&&!window.claude){if(FB)db=firebaseDb(FB);else{db=localDb();toast('Mode local : les adresses restent sur cet appareil')}}
  if(!db){clearTimeout(timer);$('info').textContent='Ouvre cette page connecté à Claude pour voir les adresses.';return}
  db.collection('cats').onSnapshot(s=>{custom=s.docs.map(d=>{const x=d.data()||{};return{id:d.id,n:String(x.n||'').slice(0,24),c:/^#[0-9a-f]{6}$/i.test(x.c)?x.c:'#57534e'}}).filter(c=>c.n&&!CATS.some(b=>b.id===c.id)).sort((a,b)=>a.n.localeCompare(b.n,'fr'));rebuild();drawCats();draw();if($('dlg').open)drawFcats()},()=>{});
  db.collection('reps').onSnapshot(s=>onReps(s.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x&&x.r&&x.to&&x.par&&x.txt).map(x=>({...x,txt:String(x.txt).slice(0,300),ts:+x.ts||0}))),()=>{});
  db.collection('users').onSnapshot(s=>{users=s.docs.map(d=>({id:d.id,...d.data()})).filter(u=>u&&u.nom);{const me=myName(),c=me&&canon(me);if(c&&c!==me){setMyName(c);drawMe();draw()}}drawUsers()},()=>{});
  try{if(localStorage.getItem('hfaraa-zone')==='monde')setWorld(true,true)}catch(e){}
  db.collection('monde').onSnapshot(s=>{wRows=s.docs.map(d=>({id:d.id,...d.data()})).filter(r=>r&&r.nom);if(world){rows=wRows;drawCats();draw();if(lmap||gmap)drawMap()}});
  db.collection('restos').onSnapshot(s=>{clearTimeout(timer);bxRows=s.docs.map(d=>({id:d.id,...d.data()}));if(!world)rows=bxRows;drawCats();draw();drawUsers();drawBell();if(pr&&!openDet.done){const r=rows.find(x=>x.id===pr);if(r){openDet.done=1;goRep(pr,pm)}}if($('det').open){const r=rows.find(x=>x.id===detId);if(r)openDet(r)}},()=>{clearTimeout(timer);$('info').textContent='Impossible de charger les adresses.'});
})();
})();
