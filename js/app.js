{
// ---------- Réglages : à changer ici ----------
/* Les QR codes prennent tout seuls l'adresse où le site est hébergé */
const SITE=/^https?:$/.test(location.protocol)&&!/claude|localhost|127\.0\.0\.1/.test(location.hostname)?location.origin+location.pathname:'https://chahdnadiri-code.github.io/tasty-benna/';
const WA='212662661758', OUVRE=9, FERME=22, TABLES=30;
const CARTE=[
['Petit déjeuner','Des formules complètes, boisson chaude comprise',[["L'Express",'Boisson chaude, viennoiserie',30],['Le Quotidien',"Boisson chaude, jus d'orange, omelette (gourmande + 8 DH), huile d'olive, pain, olives",45],['Le Beldi',"Boisson chaude, jus d'orange, msmen et harcha, soupe belboula, beurre, confiture, pain",55],['Le Benna',"Boisson chaude, jus d'orange, omelette au khlii, msmen et harcha, soupe belboula, beurre, confiture, huile d'olive",70]]],
['Plats du jour','Mercredi, vendredi et samedi',[['Rfissa petite','Le mercredi',45],['Rfissa moyenne','Le mercredi',70],['Rfissa grande','Le mercredi',90],['Couscous légumes et poulet, petit','Le vendredi',50],['Couscous légumes et poulet, moyen','Le vendredi',80],['Couscous légumes et poulet, grand','Le vendredi',150],['Couscous légumes et viande, petit','Le vendredi',65],['Couscous légumes et viande, moyen','Le vendredi',95],['Couscous légumes et viande, grand','Le vendredi',175],['Hargma, pois chiche et raisin sec','Le samedi',60]]],
['Entrées froides','',[['Salade niçoise','Laitue, pomme de terre, betterave, concombre, carottes, riz, maïs, thon, œuf',45],['Salade marocaine','Tomate, oignon, olives',25],['Salade César','Laitue, toast grillé, fromage, maïs, tomate, poulet',55],['Salade avocat poulet','Laitue, tomate, avocat, poulet, maïs',60],['Salade avocat crevettes','Laitue, tomate, avocat, crevettes, maïs',70],['Salade hawaïenne','Riz, ananas, fromage, maïs, fruits secs',65],['Salade Benna','Laitue, fruits, légumes, poulet, crevettes, maïs, thon, œuf',75]]],
['Entrées chaudes','',[['Mkila aux crevettes','',60],['Mkila aux moules','',50],['Soupe harira complète','',25],['Soupe harira simple','',18],['Soupe aux fruits de mer','',35],['Soupe aux légumes','',25],['Zaalouk','',10],['Taktouka','',10],['Loubia','',10],['Carottes marinées','',10]]],
['Plats','',[['Émincé de poulet','Légumes sautés et riz',65],['Émincé de bœuf','Légumes sautés et riz',85],['Cuisses de poulet panées','Pâtes sauce champignons, frites',65],['Escalope de poulet','Légumes sautés et riz',75],['Roulé royal','Pommes de terre, légumes sautés et riz',100],['Plat shawarma','Salade du chef et riz ou frites',55],['Paella aux fruits de mer','',90]]],
['Brochettes','Avec légumes sautés et riz',[['Brochettes poulet','',65],['Brochettes viande hachée','',70],['Brochettes mixtes','',100]]],
['Tajines','',[['Tajine ¼ poulet avec daghmira','',65],['Tajine kefta à la sauce tomate','',85],['Tajine viande aux pruneaux','',85]]],
['Pizzas','Medium ou large',[['Pizza Margherita','Sauce tomate, fromage, mozzarella',[35,45]],['Pizza Végétarienne','Aubergine, courgette, poivron, champignons, mozzarella',[40,50]],['Pizza Pepperoni','Sauce tomate, fromage, pepperoni, mozzarella',[60,75]],['Pizza Quatre saisons','Poulet, viande hachée, crevettes, calamars, dinde fumée, mozzarella',[65,80]],['Pizza Fruits de mer','Crevettes, calamars, champignons, sauce tomate, mozzarella',[65,80]],['Pizza Viande hachée','Viande hachée, tomate, mozzarella',[70,80]],['Pizza Thon','Sauce tomate, oignon, thon, mozzarella',[50,65]],['Pizza au poulet','Sauce tomate, poulet, mozzarella',[60,70]]]],
['Pâtes','',[['Carbonara','Dinde fumée, sauce blanche',50],['Bolognaise','Viande hachée, sauce tomate',50],['Chicken parmigiana','Poulet, sauce champignons',50],['Pâtes fruits de mer','Crevettes, calamars, champignons, sauce rose',55]]],
['Rôtisserie','Avec riz et frites',[['¼ poulet rôti','',50],['½ poulet rôti','',90],['Poulet entier rôti','',180]]],
['Shawarma poulet','',[['Petit shawarma','Avec frites',25],['Grand shawarma','Avec frites',35],['Shawarma simple','Sans frites',20]]],
['Sandwichs','Avec frites',[['Sandwich poulet','',45],['Sandwich viande hachée','',55],['Sandwich mixte','',50],['Sandwich crispy','',45],['Sandwich au thon','',35]]],
['Tacos','Avec frites',[['Tacos poulet','',45],['Tacos viande hachée','',55],['Tacos mixte','',50],['Tacos crispy','',45]]],
['Burgers','Avec frites',[['Chicken burger','',45],['Cheeseburger','',50],['Egg burger','',50],['King burger','Bœuf et poulet',65]]],
['Pasticcios','Avec pâtes ou frites',[['Pasticcio poulet','',45],['Pasticcio crispy','',50],['Pasticcio viande hachée','',55],['Pasticcio mixte','',60],['Pasticcio poulet shawarma','',40]]],
['Boissons chaudes','',[['Thé à la menthe','',12],['Verveine','',12],['Verveine au lait','',18],['Café espresso','',15],['Café noir','',15],['Cappuccino','',25],['Café royal','',15],['Café allongé','',17],['Café léger','',15],['Café italiano','',15],['Café nes-nes','',18],['Crème tirée','',20],['Café crème','',20],['Mousse blanche','',15],['Chocolat chaud','',20]]],
['Jus et zaazaa','',[["Jus d'orange",'',20],['Jus de citron','',20],['Jus de citron et gingembre','',25],['Jus de banane','',30],['Jus de pomme','',30],["Jus d'avocat",'',35],['Jus de mangue','',35],['Jus fruits de saison','',35],['Zaazaa normal','',45],['Zaazaa spécial','',60]]],
['Eaux','',[['Eau minérale 50 cl','',7],['Eau minérale 1,5 L','',13],['Oulmès 0,25 L','Bouteille en verre',11],['Oulmès 0,50 L','Bouteille en plastique',10]]]];
const PROG=[
['Ramadan','À partir du 8 février 2027 environ','Ftour du Ramadan','La table se prépare avant le maghrib : harira, msmen, harcha, jus et thé à la menthe. Date selon la lune. Formule et prix donnés à la réservation.','Ftour|2027-02-10|18:30|Table du salon','Réserver un ftour'],
['Matchs','Printemps 2027','Maroc, fin des éliminatoires de la CAN','Les deux dernières journées du groupe A. Dates et horaires affichés ici dès leur annonce.','Match|||Face à l\'écran 1','Garder ma place'],
['Matchs','19 juin au 17 juillet 2027','Coupe d\'Afrique des nations','Tout le tournoi sur deux écrans, de l\'ouverture à la finale.','Match|2027-06-19|20:00|Face à l\'écran 1','Réserver un match'],
['Privé','Toute l\'année','Anniversaires et tables de groupe','Dites-nous combien vous serez et ce qu\'il faut prévoir. Le gâteau, on s\'en occupe ensemble.','Anniversaire|||Table du salon','Préparer ma soirée'],
['Matchs','Été 2030','Coupe du monde au Maroc','Avec l\'Espagne et le Portugal. Chez Tasty Benna, on compte déjà les jours.','','']];
const OCC=['Repas','Match','Ftour','Anniversaire'], PL=["Face à l'écran 1","Face à l'écran 2",'Table du salon','Comptoir côté vitre','Terrasse','Peu importe'];

const $=i=>document.getElementById(i), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const jour=s=>{const[a,m,j]=s.split('-');return new Date(a,m-1,j).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})};
const IT={};CARTE.forEach(([c,,l],i)=>l.forEach(([n,d,p],k)=>[].concat(p).forEach((x,z)=>IT[`${i}-${k}-${z}`]={n:n+(Array.isArray(p)?[' medium',' large'][z]:''),p:x,c})));
const id=n=>Object.keys(IT).find(k=>IT[k].n===n);
const dem=new Date();dem.setDate(dem.getDate()+1);
let S={panier:{},table:1,mode:'À emporter',occ:'Repas',date:iso(dem),heure:'20:00',nb:2,place:'Peu importe',nom:'',tel:'',note:'',prono:null,sc:[2,0],joint:false,aTable:false,ref:'TB-'+Math.random().toString(36).slice(2,6).toUpperCase()};
const garde=()=>{try{localStorage.setItem('benna-panier',JSON.stringify(S.panier))}catch(e){}self.claude?.hot?.snapshot?.(()=>S)};

// ---------- Plats servis un seul jour ----------
const JOURS=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
const maroc=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Casablanca',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return{date:`${p.year}-${p.month}-${p.day}`,min:+p.hour*60+ +p.minute}};
const jourDe=s=>{const[y,m,d]=s.split('-');return new Date(y,m-1,d).getDay()};
const seulJour=k=>{const[i,j]=k.split('-'),m=CARTE[i][0]==='Plats du jour'&&CARTE[i][2][j][1].match(/^Le (\w+)$/);return m?JOURS.indexOf(m[1]):-1};
const servi=k=>{const j=seulJour(k);return j<0||j===jourDe(maroc().date)};

// ---------- Navigation ----------
const VUES=['accueil','menu','matchs','reserver','infos','tables']; // #tables : QR codes, réservé à l'équipe, sans lien public
function route(){let h=location.hash.slice(1);const t=h.match(/^table-(\d+)$/);
  if(t){h='menu';if(+t[1]>=1&&+t[1]<=TABLES){S.table=+t[1];S.aTable=true;S.mode='Sur place';tables();peint()}}
  if(!VUES.includes(h))h='accueil';
  $$('.vue').forEach(v=>v.hidden=v.dataset.v!==h);
  $$('header nav a,.bas a').forEach(a=>a.getAttribute('href')==='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $('tb').hidden=!S.aTable;$('tb').textContent=`Vous êtes à la table ${S.table}. Composez, envoyez sur WhatsApp, on vous sert.`;
  if($('dlg').open)$('dlg').close();scrollTo(0,0);barre();pose()}
const calme=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
addEventListener('hashchange',()=>document.startViewTransition&&!document.hidden&&!calme()?document.startViewTransition(route).ready.catch(()=>{}):route());
/* Carte : la catégorie lue s'allume toute seule */
{const io=new IntersectionObserver(e=>e.forEach(x=>{if(!x.isIntersecting)return;const i=x.target.id.slice(1);$$('#cats .chip').forEach(b=>{const o=b.dataset.c===i;b.setAttribute('aria-pressed',o);if(o)$('cats').scrollTo({left:b.offsetLeft-$('cats').offsetLeft-20,behavior:calme()?'auto':'smooth'})})}),{rootMargin:'-130px 0px -70% 0px'});
const voir=()=>{io.disconnect();$$('.cat[id]').forEach(c=>io.observe(c))};voir();new MutationObserver(voir).observe($('carte'),{childList:true})}
/* Récit de la journée : une étape par cinquième de défilement */
{const r=$('recit'),V=$$('.vues img'),P=$$('.pas1'),F=$$('.fil i');let k=0,att=0;
const suit=()=>{att=0;if(r.offsetParent===null)return;const b=r.getBoundingClientRect(),t=Math.min(.999,Math.max(0,-(b.top-60)/(b.height-innerHeight+60))),n=Math.floor(t*V.length);if(n===k)return;k=n;[V,P,F].forEach(l=>l.forEach((e,i)=>e.classList.toggle('on',i===n)))};
addEventListener('scroll',()=>{att||=requestAnimationFrame(suit)},{passive:true});addEventListener('resize',suit)}

// ---------- Accueil ----------
function etat(){const h=maroc().min/60,o=h>=OUVRE&&h<FERME;
  $('etat').className='etat'+(o?' on':'');$('etat').lastElementChild.textContent=o?`Ouvert maintenant, jusqu'à ${FERME} h`:`Fermé pour le moment, ouvert de ${OUVRE} h à ${FERME} h`}
const J=jourDe(maroc().date);
$('sem').innerHTML=[[3,'Mercredi','Rfissa',[['Petite',45],['Moyenne',70],['Grande',90]]],[5,'Vendredi','Couscous légumes et poulet',[['Petit',50],['Moyen',80],['Grand',150]]],[5,'Vendredi','Couscous légumes et viande',[['Petit',65],['Moyen',95],['Grand',175]]],[6,'Samedi','Hargma, pois chiche et raisin sec',[['Portion',60]]]].map(([d,j,n,t])=>`<article class="${d===J?'today':''}"><small>${d===J?"Aujourd'hui":d===(J+1)%7?'Demain, '+j.toLowerCase():j}</small><h3>${n}</h3><div class="tailles">${t.map(([a,b])=>`<span><b>${b} DH</b>${a}</span>`).join('')}</div></article>`).join('');
$('ditJour').textContent=[3,5,6].includes(J)?"C'est aujourd'hui. Pensez à réserver votre part.":"Réservez votre part à l'avance, ça part vite.";
// Mosaïque : [fichier, nom sur la carte, nom affiché, teinte tirée de la photo, cadrage], la 1re colonne commence par la grande tuile
const MOS=[[['g','timbale','Salade avocat crevettes','','#eceedd','50% 50%'],['','pizza','Pizza Fruits de mer medium','Pizza fruits de mer','#f3e4cf','72% 70%'],['','gratin','Pasticcio poulet','','#f4e6cd','50% 80%']],
[['','jus-saison','Jus fruits de saison','','#f3dfb4','50% 50%'],['','jus','Jus de mangue','','#f6dfcd','50% 45%'],['g','the.mp4','Thé à la menthe','','#f2e6cf','50% 92%']],
[['g','roule','Roulé royal','','#f4e3cf','52% 60%'],['','brochettes','Brochettes poulet','','#f3e0d0','50% 88%'],['','salade','Salade Benna','','#eeecd8','50% 66%']]];
$('mos').innerHTML=MOS.map(c=>`<div class="col">${c.map(([g,f,n,t,k,o])=>`<article class="tu ${g}" style="--c:${k};--o:${o}"><div class="cad">${f.endsWith('mp4')?`<video src="img/${f}" poster="img/poster.jpg" muted loop playsinline preload="none" data-auto aria-label="${n}"></video>`:`<img loading="lazy" src="img/${f}.jpg" alt="${t||n}">`}</div><div class="leg"><b>${t||n}</b><span data-px="${id(n)}">${t?'dès ':''}${IT[id(n)].p} DH</span></div><button class="ajout" data-add="${id(n)}" aria-label="Ajouter ${t||n}">+</button></article>`).join('')}</div>`).join('');
$('film').play?.()?.catch?.(()=>{});
/* En-tête posé sur le film, puis plein dès qu'on descend */
const pose=()=>document.querySelector('header').classList.toggle('pose',$('scene').offsetParent!==null&&scrollY<70);addEventListener('scroll',pose,{passive:true});
if(calme())$$('video').forEach(v=>v.pause());else{const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting?x.target.play().catch(()=>{}):x.target.pause()),{rootMargin:'200px'});$$('video[data-auto]').forEach(v=>io.observe(v))}
const place=p=>{S.place=p;peint()};$$('[data-p]').forEach(b=>b.onclick=()=>place(b.dataset.p));

// ---------- Carte ----------
const nrm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/tagine/g,'tajine').replace(/couscou\b/g,'couscous').replace(/chawarma|shawerma/g,'shawarma');
$('cats').innerHTML=CARTE.map((c,i)=>`<button class="chip" data-c="${i}">${c[0]}</button>`).join('');
$('cats').onclick=e=>{const c=e.target.dataset.c;if(c==null)return;if($('cherche').value){$('cherche').value='';carte()}$('c'+c).scrollIntoView({behavior:'smooth'})};
function carte(){const q=nrm($('cherche').value.trim());
  $('carte').innerHTML=CARTE.map(([c,s,l],i)=>{const r=l.map(([n,d,p],k)=>{if(q&&!nrm(c+' '+n+' '+d).includes(q))return'';const m=z=>S.panier[`${i}-${k}-${z}`]||0;
    return`<div class="plat"><div><b>${n.replace(/^Pizza /,'')}</b>${d?`<small>${d}</small>`:''}</div>${!servi(`${i}-${k}-0`)?`<span class="px">${p} DH</span><span class="jourseul">${JOURS[seulJour(`${i}-${k}-0`)]}</span>`:Array.isArray(p)?`<div class="deux">${p.map((x,z)=>`<button class="${m(z)?'n':''}" data-add="${i}-${k}-${z}" aria-label="Ajouter ${n} ${['medium','large'][z]}">${['Medium','Large'][z]}${m(z)?' ×'+m(z):''}<br><b>${x} DH</b></button>`).join('')}</div>`:`<span class="px">${p} DH</span><button class="ajout ${m(0)?'n':''}" data-add="${i}-${k}-0" aria-label="Ajouter ${n}">${m(0)||'+'}</button>`}</div>`}).join('');
    return r?`<section class="cat" id="c${i}"><h2>${c}</h2>${s?`<p>${s}</p>`:''}<div class="lst">${r}</div></section>`:''}).join('')||'<p style="padding:40px 0">Rien à ce nom. Essayez « poulet », « avocat » ou « thé ».</p>'}
$('cherche').oninput=()=>{carte();$('vedettes').hidden=!!$('cherche').value.trim()};
const VED=[['roule','Roulé royal','52% 60%'],['timbale','Salade avocat crevettes','50% 50%'],['brochettes','Brochettes poulet','50% 88%'],['salade','Salade Benna','50% 66%'],['gratin','Pasticcio poulet','50% 80%'],['jus-saison','Jus fruits de saison','50% 50%']];
$('ved').innerHTML=VED.map(([f,n,o])=>`<article class="tu" style="--o:${o}"><div class="cad"><img loading="lazy" src="img/${f}.jpg" alt="${n}"></div><div class="leg"><b>${n}</b><span>${IT[id(n)].p} DH</span></div><button class="ajout" data-add="${id(n)}" aria-label="Ajouter ${n}">+</button></article>`).join('');
let idee=null;$('budget').oninput=e=>{$('bv').textContent=e.target.value+' DH'};
// Accords : chaque plat n'est proposé qu'avec des boissons et entrées qui vont avec. Jamais de jus d'avocat, zaazaa ou café au lait avec un plat.
const EAU=['Eau minérale 50 cl','Oulmès 0,25 L'],AGR=["Jus d'orange",'Jus de citron'],MER=/crevettes|fruits de mer|moules|paella|quatre saisons|thon/i;
function accord(k){const{n,c}=IT[k];
  if(MER.test(n))return{b:['Jus de citron','Jus de citron et gingembre',...EAU],e:['Salade marocaine'],w:'Avec les produits de la mer, du frais et du citron.'};
  if(c==='Tajines')return{b:['Thé à la menthe',...AGR,...EAU],e:['Zaalouk','Taktouka','Salade marocaine'],w:'Un repas à la marocaine, comme à la maison.'};
  if(c==='Brochettes'||c==='Rôtisserie')return{b:[...AGR,'Jus de citron et gingembre',...EAU],e:['Salade marocaine','Zaalouk','Carottes marinées'],w:'Grillades et fraîcheur, ça marche toujours.'};
  if(c==='Plats')return{b:[...AGR,'Jus de pomme',...EAU],e:['Soupe aux légumes','Salade marocaine'],w:'Un plat complet, avec de quoi se rafraîchir.'};
  if(c==='Pâtes'||c==='Pizzas')return{b:[...AGR,...EAU],e:['Salade marocaine'],w:'Simple et généreux, avec une boisson fraîche.'};
  return{b:[...AGR,'Jus de pomme',...EAU],e:[],w:c==='Pasticcios'?'Bien chaud et gratiné, avec une boisson fraîche.':'Rapide et gourmand, avec une boisson fraîche.'}}
const PRINC=['Plats','Brochettes','Tajines','Pizzas','Pâtes','Burgers','Tacos','Sandwichs','Shawarma poulet','Pasticcios','Rôtisserie'];
const dispo=k=>k&&servi(k),auHasard=l=>l[Math.random()*l.length|0];
function repas(b){const T=[];for(const p of Object.keys(IT)){if(!PRINC.includes(IT[p].c)||!dispo(p)||/ large$|entier|½/.test(IT[p].n))continue;const a=accord(p);
    for(const x of a.b.map(id).filter(dispo)){const t=IT[p].p+IT[x].p;if(t<=b)T.push({k:[p,x],t,w:a.w});for(const e of a.e.map(id).filter(dispo))if(t+IT[e].p<=b)T.push({k:[e,p,x],t:t+IT[e].p,w:a.w})}}
  const bon=T.filter(r=>r.t>=b*.7),l=bon.length?bon:T;if(!l.length)return null;
  // on tire d'abord le plat, pour varier, puis l'accord
  const pl=r=>r.k.find(k=>PRINC.includes(IT[k].c)),P=[...new Set(l.map(pl))].filter(k=>!idee||l.length<2||k!==idee.p),q=auHasard(P.length?P:[pl(l[0])]),r=auHasard(l.filter(r=>pl(r)===q));return{...r,p:q}}
$('tire').onclick=()=>{const r=repas(+$('budget').value);if(!r){$('idee').textContent='Rien dans ce budget pour le moment. Montez un peu le curseur.';$('prend').hidden=true;return}
  idee=r;$('idee').innerHTML=r.k.map((k,i)=>`<b style="font-size:19px;display:block">${i?'+ ':''}${IT[k].n} <span style="font-weight:500">${IT[k].p} DH</span></b>`).join('')+`<span style="display:block;margin-top:8px">${r.w} Total : <b>${r.t} DH</b></span>`;$('tire').textContent='Une autre idée';$('prend').hidden=false};
$('prend').onclick=()=>{idee.k.forEach(k=>S.panier[k]=(S.panier[k]||0)+1);peint()};

// ---------- Commande ----------
const lignes=()=>Object.entries(S.panier).filter(([k,q])=>q>0&&IT[k]), total=()=>lignes().reduce((a,[k,q])=>a+q*IT[k].p,0);
const texte=()=>lignes().map(([k,q])=>`• ${q} × ${IT[k].n} (${q*IT[k].p} DH)`).join('\n');
const lien=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
function barre(){const n=lignes().reduce((a,[,q])=>a+q,0);$('panier').hidden=!n||$$('.vue').some(v=>!v.hidden&&!['accueil','menu'].includes(v.dataset.v));$('pq').textContent=`${n} article${n>1?'s':''}`;$('pt').textContent=`Voir ma commande, ${total()} DH`}
document.addEventListener('click',e=>{const a=e.target.closest('[data-add],[data-q],[data-t],[data-ev],[data-s],[data-n]');if(!a)return;const d=a.dataset;
  if(d.add){if(!servi(d.add))return;S.panier[d.add]=(S.panier[d.add]||0)+1;peint()}
  else if(d.q){const[k,v]=d.q.split('|');S.panier[k]+=+v;if(S.panier[k]<1)delete S.panier[k];if(!lignes().length)$('dlg').close();peint()}
  else if(d.t){S.table=Math.min(TABLES,Math.max(1,S.table+ +d.t));tables();peint()}
  else if(d.n){S.nb=Math.min(40,Math.max(1,S.nb+ +d.n));peint()}
  else if(d.s){const[i,v]=d.s.split(',');S.sc[i]=Math.min(9,Math.max(0,S.sc[i]+ +v));if(S.prono)S.prono=S.sc.join(' à ');peint()}
  else if(d.ev){const[o,j,h,p]=d.ev.split('|');S.occ=o;if(j)S.date=j;if(h)S.heure=h;S.place=p;champs();peint();location.hash='reserver'}});
$('panier').onclick=()=>{$('ditc').textContent='';$('dlg').showModal()};$('fx').onclick=()=>$('dlg').close();$('cder').onclick=()=>{$('ditc').textContent="WhatsApp s'ouvre avec votre commande. Elle part quand vous appuyez sur Envoyer."};$('vide').onclick=()=>{S.panier={};$('dlg').close();peint()};$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
$('joindre').onclick=()=>{S.joint=true;$('dlg').close();peint()};
$('okProno').onclick=()=>{S.prono=S.sc.join(' à ');S.occ='Match';if(!/écran/.test(S.place))S.place=PL[0];peint();location.hash='reserver'};

// ---------- Matchs ----------
let F='Tout';function prog(){$('fil').innerHTML=['Tout','Matchs','Ramadan','Privé'].map(x=>`<button class="chip" aria-pressed="${x===F}">${x}</button>`).join('');$('prog').innerHTML=PROG.filter(p=>F==='Tout'||p[0]===F).map(p=>`<article><div class="dt">${p[1]}</div><div><h3>${p[2]}</h3><p class="doux">${p[3]}</p></div>${p[4]?`<button class="btn vide" data-ev="${esc(p[4])}">${p[5]}</button>`:''}</article>`).join('')}
$('fil').onclick=e=>{if(e.target.matches('button')){F=e.target.textContent;prog()}};
function cpt(){if(new Date()>=new Date(2027,5,19)){$('cpt').hidden=true;return}const r=Math.max(0,new Date(2027,5,19)-new Date())/1000;$('cpt').innerHTML=[[r/86400|0,'jours'],[r/3600%24|0,'heures'],[r/60%60|0,'min'],[r%60|0,'sec']].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}

// ---------- Réservation ----------
const CRENEAUX=Array.from({length:(FERME-OUVRE)*2-1},(_,i)=>String(OUVRE+(i>>1)).padStart(2,'0')+(i%2?':30':':00'));
const libres=d=>{const m=maroc();return d<m.date?[]:CRENEAUX.filter(h=>d>m.date||+h.slice(0,2)*60+ +h.slice(3)>=m.min+30)};
function heures(){const l=S.date?libres(S.date):CRENEAUX;if(l.length&&!l.includes(S.heure))S.heure=l.includes('20:00')?'20:00':l[0];$('heure').innerHTML=l.map(h=>`<option>${h}</option>`).join('')||'<option value="">Plus de place ce jour</option>';$('heure').value=l.length?S.heure:''}
$('date').min=maroc().date;
const telOk=()=>{const t=S.tel.replace(/[\s.()-]/g,'');return/^(0[5-8]\d{8}|(\+|00)[1-9]\d{7,13})$/.test(t)};
const champs=()=>{heures();['date','nom','tel','note'].forEach(k=>$(k).value=S[k])};
['date','heure','nom','tel','note'].forEach(k=>$(k).addEventListener('input',e=>{S[k]=e.target.value;if(k==='date')heures();peint()}));$('f').onsubmit=e=>e.preventDefault();
const rows=()=>[['Occasion',S.occ],['Date',S.date?jour(S.date):'À choisir'],['Heure',S.heure],['Personnes',S.nb],['Place',S.place],['Nom',S.nom||'À remplir'],['Téléphone',S.tel||'À remplir'],...(S.prono?[['Prono',`Maroc ${S.prono}`]]:[]),...(S.note?[['Demande',S.note]]:[]),...(S.joint&&lignes().length?[['Commande',lignes().map(([k,q])=>`${q} × ${IT[k].n}`).join(', ')],['Total commande',total()+' DH']]:[])];
const souci=()=>!S.date?['date','Choisissez une date.']:S.date<maroc().date?['date','Cette date est passée.']:!libres(S.date).includes(S.heure)?['date',"Il n'y a plus d'heure disponible ce jour-là. Choisissez une autre date."]:!S.nom.trim()?['nom','Indiquez votre nom pour la réservation.']:!telOk()?['tel','Indiquez un numéro valide, par exemple 06 12 34 56 78.']:null;
const manque=()=>souci()?.[1]||'';
const verif=e=>{heures();peint();const m=souci();$('err').textContent=m?m[1]:'';if(m){e.preventDefault();$(m[0]).focus()}return!m};
let parti='';$('wa').onclick=e=>{if(!verif(e))return;parti=S.ref;$('dit').textContent="WhatsApp s'ouvre avec le message prêt : il reste à appuyer sur Envoyer."};
const neuf=()=>{if(parti===S.ref){S.ref='TB-'+Math.random().toString(36).slice(2,6).toUpperCase();$('dit').textContent='La table est confirmée quand Tasty Benna vous répond.'}};
['f','occ','places'].forEach(i=>$(i).addEventListener(i==='f'?'input':'click',neuf,true));
$('occ').onclick=e=>{if(e.target.matches('button')){S.occ=e.target.textContent;peint()}};$('places').onclick=e=>{if(e.target.matches('button'))place(e.target.textContent)};
$('mode').onclick=e=>{if(e.target.matches('button')){S.mode=e.target.textContent;peint()}};

function peint(){const ch=(l,v)=>l.map(x=>`<button type="button" class="chip" aria-pressed="${x===v}">${x}</button>`).join('');
  $('occ').innerHTML=ch(OCC,S.occ);$('places').innerHTML=ch(PL,S.place);$('mode').innerHTML=ch(['Sur place','À emporter'],S.mode);$('tabl').hidden=S.mode!=='Sur place';
  $$('[data-p]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===S.place));$('choixP').innerHTML=`<b>${S.place==='Peu importe'?'Aucune place choisie':'Votre place : '+S.place.toLowerCase()}</b>`;
  $('nb').textContent=S.nb;$('s0').textContent=S.sc[0];$('s1').textContent=S.sc[1];$('ref').textContent=S.ref;if(!manque())$('err').textContent='';
  $('bon').innerHTML=rows().map(([a,b])=>`<dt>${a}</dt><dd>${esc(b)}</dd>`).join('');
  $('wa').href=lien(`Bonjour Tasty Benna, je souhaite réserver une table.\n\n*Bon ${S.ref}*\n`+rows().filter(r=>!/ommande/.test(r[0])).map(([a,b])=>`${a} : ${b}`).join('\n')+(S.joint&&lignes().length?`\n\n*Commande*\n${texte()}\nTotal : ${total()} DH`:'')+'\n\nMerci de me confirmer.');
  $('cder').href=lien(`Bonjour Tasty Benna, voici ma commande.\n*${S.mode==='Sur place'?'Table '+S.table:'À emporter'}*\n\n${texte()}\n\n*Total : ${total()} DH*`);
  $('lgs').innerHTML=lignes().map(([k,q])=>`<div class="lg"><span><b>${IT[k].n}</b><br>${q*IT[k].p} DH</span><span class="pas"><button data-q="${k}|-1" aria-label="Retirer un ${esc(IT[k].n)}">−</button><b>${q}</b><button data-q="${k}|1" aria-label="Ajouter un ${esc(IT[k].n)}">+</button></span></div>`).join('');$('tot').textContent=total()+' DH';
  $$('#mos .ajout,#ved .ajout').forEach(b=>{const q=S.panier[b.dataset.add]||0;b.textContent=q||'+';b.classList.toggle('n',q>0)});carte();barre();garde()}

// ---------- QR et PDF ----------
const qr=t=>{const q=qrcode(0,'M');q.addData(`${SITE}#table-${t}`);q.make();return q};
function tables(){if(typeof qrcode==='undefined'){$('tn').textContent=$('tn2').textContent=S.table;return}$('tn').textContent=$('tn2').textContent=S.table;$('nt').textContent='Table '+S.table;const q=qr(S.table),n=q.getModuleCount();let p='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))p+=`M${x} ${y}h1v1h-1z`;$('qr').innerHTML=`<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="QR code de la table ${S.table}"><path d="${p}" fill="#33251c"/></svg>`;$('tb').textContent=`Vous êtes à la table ${S.table}. Composez, envoyez sur WhatsApp, on vous sert.`}
$('essai').onclick=()=>{location.hash='table-'+S.table};
const charge=()=>window.jspdf?Promise.resolve():new Promise((o,n)=>{const s=document.createElement('script');s.src='js/jspdf.umd.min.js';s.onload=o;s.onerror=n;document.head.append(s)});
const image=()=>new Promise(o=>{const i=new Image;i.onload=()=>o(i);i.src=LOGO});
async function toile(){await Promise.all([document.fonts.load('700 60px Inter'),document.fonts.load('500 30px Inter')]).catch(()=>{});const c=document.createElement('canvas');c.width=1240;c.height=1748;const g=c.getContext('2d'),l=await image();
  return{c,g,logo(x,y,r){g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();g.drawImage(l,x-r,y-r,2*r,2*r);g.restore()},t(s,x,y,f,k,a='left'){g.font=f;g.fillStyle=k;g.textAlign=a;g.fillText(s,x,y)}}}
const H=n=>`700 ${n}px "SF Pro Display",-apple-system,Inter,"Helvetica Neue",Arial,sans-serif`,B=n=>`500 ${n}px "SF Pro Display",-apple-system,Inter,"Helvetica Neue",Arial,sans-serif`;
async function dessBon(){const{c,g,logo,t}=await toile();g.fillStyle='#f5e5c6';g.fillRect(0,0,1240,1748);g.fillStyle='#e3c89d';g.fillRect(0,0,1240,390);logo(225,195,145);t('Tasty Benna',420,110,B(38),'#5f4f41');t('Bon de réservation',420,185,H(74),'#33251c');t(S.ref,420,265,B(40),'#7c390f');
  let y=490;for(const[a,b]of rows()){g.font=B(35);const m=String(b).split(/\s+/);let L=[''];for(const w of m){const e=(L[L.length-1]+' '+w).trim();g.measureText(e).width>700&&L[L.length-1]?L.push(w):L[L.length-1]=e}if(L.length>4){L=L.slice(0,4);L[3]+=' …'}
    t(a,90,y,B(32),'#5f4f41');L.forEach((x,i)=>t(x,1150,y+i*44,B(35),'#33251c','right'));y+=L.length*44+22;g.fillStyle='#d9c6a0';g.fillRect(90,y-34,1060,2);y+=26}
  t('Demande à envoyer sur WhatsApp au 06 62 66 17 58.',620,1610,B(32),'#33251c','center');t('La table est confirmée par la réponse de Tasty Benna, Harhoura.',620,1662,B(28),'#5f4f41','center');return c}
async function dessChev(){const{c,g,logo,t}=await toile();g.fillStyle='#e3c89d';g.fillRect(0,0,1240,1748);logo(620,285,180);t('La carte est',620,575,H(92),'#33251c','center');t('dans votre poche',620,665,H(92),'#33251c','center');g.fillStyle='#fff';g.beginPath();g.roundRect(310,730,620,620,60);g.fill();const q=qr(S.table),n=q.getModuleCount(),u=Math.floor(500/n),o=Math.round(620-u*n/2),v=Math.round(1040-u*n/2);g.fillStyle='#33251c';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))g.fillRect(o+x*u,v+y*u,u,u);t('Table '+S.table,620,1470,H(84),'#7c390f','center');t('Scannez pour commander, réserver',620,1560,B(38),'#5f4f41','center');t('et voir les matchs',620,1612,B(38),'#5f4f41','center');return c}
async function sort(fn,nom,out){out.textContent='Préparation du PDF…';try{const[c]=await Promise.all([fn(),charge()]),d=new jspdf.jsPDF({format:'a5'});d.addImage(c.toDataURL('image/jpeg',.92),'JPEG',0,0,148,210);const b=d.output('blob'),f=new File([b],nom,{type:'application/pdf'});
  // Sur le site en ligne, le téléphone propose WhatsApp directement avec le PDF joint.
  if(navigator.canShare?.({files:[f]})&&matchMedia('(pointer:coarse)').matches)try{await navigator.share({files:[f],title:nom});out.textContent='PDF partagé.';return}catch(e){if(e.name==='AbortError'){out.textContent='Partage annulé.';return}}
  if(!self.claude?.use){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=nom;a.click();out.textContent='PDF téléchargé.';return}
  const w=await Promise.race([claude.use('downloads'),new Promise(r=>setTimeout(r,8000,null))]);if(!w)throw 0;await w.save({filename:nom,data:b});out.textContent='PDF enregistré. Vous pouvez le joindre dans WhatsApp.'}catch(e){out.textContent='Le PDF n\'a pas pu être enregistré ici. Toutes les informations partent aussi dans le message WhatsApp.'}}
$('pdf').onclick=e=>{if(verif(e))sort(dessBon,`Reservation-${S.ref}.pdf`,$('dit'))};$('chevpdf').onclick=()=>sort(dessChev,`QR-table-${S.table}.pdf`,$('ditqr'));

function start(d){try{S.panier=JSON.parse(localStorage.getItem('benna-panier'))||{}}catch(e){}Object.keys(S.panier).forEach(k=>{if(!IT[k]||!servi(k))delete S.panier[k]});if(d&&d.ref)S={...S,...d};champs();prog();tables();peint();etat();cpt();route();setInterval(cpt,1000);setInterval(etat,60000);self.BENNA={dessBon,dessChev}}
self.claude?.hot?.ready?self.claude.hot.ready(start):start(self.claude?.hot?.data);
}
