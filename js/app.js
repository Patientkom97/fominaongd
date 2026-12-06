/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const lines=s=>String(s||'').split('\n').map(x=>x.trim()).filter(Boolean);
const today=()=>new Date().toISOString().slice(0,10);
const fmt=d=>{if(!d)return '';const x=/^\d{4}-\d{2}-\d{2}$/.test(d)?new Date(d+'T00:00:00'):new Date(d);return isNaN(x)?d:x.toLocaleDateString(loc(),{day:'numeric',month:'long',year:'numeric'})};
const isMail=s=>/^\S+@\S+\.\S+$/.test(s||'');

/* ---------- generated illustrations (SVG, editable in admin) ---------- */
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let s=seed||1;return()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return((s>>>0)%10000)/10000}}
const PAL=[['#0f4c3a','#2e8b57','#cfe8c8','#f2e3a1'],['#1d3557','#457b9d','#cfe3ee','#f1faee'],['#6b3e26','#b8733a','#f4d9a8','#3d405b'],['#264653','#2a9d8f','#dbeee9','#e9c46a'],['#3a2e5c','#6f5a9e','#e4d8f5','#fff1c1']];
function art(seed){
  const hs=hash(String(seed)),r=rng(hs),p=PAL[hs%PAL.length],W=800,H=500;
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[2]}"/><stop offset="1" stop-color="${p[3]}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/><circle cx="${(W*(.2+r()*.6)).toFixed(0)}" cy="${(H*(.15+r()*.15)).toFixed(0)}" r="${(40+r()*40).toFixed(0)}" fill="${p[3]}" opacity=".9"/>`;
  for(let L=0;L<3;L++){
    const base=H*(.5+L*.13),amp=30+r()*50;
    let d=`M0 ${base.toFixed(1)}`;
    for(let x=0;x<W;x+=100)d+=` Q${x+50} ${(base-amp*r()*1.2).toFixed(1)} ${x+100} ${(base+(r()-.5)*20).toFixed(1)}`;
    s+=`<path d="${d} L${W} ${H} L0 ${H}Z" fill="${L===0?p[1]:p[0]}" opacity="${(.5+L*.2).toFixed(2)}"/>`;
  }
  const n=4+Math.floor(r()*7);
  for(let i=0;i<n;i++){
    const x=r()*W,y=H*(.66+r()*.25),t=24+r()*44;
    s+=`<rect x="${(x-3).toFixed(1)}" y="${y.toFixed(1)}" width="6" height="${(t/2).toFixed(1)}" fill="#4a3424"/><circle cx="${x.toFixed(1)}" cy="${(y-6).toFixed(1)}" r="${(t/2).toFixed(1)}" fill="${p[0]}" opacity=".88"/>`;
  }
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s+'</svg>');
}
function portrait(name){
  const p=PAL[hash(String(name))%PAL.length];
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="${p[2]}"/><circle cx="100" cy="82" r="36" fill="${p[0]}"/><path d="M36 200C40 140 66 124 100 124S160 140 164 200Z" fill="${p[1]}"/></svg>`);
}
const defPic=(col,o={})=>col==='site'?art('hero'):col==='team'?portrait(o.name||o.id||'x'):art(o.id||o.title||o.name||'x');
const pic=(col,o)=>fileURL(o.image)||fileURL(o.heroImage)||defPic(col,o);

/* ---------- constants ---------- */
const PROG=['Agroforesterie & environnement','Santé, eau & éducation','Développement économique','Paix, genre & cohésion'];
const CATS=['Agroforesterie','Santé & nutrition','Eau & assainissement','Éducation','Entrepreneuriat','Paix & genre','Institutionnel'];
const ROLES={superadmin:'Super administrateur',admin:'Administrateur',editor:'Éditeur',comm:'Gestionnaire communication'};
const PERMS={editor:['articles','projects','events','publications','media'],comm:['articles','media','events','testimonials','subscribers','messages']};
const PUBLIC=['accueil','apropos','actualites','publications','galerie','partenaires','contact'];
const T={fr:{home:'Accueil',about:'À propos',programs:'Programmes',news:'Actualités',pubs:'Publications',gallery:'Galerie',partners:'Partenaires',contact:'Contact',search:'Rechercher…',join:'Nous rejoindre',donate:'Faire un don',partner:'Devenir partenaire'},
 en:{home:'Home',about:'About',programs:'Programmes',news:'News',pubs:'Publications',gallery:'Gallery',partners:'Partners',contact:'Contact',search:'Search…',join:'Join us',donate:'Donate',partner:'Become a partner'}};
const SECS=[['dash','Tableau de bord'],['articles','Actualités & articles'],['projects','Projets'],['publications','Publications'],['media','Galerie'],['events','Événements'],['team','Équipe'],['partners','Partenaires'],['testimonials','Témoignages'],['subscribers','Abonnés newsletter'],['messages','Messages reçus'],['users','Utilisateurs & rôles'],['site','Paramètres du site'],['audit','Journal d\'activité'],['backup','Sauvegarde']];
const LBL={title:'Titre',name:'Nom',category:'Catégorie',date:'Date',status:'Statut',zones:'Zones',type:'Type',kind:'Type',place:'Lieu',role:'Fonction',order:'Ordre',website:'Site',author:'Auteur',email:'E-mail',subject:'Objet',downloads:'Téléchargements',read:'Lu'};

/* ---------- schema for admin CRUD ---------- */
const SCHEMA={
 articles:{t:'Actualités & articles',nm:'article',cols:['title','category','date'],f:[['title','text','Titre'],['category','select','Catégorie',CATS],['date','date','Date'],['excerpt','textarea','Résumé'],['body','textarea','Texte complet (paragraphes séparés par une ligne vide)'],['image','image','Image'],['published','bool','Publié']]},
 projects:{t:'Projets',nm:'projet',cols:['title','status','zones'],f:[['title','text','Nom du projet'],['cat','select','Programme',PROG],['status','select','Statut',['En cours','Terminé','Planifié']],['zones','text','Zones d\'intervention'],['beneficiaries','number','Bénéficiaires'],['budget','text','Budget indicatif'],['summary','textarea','Présentation'],['objectives','textarea','Objectifs (un par ligne)'],['results','textarea','Résultats (un par ligne)'],['image','image','Image principale']]},
 publications:{t:'Publications',nm:'publication',cols:['title','type','date','downloads'],f:[['title','text','Titre'],['type','select','Type',['Rapport annuel','Rapport financier','Communiqué','Document technique']],['date','date','Date'],['size','text','Taille (ex. 1,2 Mo)'],['summary','textarea','Résumé'],['content','textarea','Texte du document'],['image','image','Couverture'],['downloads','number','Téléchargements']]},
 media:{t:'Galerie (photos & vidéos)',nm:'média',cols:['title','kind','date'],f:[['title','text','Titre'],['kind','select','Type',['Photo','Vidéo']],['category','select','Catégorie',['Projets','Événements','Terrain']],['date','date','Date'],['url','url','Lien vidéo (si vidéo)'],['image','image','Image ou affiche']]},
 events:{t:'Événements',nm:'événement',cols:['title','date','place'],f:[['title','text','Titre'],['date','date','Date'],['place','text','Lieu'],['description','textarea','Description'],['image','image','Image']]},
 team:{t:'Équipe dirigeante',nm:'membre',cols:['name','role','order'],f:[['name','text','Nom'],['role','text','Fonction'],['order','number','Ordre d\'affichage'],['bio','textarea','Biographie'],['image','image','Photo']]},
 partners:{t:'Partenaires',nm:'partenaire',cols:['name','type','website'],f:[['name','text','Nom'],['type','select','Type',['Bailleur','Partenaire technique','Institutionnel','Société civile']],['website','url','Site web'],['image','image','Logo']]},
 testimonials:{t:'Témoignages',nm:'témoignage',cols:['author','role'],f:[['author','text','Nom'],['role','text','Rôle ou localité'],['quote','textarea','Témoignage']]},
 subscribers:{t:'Abonnés newsletter',nm:'abonné',cols:['email','date'],f:[['email','email','E-mail'],['date','date','Date d\'inscription']]},
 messages:{t:'Messages reçus',nm:'message',cols:['subject','name','date','read'],f:[['name','text','Nom'],['email','email','E-mail'],['subject','text','Objet'],['message','textarea','Message'],['date','date','Date'],['read','bool','Lu']]},
 users:{t:'Utilisateurs & rôles',nm:'utilisateur',cols:['name','email','role'],f:[['name','text','Nom'],['email','email','E-mail'],['role','select','Rôle',Object.entries(ROLES)],['password','text','Mot de passe (démo)'],['active','bool','Compte actif']]}
};
const SITE_FIELDS=[['orgName','text','Nom complet'],['orgShort','text','Sigle'],['motto','text','Devise'],['heroTitle','text','Titre de l\'accueil'],['heroText','textarea','Texte de l\'accueil'],['heroImage','image','Image de l\'accueil'],['mission','textarea','Mission'],['vision','textarea','Vision'],['history','textarea','Historique'],['values','textarea','Valeurs (Titre|Texte, une par ligne)'],['stats','textarea','Chiffres clés (valeur|libellé, une par ligne)'],['address','text','Adresse'],['phone1','text','Téléphone 1'],['phone2','text','Téléphone 2'],['email','email','E-mail'],['whatsapp','text','WhatsApp (chiffres uniquement)'],['facebook','url','Facebook'],['x','url','X (Twitter)'],['linkedin','url','LinkedIn'],['mapQuery','text','Requête pour la carte']];

/* ---------- persistence (démo : navigateur uniquement) ---------- */
const KEY='fomina-demo-v3';
function seed(){
  const site={orgName:"Fondation Multisectorielle pour l'Intensification de la Nature Verte et Agroforesterie",orgShort:'FOMINA-ONGD',motto:'Travail, Conscience et Développement',
    heroTitle:'Des paysages verts, des communautés debout.',
    heroText:"Nous relions agroforesterie, santé, eau, éducation et autonomie économique pour que les familles vulnérables reprennent prise sur leur avenir.",
    heroImage:'',
    mission:"Contribuer à des solutions durables pour les populations déshéritées et vulnérables, grâce à des mécanismes innovants d'actions socio-économiques.",
    vision:"Des communautés résilientes, où chacun peut travailler, apprendre et se soigner dignement, dans des territoires régénérés.",
    history:"Constituée à Kinshasa en avril 2016 à l'initiative de ses membres fondateurs, l'organisation a modifié ses statuts et les a fait notarier en octobre 2020 pour élargir ses domaines d'intervention et renforcer sa gouvernance.",
    values:"Solidarité|Agir avec et pour les plus vulnérables.\nInclusion|Ouvert à tous, sans distinction de race, de sexe ou de nationalité.\nConscience|Former, sensibiliser, donner à chacun les clés de son émancipation.\nEngagement|Des actions concrètes, au quotidien, mesurées et partagées.\nTransparence|Comptes présentés à l'assemblée générale et aux autorités.",
    stats:"1 200|Bénéficiaires directs (fictif)\n18 500|Arbres plantés (fictif)\n12|Domaines d'intervention\n6|Programmes actifs (fictif)",
    address:'Avenue Wamba n°4, Quartier Manenga, Commune de Ngaliema, Kinshasa, RDC',
    phone1:'+243 819 870 737',phone2:'+243 997 645 779',email:'',whatsapp:'243819870737',facebook:'',x:'',linkedin:'',mapQuery:'Avenue Wamba 4, Ngaliema, Kinshasa'};
  const projects=[
    {id:'p1',title:'Corridors verts de Mato',cat:PROG[0],status:'En cours',zones:'Village Mato 1er, plateau de Bateke',beneficiaries:1200,budget:'85 000 USD (fictif)',summary:'Un réseau de parcelles agroforestières qui associe arbres fruitiers, bois d\'œuvre et cultures vivrières pour protéger les sols et diversifier les revenus.',objectives:"Planter 40 000 arbres agroforestiers\nRestaurer 60 ha de terres dégradées\nFormer 300 agriculteurs aux pratiques durables",results:"18 500 arbres plantés à ce jour\n42 ha restaurés\n5 pépinières communautaires créées",image:''},
    {id:'p2',title:'Les ruches de Kalehe',cat:PROG[0],status:'Terminé',zones:'Territoire de Kalehe (Sud-Kivu)',beneficiaries:400,budget:'32 000 USD (fictif)',summary:'Installation de ruches et formation de coopératives apicoles pour créer un revenu stable tout en protégeant la biodiversité.',objectives:"Installer 150 ruches\nCréer 4 coopératives apicoles\nFormer 80 apiculteurs",results:"150 ruches installées\n4 coopératives actives\nPremière récolte commercialisée",image:''},
    {id:'p3',title:'Eau pour Bateke',cat:PROG[1],status:'En cours',zones:'Plateau de Bateke',beneficiaries:3500,budget:'120 000 USD (fictif)',summary:'Réhabilitation de points d\'eau et sensibilisation à l\'hygiène dans les villages du plateau.',objectives:"Réhabiliter 10 points d'eau\nFormer des comités d'hygiène\nRéduire les maladies hydriques",results:"6 points d'eau réhabilités\n3 comités d'hygiène en place",image:''},
    {id:'p4',title:'Écoles vertes',cat:PROG[1],status:'Planifié',zones:'Communes à définir, Kinshasa',beneficiaries:900,budget:'64 000 USD (fictif)',summary:'Jardins scolaires, cantines nutritives et clubs environnement pour les élèves du primaire.',objectives:"Créer 6 jardins scolaires\nSensibiliser 900 élèves au climat",results:"Phase de conception en cours",image:''},
    {id:'p5',title:'Femmes entrepreneures',cat:PROG[2],status:'En cours',zones:'Kinshasa et Kalehe',beneficiaries:350,budget:'45 000 USD (fictif)',summary:'Accompagnement de petites entrepreneures et accès à un fonds de garantie rotatif.',objectives:"Accompagner 120 micro-entrepreneures\nMettre en place un fonds de garantie",results:"64 entrepreneures formées\n38 activités lancées",image:''},
    {id:'p6',title:'Dialogue sans frontières',cat:PROG[3],status:'Terminé',zones:'Territoire de Kalehe',beneficiaries:800,budget:'28 000 USD (fictif)',summary:'Cercles de dialogue entre communautés pour prévenir les conflits liés aux terres et aux ressources.',objectives:"Organiser 12 cercles de dialogue\nFormer 40 médiateurs locaux",results:"12 cercles tenus\n9 accords de voisinage signés",image:''}];
  const articles=[
    {id:'a1',title:'Lancement des corridors verts de Mato',category:'Agroforesterie',date:'2026-11-28',excerpt:'Les premières parcelles agroforestières sont plantées sur le plateau de Bateke.',body:"Les équipes ont installé les premières pépinières communautaires à Mato 1er.\n\nLes agriculteurs participants recevront des plants fruitiers et des formations pratiques (fictif).",image:'',published:true,views:124},
    {id:'a2',title:'Assemblée générale : bilan et perspectives',category:'Institutionnel',date:'2026-11-10',excerpt:'Les membres ont examiné les comptes annuels et les orientations pour l\'année suivante.',body:"L'assemblée générale ordinaire s'est tenue en novembre, comme le prévoient les statuts.\n\nLe bilan des activités et les comptes annuels ont été approuvés (fictif).",image:'',published:true,views:87},
    {id:'a3',title:'Formation des femmes entrepreneures',category:'Entrepreneuriat',date:'2026-10-22',excerpt:'Une session de gestion de petite entreprise a réuni 40 participantes.',body:"Pendant trois jours, les participantes ont travaillé sur leur plan d'affaires et leur budget (fictif).",image:'',published:true,views:52},
    {id:'a4',title:'Journée mondiale de l\'eau : point d\'étape',category:'Eau & assainissement',date:'2026-03-22',excerpt:'Six points d\'eau sont désormais réhabilités sur le plateau de Bateke.',body:"Le programme Eau pour Bateke avance selon le calendrier prévu (fictif).",image:'',published:true,views:31}];
  const events=[
    {id:'e1',title:'Journée de plantation à Mato',date:'2026-12-15',place:'Village Mato 1er',description:'Plantation collective ouverte aux habitants et aux écoles (fictif).',image:''},
    {id:'e2',title:'Forum des partenaires',date:'2027-01-20',place:'Kinshasa',description:'Présentation des résultats annuels aux partenaires et bailleurs (fictif).',image:''}];
  const media=[
    {id:'m1',title:'Pépinière de Mato (fictif)',kind:'Photo',category:'Projets',date:'2026-11-05',url:'',image:''},
    {id:'m2',title:'Formation apicole à Kalehe (fictif)',kind:'Photo',category:'Terrain',date:'2026-09-14',url:'',image:''},
    {id:'m3',title:'Points d\'eau à Bateke (fictif)',kind:'Photo',category:'Projets',date:'2026-08-30',url:'',image:''},
    {id:'m4',title:'Atelier entrepreneures (fictif)',kind:'Photo',category:'Événements',date:'2026-10-22',url:'',image:''},
    {id:'m5',title:'Cercle de dialogue (fictif)',kind:'Photo',category:'Terrain',date:'2026-07-11',url:'',image:''},
    {id:'m6',title:'Plantation collective (fictif)',kind:'Photo',category:'Événements',date:'2026-06-03',url:'',image:''},
    {id:'m7',title:'Reportage : les ruches de Kalehe (fictif)',kind:'Vidéo',category:'Terrain',date:'2026-09-20',url:'https://example.org/video-demo',image:''}];
  const publications=[
    {id:'r1',title:'Rapport annuel 2026 (fictif)',type:'Rapport annuel',date:'2026-06-30',size:'2,4 Mo',summary:'Bilan des activités, résultats par programme et perspectives.',content:"Rapport annuel (version texte de démonstration).\n\nLes programmes ont atteint leurs objectifs principaux. Le détail figure dans la version PDF téléversée depuis le back-office.",image:'',downloads:37},
    {id:'r2',title:'Rapport financier 2026 (fictif)',type:'Rapport financier',date:'2026-06-30',size:'1,1 Mo',summary:'Comptes annuels présentés à l\'assemblée générale.',content:"Comptes annuels (version texte de démonstration).\n\nBilan, compte de résultat et annexes.",image:'',downloads:21},
    {id:'r3',title:'Communiqué : lancement d\'Eau pour Bateke',type:'Communiqué',date:'2026-03-22',size:'210 Ko',summary:'Annonce du programme eau et hygiène sur le plateau de Bateke.',content:"Communiqué de presse (fictif).\n\nLe programme Eau pour Bateke démarre aujourd'hui.",image:'',downloads:14},
    {id:'r4',title:'Guide des bonnes pratiques agroforestières',type:'Document technique',date:'2026-02-10',size:'3,0 Mo',summary:'Guide pratique pour les agriculteurs et les pépiniéristes (fictif).',content:"Guide technique (fictif).\n\nChoix des essences, préparation du sol, entretien des plants.",image:'',downloads:58}];
  const team=[
    {id:'t1',name:'Jean-Baptiste Mbuyi',role:'Président du conseil d\'administration',bio:'Fondateur, il pilote la stratégie et les partenariats institutionnels (biographie fictive).',order:1,image:''},
    {id:'t2',name:'Esther Ngoy',role:'Coordinatrice nationale',bio:'Responsable de la gestion quotidienne et des bureaux de représentation (fictif).',order:2,image:''},
    {id:'t3',name:'Patrick Mwamba',role:'Responsable environnement',bio:'Conduit les programmes agroforestiers sur le terrain (fictif).',order:3,image:''},
    {id:'t4',name:'Clarisse Ilunga',role:'Trésorière',bio:'Veille à la transparence financière et aux comptes annuels (fictif).',order:4,image:''}];
  const partners=[
    {id:'pa1',name:'Fonds Savane',type:'Bailleur',website:'',image:''},
    {id:'pa2',name:'Coopérative du Lac Kivu',type:'Société civile',website:'',image:''},
    {id:'pa3',name:'Institut Terre Vivante',type:'Partenaire technique',website:'',image:''},
    {id:'pa4',name:'Réseau des Femmes Rurales',type:'Société civile',website:'',image:''}];
  const testimonials=[
    {id:'te1',author:'Marie Kabasele',role:'Agricultrice, Mato 1er (fictif)',quote:'Les arbres nous donnent déjà des fruits et de l\'ombre pour les cultures.'},
    {id:'te2',author:'Joseph Lunda',role:'Apiculteur, Kalehe (fictif)',quote:'La formation m\'a permis de vendre mon premier miel à un bon prix.'},
    {id:'te3',author:'Sophie Ndaya',role:'Entrepreneure, Kinshasa (fictif)',quote:'Le fonds de garantie m\'a donné la confiance pour agrandir mon petit commerce.'}];
  const subscribers=[{id:'s1',email:'exemple1@example.org',date:'2026-11-01'},{id:'s2',email:'exemple2@example.org',date:'2026-10-15'},{id:'s3',email:'exemple3@example.org',date:'2026-09-02'}];
  const messages=[{id:'ms1',name:'Exemple Visiteur',email:'visiteur@example.org',subject:'Partenariat',message:'Bonjour, nous aimerions échanger sur un partenariat (fictif).',date:'2026-11-29',read:false},{id:'ms2',name:'Exemple Donateur',email:'donateur@example.org',subject:'Don',message:'Comment faire un don régulier ? (fictif)',date:'2026-11-12',read:true}];
  const users=[
    {id:'u1',name:'Super administrateur (démo)',email:'superadmin@fomina.demo',role:'superadmin',password:'demo',active:true},
    {id:'u2',name:'Administrateur (démo)',email:'admin@fomina.demo',role:'admin',password:'demo',active:true},
    {id:'u3',name:'Éditeur (démo)',email:'editeur@fomina.demo',role:'editor',password:'demo',active:true},
    {id:'u4',name:'Communication (démo)',email:'communication@fomina.demo',role:'comm',password:'demo',active:true}];
  const audit=[
    {at:'2026-11-28T09:00:00.000Z',user:'Communication (démo)',action:'Création',col:'articles',label:'Lancement des corridors verts de Mato'},
    {at:'2026-11-10T14:20:00.000Z',user:'Éditeur (démo)',action:'Modification',col:'articles',label:'Assemblée générale : bilan et perspectives'},
    {at:'2026-10-01T08:10:00.000Z',user:'Super administrateur (démo)',action:'Création',col:'users',label:'Éditeur (démo)'}];
  const outbox=[{to:'Équipe de communication',subject:'Nouveau message : Partenariat (simulé)',at:'2026-11-29T10:00:00.000Z'}];
  return {site,projects,articles,events,media,publications,team,partners,testimonials,subscribers,messages,users,audit,outbox,stats:{visits:0,views:{}}};
}
let DB;
function load(){try{const r=localStorage.getItem(KEY);if(r){const d=JSON.parse(r);if(d&&d.projects)return {...seed(),...d}}}catch(e){}return seed()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){toast('Espace de stockage plein : réduisez la taille des images.')}}
DB=load();
/* ---------- bilingue FR / EN ---------- */
// B(fr, en) : texte d'interface selon la langue active
const B=(fr,en)=>(typeof S!=='undefined'&&S.lang==='en')?en:fr;
const loc=()=>(typeof S!=='undefined'&&S.lang==='en')?'en-GB':'fr-FR';
// tr(objet, champ) : version anglaise si elle existe, sinon française
const tr=(o,k)=>{if(!o)return '';if(typeof S!=='undefined'&&S.lang==='en'){const v=o[k+'_en'];if(v)return v}return o[k]??''};
// mp(valeur) : libellés fixes (catégories, statuts, types)
const EN_MAP={'Agroforesterie':'Agroforestry','Santé & nutrition':'Health & nutrition','Eau & assainissement':'Water & sanitation','Éducation':'Education','Entrepreneuriat':'Entrepreneurship','Paix & genre':'Peace & gender','Institutionnel':'Institutional',
 'Agroforesterie & environnement':'Agroforestry & environment','Santé, eau & éducation':'Health, water & education','Développement économique':'Economic development','Paix, genre & cohésion':'Peace, gender & cohesion',
 'En cours':'In progress','Terminé':'Completed','Planifié':'Planned',
 'Rapport annuel':'Annual report','Rapport financier':'Financial report','Communiqué':'Press release','Document technique':'Technical document',
 'Projets':'Projects','Événements':'Events','Terrain':'Field','Photo':'Photo','Vidéo':'Video',
 'Bailleur':'Donor','Partenaire technique':'Technical partner','Société civile':'Civil society'};
const mp=v=>(typeof S!=='undefined'&&S.lang==='en'&&EN_MAP[v])||v;

// champs bilingues ajoutés au formulaire admin (version anglaise après la française)
const EN_FIELDS={articles:['title','excerpt','body'],projects:['title','zones','summary','objectives','results'],publications:['title','summary','content'],media:['title'],events:['title','place','description'],team:['role','bio'],testimonials:['role','quote']};
Object.entries(EN_FIELDS).forEach(([c,keys])=>{SCHEMA[c].f=SCHEMA[c].f.flatMap(fd=>keys.includes(fd[0])?[fd,[fd[0]+'_en',fd[1]==='textarea'?'textarea':'text',fd[2]+' (anglais)']]:[fd])});
const SITE_EN=['orgName','motto','heroTitle','heroText','mission','vision','history','values','stats'];
{const tmp=SITE_FIELDS.flatMap(fd=>SITE_EN.includes(fd[0])?[fd,[fd[0]+'_en',fd[1],fd[2]+' (anglais)']]:[fd]);SITE_FIELDS.length=0;SITE_FIELDS.push(...tmp)}

// complète les données existantes (anciennes sauvegardes) avec les textes anglais de démonstration
function fillEN(){
  ['articles','projects','publications','media','events','team','testimonials'].forEach(c=>(DB[c]||[]).forEach(o=>{
    const src=EN[c]&&EN[c][o.id];if(src)Object.entries(src).forEach(([k,v])=>{if(o[k]===undefined)o[k]=v})}));
  if(EN.site)Object.entries(EN.site).forEach(([k,v])=>{if(DB.site[k]===undefined)DB.site[k]=v});
  Object.entries(FOOT).forEach(([k,v])=>{if(DB.site[k]===undefined)DB.site[k]=v});
}
/* ---------- textes anglais de démonstration : site, actualités, projets ---------- */
const EN={
 site:{
  orgName_en:"Multisectoral Foundation for the Intensification of Green Nature and Agroforestry",
  motto_en:"Work, Awareness and Development",
  heroTitle_en:"Green landscapes, communities standing tall.",
  heroText_en:"We connect agroforestry, health, water, education and economic autonomy so that vulnerable families regain control of their future.",
  mission_en:"To contribute to lasting solutions for disadvantaged and vulnerable populations, through innovative socio-economic actions.",
  vision_en:"Resilient communities where everyone can work, learn and receive care with dignity, on regenerated lands.",
  history_en:"Founded in Kinshasa in April 2016 at the initiative of its founding members, the organisation amended its statutes and had them notarised in October 2020 to widen its fields of action and strengthen its governance.",
  values_en:"Solidarity|Acting with and for the most vulnerable.\nInclusion|Open to all, without distinction of race, sex or nationality.\nAwareness|Training, raising awareness and giving everyone the keys to their own empowerment.\nCommitment|Concrete everyday actions, measured and shared.\nTransparency|Accounts presented to the general assembly and to the authorities.",
  address_en:"Avenue Wamba No. 4, Manenga district, Ngaliema municipality, Kinshasa, DRC",
  stats_en:"1,200|Direct beneficiaries (fictional)\n18,500|Trees planted (fictional)\n12|Fields of action\n6|Active programmes (fictional)"
 },
 articles:{
  a1:{title_en:"Launch of the Mato green corridors",excerpt_en:"The first agroforestry plots are planted on the Bateke plateau.",body_en:"Teams set up the first community nurseries in Mato 1er.\n\nParticipating farmers will receive fruit tree seedlings and practical training (fictional)."},
  a2:{title_en:"General assembly: review and outlook",excerpt_en:"Members reviewed the annual accounts and the direction for the coming year.",body_en:"The ordinary general assembly met in November, as the statutes provide.\n\nThe activity review and the annual accounts were approved (fictional)."},
  a3:{title_en:"Training for women entrepreneurs",excerpt_en:"A small business management session brought together 40 participants.",body_en:"Over three days, participants worked on their business plans and budgets (fictional)."},
  a4:{title_en:"World Water Day: progress update",excerpt_en:"Six water points have now been rehabilitated on the Bateke plateau.",body_en:"The Water for Bateke programme is progressing according to plan (fictional)."}
 },
 projects:{
  p1:{title_en:"Mato Green Corridors",zones_en:"Mato 1er village, Bateke plateau",summary_en:"A network of agroforestry plots combining fruit trees, timber trees and food crops to protect soils and diversify income.",objectives_en:"Plant 40,000 agroforestry trees\nRestore 60 ha of degraded land\nTrain 300 farmers in sustainable practices",results_en:"18,500 trees planted to date\n42 ha restored\n5 community nurseries created"},
  p2:{title_en:"Beehives of Kalehe",zones_en:"Kalehe territory (South Kivu)",summary_en:"Hive installation and beekeeping cooperative training to create a stable income while protecting biodiversity.",objectives_en:"Install 150 hives\nCreate 4 beekeeping cooperatives\nTrain 80 beekeepers",results_en:"150 hives installed\n4 active cooperatives\nFirst harvest sold on the market"},
  p3:{title_en:"Water for Bateke",zones_en:"Bateke plateau",summary_en:"Rehabilitation of water points and hygiene awareness in plateau villages.",objectives_en:"Rehabilitate 10 water points\nTrain hygiene committees\nReduce waterborne diseases",results_en:"6 water points rehabilitated\n3 hygiene committees in place"},
  p4:{title_en:"Green Schools",zones_en:"Communes to be defined, Kinshasa",summary_en:"School gardens, nutritious canteens and environment clubs for primary pupils.",objectives_en:"Create 6 school gardens\nRaise climate awareness among 900 pupils",results_en:"Design phase under way"},
  p5:{title_en:"Women Entrepreneurs",zones_en:"Kinshasa and Kalehe",summary_en:"Support for small women entrepreneurs and access to a revolving guarantee fund.",objectives_en:"Support 120 micro-entrepreneurs\nSet up a guarantee fund",results_en:"64 entrepreneurs trained\n38 activities launched"},
  p6:{title_en:"Dialogue Without Borders",zones_en:"Kalehe territory",summary_en:"Dialogue circles between communities to prevent conflicts over land and resources.",objectives_en:"Hold 12 dialogue circles\nTrain 40 local mediators",results_en:"12 circles held\n9 neighbourhood agreements signed"}
 }
};
/* ---------- textes anglais de démonstration : publications, galerie, événements, équipe, témoignages ---------- */
Object.assign(EN,{
 publications:{
  r1:{title_en:"Annual report 2026 (fictional)",summary_en:"Review of activities, results by programme and outlook.",content_en:"Annual report (demonstration text version).\n\nThe programmes reached their main objectives. Details are in the PDF version uploaded from the back office."},
  r2:{title_en:"Financial report 2026 (fictional)",summary_en:"Annual accounts presented to the general assembly.",content_en:"Annual accounts (demonstration text version).\n\nBalance sheet, income statement and notes."},
  r3:{title_en:"Press release: launch of Water for Bateke",summary_en:"Announcement of the water and hygiene programme on the Bateke plateau.",content_en:"Press release (fictional).\n\nThe Water for Bateke programme starts today."},
  r4:{title_en:"Good practice guide for agroforestry",summary_en:"Practical guide for farmers and nursery workers (fictional).",content_en:"Technical guide (fictional).\n\nChoosing species, preparing the soil, caring for seedlings."}
 },
 media:{
  m1:{title_en:"Mato nursery (fictional)"},
  m2:{title_en:"Beekeeping training in Kalehe (fictional)"},
  m3:{title_en:"Water points in Bateke (fictional)"},
  m4:{title_en:"Women entrepreneurs workshop (fictional)"},
  m5:{title_en:"Dialogue circle (fictional)"},
  m6:{title_en:"Community planting (fictional)"},
  m7:{title_en:"Report: the beehives of Kalehe (fictional)"}
 },
 events:{
  e1:{title_en:"Planting day in Mato",place_en:"Mato 1er village",description_en:"Community planting open to residents and schools (fictional)."},
  e2:{title_en:"Partners' forum",place_en:"Kinshasa",description_en:"Presentation of annual results to partners and donors (fictional)."}
 },
 team:{
  t1:{role_en:"Chair of the board of directors",bio_en:"Founder, leads the strategy and institutional partnerships (fictional biography)."},
  t2:{role_en:"National coordinator",bio_en:"Manages day-to-day operations and the country representation offices (fictional)."},
  t3:{role_en:"Head of environment",bio_en:"Leads the agroforestry programmes in the field (fictional)."},
  t4:{role_en:"Treasurer",bio_en:"Ensures financial transparency and the annual accounts (fictional)."}
 },
 testimonials:{
  te1:{role_en:"Farmer, Mato 1er (fictional)",quote_en:"The trees already give us fruit and shade for our crops."},
  te2:{role_en:"Beekeeper, Kalehe (fictional)",quote_en:"The training helped me sell my first honey at a good price."},
  te3:{role_en:"Entrepreneur, Kinshasa (fictional)",quote_en:"The guarantee fund gave me the confidence to expand my small shop."}
 }
});
/* ---------- état de l'interface & aides ---------- */
const S={user:null,sec:'dash',lang:'fr',q:'',cat:'',pcat:'',pubType:'',gal:'photos',menu:false,lastHash:'',lastPage:''};
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2800)}
async function copy(txt){try{await navigator.clipboard.writeText(txt);toast(B('Copié.','Copied.'))}catch(e){toast(B('Copie refusée : sélectionnez le texte manuellement.','Copy refused: select the text manually.'))}}
function note(f,msg,ok){if(!f)return;let n=f.querySelector('.note');if(!n){n=document.createElement('span');n.className='note';f.appendChild(n)}n.textContent=msg;n.classList.toggle('ok',!!ok);n.classList.toggle('err',!ok)}
function modal(html,wide){const m=$('#modal');m.innerHTML=`<div class="mbox${wide?' wide':''}" role="dialog" aria-modal="true"><button class="x" data-act="close" aria-label="Fermer">×</button>${html}</div>`;m.hidden=false}
function closeModal(){const m=$('#modal');m.hidden=true;m.innerHTML=''}
function ask(msg){return new Promise(res=>{modal(`<h3>Confirmation</h3><p>${esc(msg)}</p><div class="row end"><button class="btn gris" id="cx">Annuler</button><button class="btn del" id="okx">Confirmer</button></div>`);$('#cx').onclick=()=>{closeModal();res(false)};$('#okx').onclick=()=>{closeModal();res(true)}})}
function log(action,col,label){DB.audit.unshift({at:new Date().toISOString(),user:S.user?S.user.name:'Système',action,col,label:String(label||'').slice(0,120)});DB.audit=DB.audit.slice(0,300);save()}
function track(page){DB.stats.views[page]=(DB.stats.views[page]||0)+1;save()}
const published=list=>list.filter(a=>a.published!==false).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
const digits=s=>String(s||'').replace(/\D/g,'');
const nfmt=n=>Number(n||0).toLocaleString(loc());
function notFound(msg){return `<section class="sec"><div class="wrap"><h2>${esc(msg)}</h2><a class="btn" href="#accueil">${B("Retour à l'accueil","Back to home")}</a></div></section>`}
function shareLinks(title){const u=encodeURIComponent(location.href),t=encodeURIComponent(title);return [['WhatsApp',`https://wa.me/?text=${t}%20${u}`],['Facebook',`https://www.facebook.com/sharer/sharer.php?u=${u}`],['X',`https://twitter.com/intent/tweet?text=${t}&url=${u}`],['LinkedIn',`https://www.linkedin.com/sharing/share-offer/?url=${u}`]].map(([n,h])=>`<a class="btn sm alt" href="${h}" target="_blank" rel="noopener">${n}</a>`).join('')}
function mapSVG(label){return `<svg viewBox="0 0 480 320" class="map" role="img" aria-label="${B('Carte schématique du quartier','Schematic map of the neighbourhood')}"><rect width="480" height="320" fill="#e8efe6"/><path d="M0 200 Q120 170 240 210 T480 190" stroke="#9cc3dc" stroke-width="26" fill="none"/><g stroke="#fff" stroke-width="10" fill="none"><path d="M40 0 L60 320"/><path d="M200 0 L180 320"/><path d="M330 0 L350 320"/><path d="M0 90 L480 110"/><path d="M0 260 L480 240"/></g><rect x="90" y="110" width="50" height="40" fill="#cfd8cc"/><rect x="250" y="40" width="60" height="50" fill="#cfd8cc"/><circle cx="260" cy="150" r="22" fill="#b9d8b0"/><g transform="translate(360 120)"><path d="M0 -30 C12 -30 18 -20 18 -10 C18 6 0 22 0 22 C0 22 -18 6 -18 -10 C-18 -20 -12 -30 0 -30Z" fill="#c8962e"/><circle cy="-12" r="6" fill="#fff"/></g><text x="24" y="300" font-size="14" fill="#1d3557">${esc(label||"")}</text></svg>`}
const LOGO=`<img class="logo" src="images/logo.jpg" alt="Logo FOMINA-ONGD">`;

/* ---------- cartes ---------- */
const cardArticle=a=>`<a class="card" href="#article-${esc(a.id)}"><img class="cover" src="${pic('articles',a)}" alt=""><div class="body"><span class="pill">${esc(mp(a.category))}</span><h3>${esc(tr(a,'title'))}</h3><p class="muted">${esc(tr(a,'excerpt'))}</p><small class="muted">${fmt(a.date)}</small></div></a>`;
const cardProject=p=>`<a class="card" href="#projet-${esc(p.id)}"><img class="cover" src="${pic('projects',p)}" alt=""><div class="body"><div class="row"><span class="pill">${esc(mp(p.cat))}</span><span class="pill ocre">${esc(mp(p.status))}</span></div><h3>${esc(tr(p,'title'))}</h3><p class="muted">${esc(tr(p,'summary'))}</p><span class="small"><b>${B('Voir la fiche →','View details →')}</b></span></div></a>`;
const cardMedia=m=>`<button class="card" style="border:0;cursor:pointer;text-align:left;font:inherit" data-act="lightbox" data-id="${esc(m.id)}"><img class="cover" src="${pic('media',m)}" alt="${esc(tr(m,'title'))}"><div class="body"><h3 style="font-size:1rem">${esc(tr(m,'title'))}</h3><span class="small muted">${esc(mp(m.category))} · ${fmt(m.date)}</span></div></button>`;
const pageHead=(k,lead)=>`<section class="pagehead"><div class="wrap"><p class="kick" style="color:#f2e3a1">${esc(tr(DB.site,'orgShort')||DB.site.orgShort)}</p><h1>${k}</h1>${lead?`<p class="lead">${esc(lead)}</p>`:''}</div></section>`;

/* ---------- coque : en-tête, pied de page, affichage ---------- */
function header(){
  const s=DB.site,cur=(location.hash||'#accueil').slice(1);
  const items=[['accueil',B('Accueil','Home')],['apropos',B('À propos','About')],['actualites',B('Actualités','News')],['publications',B('Publications','Publications')],['galerie',B('Galerie','Gallery')],['partenaires',B('Partenaires','Partners')],['contact',B('Contact','Contact')]];
  return `<header class="top"><div class="wrap hbar">
 <a class="brand" href="#accueil">${LOGO}<span><b>${esc(s.orgShort)}</b><small>${esc(tr(s,'motto'))}</small></span></a>
 <button class="burger" data-act="menu" aria-expanded="${S.menu}" aria-controls="nav">${B('Menu','Menu')}</button>
 <nav id="nav" class="${S.menu?'open':''}" aria-label="${B('Navigation principale','Main navigation')}">${items.map(([h,l])=>`<a href="#${h}" class="${cur===h?'on':''}">${l}</a>`).join('')}</nav>
 <button class="lang" data-act="lang" aria-label="${B('Switch to English','Passer en français')}">${S.lang==='fr'?'EN':'FR'}</button>
</div></header>`;
}
// valeurs par défaut du pied de page (complétées au démarrage si absentes des données sauvegardées)
const FOOT={footerLogo:'',
 footerSlogan:'Imprimons moins, plantons plus.',footerSlogan_en:'Print less, plant more.',
 footerNavTitle:'Navigation',footerNavTitle_en:'Navigation',
 footerNav:"À propos|apropos\nActualités|actualites\nPublications|publications\nContact|contact",footerNav_en:"About|apropos\nNews|actualites\nPublications|publications\nContact|contact",
 footerContactTitle:'Contact',footerContactTitle_en:'Contact',
 footerNewsTitle:'Newsletter',footerNewsTitle_en:'Newsletter',footerNewsText:'',footerNewsText_en:'',
 footerNewsPlaceholder:'Votre e-mail',footerNewsPlaceholder_en:'Your e-mail',footerNewsButton:'OK',footerNewsButton_en:'OK',
 footerCopy:'© 2026 Fomina-ongd. Tous droits réservés.',footerCopy_en:'© 2026 Fomina-ongd. All rights reserved.',
 footerCredit:'Powered by',footerCredit_en:'Powered by',footerCreditName:'Nkokwe digital solutions',footerCreditUrl:'https://nkokwedigsol.net/'};
function footer(){
  const s=DB.site;
  const navLinks=lines(tr(s,'footerNav')).map(l=>l.split('|').map(x=>x.trim())).filter(p=>p[0]&&p[1])
    .map(([l,h])=>`<a href="#${esc(h)}">${esc(l)}</a>`).join('<br>');
  const contact=[tr(s,'address'),s.phone1,s.phone2,s.email].filter(Boolean).map(esc).join('<br>');
  const credit=s.footerCreditName?`${esc(tr(s,'footerCredit'))} <a href="${esc(s.footerCreditUrl||'#')}" target="_blank" rel="noopener">${esc(s.footerCreditName)}</a>`:'';
  return `<footer><div class="wrap fgrid4">
 <div><img class="logo" src="${esc(fileURL(s.footerLogo)||'images/logo.jpg')}" alt="Logo ${esc(s.orgShort)}"><b style="color:#fff;font-family:Fraunces,serif;display:block;margin-top:10px">${esc(s.orgShort)}</b><p class="small">${esc(tr(s,'motto'))}<br><em>${esc(tr(s,'footerSlogan'))}</em></p></div>
 <div><h4>${esc(tr(s,'footerNavTitle'))}</h4><p class="small">${navLinks}</p></div>
 <div><h4>${esc(tr(s,'footerContactTitle'))}</h4><p class="small">${contact}</p></div>
 <div><h4>${esc(tr(s,'footerNewsTitle'))}</h4>${tr(s,'footerNewsText')?`<p class="small">${esc(tr(s,'footerNewsText'))}</p>`:''}<form data-form="news" class="row"><input type="email" name="email" placeholder="${esc(tr(s,'footerNewsPlaceholder'))}" required aria-label="${esc(tr(s,'footerNewsPlaceholder'))}"><button class="btn sm">${esc(tr(s,'footerNewsButton'))}</button></form></div>
</div><div class="wrap fine"><span>${esc(tr(s,'footerCopy'))}</span><span class="admin-link"> · <a href="#admin">${B('Espace admin','Admin area')}</a></span>${credit?` · ${credit}`:''}</div></footer>`;
}
function render(){
  document.documentElement.lang=S.lang;
  const h=decodeURIComponent((location.hash||'#accueil').slice(1));
  if(h==='admin'){document.title='Espace admin · FOMINA-ONGD';$('#app').innerHTML=S.user?adminView():loginView();return}
  let html,page;
  if(h.startsWith('projet-')){page='projet';html=projetView(h.slice(7))}
  else if(h.startsWith('article-')){
    page='article';
    if(S.lastHash!==h){const a=DB.articles.find(x=>x.id===h.slice(8));if(a){a.views=(a.views||0)+1;save()}}
    html=articleView(h.slice(8));
  } else {page=PUBLIC.includes(h)?h:'accueil';html=VIEWS[page]()}
  if(S.lastPage!==page){track(page);S.lastPage=page}
  S.lastHash=h;
  document.title='FOMINA-ONGD · '+B('Site officiel (démo)','Official site (demo)');
  const wa=digits(DB.site.whatsapp);
  $('#app').innerHTML=header()+`<main id="main">${html}</main>`+footer()+(wa?`<a class="wa" href="https://wa.me/${wa}" target="_blank" rel="noopener">WhatsApp</a>`:'');
}
/* ---------- pictogrammes et domaines d'intervention (bilingue) ---------- */
const ICON={
  tree:'<path d="M12 3l-6 9h4l-3 6h10l-3-6h4z"/><path d="M12 18v3"/>',
  water:'<path d="M12 3C9 8 6 11 6 15a6 6 0 0 0 12 0c0-4-3-7-6-12z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
  health:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 7v10M7 12h10"/>',
  school:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
  bee:'<ellipse cx="12" cy="13" rx="5" ry="6"/><path d="M12 7V4M7 10h10M7 16h10M9 3l-2 2M15 3l2 2"/>',
  cow:'<path d="M4 9c0-3 3-4 8-4s8 1 8 4v6c0 2-2 3-4 3H8c-2 0-4-1-4-3z"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/>',
  people:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M14 20c0-3 2-5 4-5s3 1 3 3"/>',
  leaf:'<path d="M5 19C5 9 11 5 20 4c0 9-4 15-15 15z"/><path d="M5 19l8-8"/>',
  recycle:'<path d="M7 19l-3-5 3-5M17 5l3 5-3 5M4 14h6M14 10h6M10 19l4-2-4-2"/>'
};
const ico=(n,cls)=>`<svg class="${cls||'ico'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]||ICON.leaf}</svg>`;
// [français, anglais, pictogramme]
const DOMAINS=[
  ['Agriculture, pêche & élevage','Agriculture, fisheries & livestock','cow'],
  ['Développement communautaire','Community development','people'],
  ['Changement climatique & forêts','Climate change & forests','tree'],
  ['Éducation','Education','school'],
  ['Santé, nutrition & sécurité alimentaire','Health, nutrition & food security','health'],
  ['Eau, hygiène & assainissement','Water, hygiene & sanitation','water'],
  ['Consultance, études & recherche','Consulting, studies & research','leaf'],
  ['Réhabilitation des infrastructures','Infrastructure rehabilitation','recycle'],
  ['Lutte contre les violences de genre','Fighting gender-based violence','people'],
  ['Paix & résolution des conflits','Peace & conflict resolution','sun'],
  ['Entrepreneuriat de base','Grassroots entrepreneurship','bee'],
  ['Dialogue intercommunautaire','Intercommunity dialogue','people']];
const domainsGrid=()=>`<div class="domains">${DOMAINS.map(([fr,en,i])=>`<div class="domain">${ico(i)}<span>${esc(B(fr,en))}</span></div>`).join('')}</div>`;
const ecoImpact=()=>`<div class="impact"><div><b>${nfmt(18500)}</b><span>${B('arbres plantés (fictif)','trees planted (fictional)')}</span></div><div><b>42 ha</b><span>${B('de terres restaurées (fictif)','of land restored (fictional)')}</span></div><div><b>6</b><span>${B("points d'eau réhabilités (fictif)",'water points rehabilitated (fictional)')}</span></div><div><b>150</b><span>${B('ruches installées (fictif)','hives installed (fictional)')}</span></div></div>`;
/* ---------- pages : accueil, à propos, programmes, fiche projet ---------- */
function homeView(){
  const s=DB.site,news=published(DB.articles).slice(0,3),prj=DB.projects.slice(0,4);
  const stats=lines(tr(s,'stats')).map(l=>{const [v='',lab='']=l.split('|');return `<div><b>${esc(v)}</b><span>${esc(lab)}</span></div>`}).join('');
  const pillars=[['tree',B('Reboiser','Reforest'),B("Des corridors agroforestiers qui protègent les sols, l'ombre et la biodiversité.",'Agroforestry corridors that protect soils, shade and biodiversity.')],
    ['water',B("Protéger l'eau",'Protect water'),B("Des points d'eau réhabilités et une hygiène durable pour les communautés.",'Rehabilitated water points and lasting hygiene for communities.')],
    ['leaf',B('Cultiver durablement','Farm sustainably'),B('Des pratiques agricoles sobres en intrants et respectueuses des sols.','Low-input farming practices that respect the soil.')]];
  return `
<section class="hero"><img class="hero-img" src="${pic('site',s)}" alt=""><div class="shade"></div>
 <div class="wrap hero-in"><p class="kick" style="color:#f2e3a1">${B('Pour une planète vivante','For a living planet')} · ${esc(tr(s,'motto'))}</p><h1>${esc(tr(s,'heroTitle'))}</h1><p class="lead lt">${esc(tr(s,'heroText'))}</p>
 <div class="row"><a class="btn or" href="#contact">${B('Planter avec nous','Plant with us')}</a><a class="btn" href="#contact">${B('Faire un don','Donate')}</a></div></div></section>
<section class="band"><div class="wrap stats">${stats}</div><p class="fine">${B('Chiffres fictifs de démonstration.','Fictional demonstration figures.')}</p></section>
<section class="sec"><div class="wrap"><span class="leafline"></span><h2>${B('Notre engagement vert','Our green commitment')}</h2><p class="lead">${B('Nous agissons là où le climat, la pauvreté et la santé se rencontrent.','We act where climate, poverty and health meet.')}</p>
 <div class="grid3" style="margin-top:24px">${pillars.map(([i,t,x])=>`<div class="pillar"><span class="badge">${ico(i)}</span><h3>${t}</h3><p class="muted">${x}</p></div>`).join('')}</div></div></section>
<section class="sec alt"><div class="wrap split"><div><p class="kick dark">${esc(tr(s,'funKicker')||B('Le saviez-vous ?','Did you know?'))}</p><h2>${esc(tr(s,'funTitle')||B('Chaque arbre compte','Every tree counts'))}</h2><p>${esc(tr(s,'funText')||B("Un arbre agroforestier protège le sol, nourrit une famille et abrite des pollinisateurs. Nos parcelles associent fruitiers, bois d'œuvre et cultures vivrières.",'An agroforestry tree protects the soil, feeds a family and shelters pollinators. Our plots combine fruit trees, timber trees and food crops.'))}</p><a class="btn" href="${esc(s.funLink||'#contact')}">${esc(tr(s,'funButton')||B('Adoptez un arbre','Adopt a tree'))}</a></div><img class="rounded" src="${fileURL(s.funImage)||art('forest')}" alt=""></div></section>
<section class="sec"><div class="wrap"><div class="head"><h2>${tr(s,'projTitle')||B('Nos programmes verts','Our green programmes')}</h2></div><div class="grid" style="margin-top:20px">${prj.map(cardProject).join('')}</div></div></section>
<section class="sec alt"><div class="wrap"><div class="head"><h2>${B('Dernières actualités','Latest news')}</h2><a href="#actualites">${B('Toutes les actualités →','All news →')}</a></div><div class="grid" style="margin-top:20px">${news.map(cardArticle).join('')}</div></div></section>
<section class="eco-band"><div class="wrap" style="text-align:center"><p class="pledge">${B('Imprimons moins, plantons plus.','Print less, plant more.')}</p><h2>${B("Agir pour la planète, c'est maintenant",'Act for the planet, starting now')}</h2><p class="lead lt" style="margin:0 auto 22px">${B('Plantez, soutenez, rejoignez : chaque geste compte pour nos territoires.','Plant, support, join: every action counts for our lands.')}</p>
 <div class="row" style="justify-content:center"><a class="btn or" href="#contact">${B('Nous rejoindre','Join us')}</a><a class="btn" href="#contact">${B('Faire un don','Donate')}</a><a class="btn alt" href="#partenaires">${B('Devenir partenaire','Become a partner')}</a></div></div></section>`;
}
function aboutView(){
  const s=DB.site;
  const vals=lines(tr(s,'values')).map(l=>{const [t='',x='']=l.split('|');return `<div class="val"><h3>${esc(t)}</h3><p class="muted">${esc(x)}</p></div>`}).join('');
  const team=[...DB.team].sort((a,b)=>(a.order||0)-(b.order||0)).map(m=>`<div class="card"><img class="cover sq" src="${pic('team',m)}" alt=""><div class="body"><h3>${esc(m.name)}</h3><span class="pill bleu">${esc(tr(m,'role'))}</span><p class="muted small">${esc(tr(m,'bio'))}</p></div></div>`).join('');
  return `${pageHead(B('À propos','About'),tr(s,'orgName'))}
<section class="sec"><div class="wrap split"><div><h2>${B('Historique','History')}</h2><p>${esc(tr(s,'history'))}</p></div><img class="rounded" src="${art('history')}" alt=""></div></section>
<section class="sec alt"><div class="wrap grid2"><div class="box"><h2>${B('Mission','Mission')}</h2><p>${esc(tr(s,'mission'))}</p></div><div class="box"><h2>${B('Vision','Vision')}</h2><p>${esc(tr(s,'vision'))}</p></div></div></section>
<section class="sec"><div class="wrap"><h2>${B('Valeurs','Values')}</h2><div class="grid" style="margin-top:20px">${vals}</div></div></section>
<section class="sec alt"><div class="wrap"><h2>${B('Équipe dirigeante','Leadership team')}</h2><p class="muted">${B('Membres fictifs de démonstration.','Fictional demonstration members.')}</p><div class="grid" style="margin-top:20px">${team}</div></div></section>
<section class="sec"><div class="wrap"><h2>${B('Gouvernance','Governance')}</h2><div class="grid3" style="margin-top:20px">
 <div class="box"><h3>${B('Assemblée générale','General assembly')}</h3><p class="muted">${B('Réunion ordinaire chaque année au mois de novembre, pour approuver les comptes et le bilan.','Ordinary meeting every year in November, to approve the accounts and activity report.')}</p></div>
 <div class="box"><h3>${B("Conseil d'administration",'Board of directors')}</h3><p class="muted">${B('Sept postes : présidence, vice-présidence, coordination nationale, secrétariat général, trésorerie, conseil juridique et administration.','Seven seats: chair, vice-chair, national coordination, secretary general, treasury, legal adviser and director.')}</p></div>
 <div class="box"><h3>${B('Coordination nationale','National coordination')}</h3><p class="muted">${B('Gère les activités au quotidien, avec sept départements techniques et des bureaux de représentation par pays et région.','Runs day-to-day operations, with seven technical departments and country and regional representation offices.')}</p></div>
</div></div></section>
<section class="sec"><div class="wrap"><span class="leafline"></span><h2>${B("Nos douze domaines d'intervention",'Our twelve fields of action')}</h2><p class="lead">${B('Des solutions écologiques et sociales, pensées ensemble.','Ecological and social solutions, designed together.')}</p>${domainsGrid()}</div></section>`;
}
function programsView(){
  const list=DB.projects.filter(p=>!S.pcat||p.cat===S.pcat);
  const progs=[...new Set(DB.projects.map(p=>p.cat))];
  return `${pageHead(B('Nos programmes','Our programmes'),B("Quatre programmes regroupent nos domaines d'intervention.",'Four programmes bring together our fields of action.'))}
<section class="sec"><div class="wrap"><div class="chips" role="group" aria-label="${B('Filtrer par programme','Filter by programme')}">
 <button class="chip ${!S.pcat?'on':''}" data-act="pcat" data-v="">${B('Tous','All')}</button>
 ${progs.map(c=>`<button class="chip ${S.pcat===c?'on':''}" data-act="pcat" data-v="${esc(c)}">${esc(mp(c))}</button>`).join('')}
</div><div class="grid">${list.map(cardProject).join('')||`<p>${B('Aucun projet dans cette catégorie.','No project in this category.')}</p>`}</div></div></section>
<section class="eco-band"><div class="wrap"><h2>${B('Notre impact environnemental','Our environmental impact')}</h2><p class="lead lt">${B('Chiffres fictifs de démonstration, à remplacer par les données réelles.','Fictional demonstration figures, to be replaced with real data.')}</p>${ecoImpact()}</div></section>`;
}
function projetView(id){
  const p=DB.projects.find(x=>x.id===id);if(!p)return notFound(B('Projet introuvable.','Project not found.'));
  const gal=DB.media.filter(m=>m.category==='Projets').slice(0,6);
  return `${pageHead(esc(tr(p,'title')))}
<section class="sec"><div class="wrap"></div></section>
<section class="sec" style="padding-top:0"><div class="wrap split"><img class="rounded" src="${pic('projects',p)}" alt=""><div>
 <div class="row"><span class="pill">${esc(mp(p.cat))}</span><span class="pill ocre">${esc(mp(p.status))}</span></div>
 <p class="lead">${esc(tr(p,'summary'))}</p>
 <dl class="facts"><dt>${B("Zones d'intervention",'Areas of work')}</dt><dd>${esc(tr(p,'zones'))}</dd><dt>${B('Bénéficiaires','Beneficiaries')}</dt><dd>${nfmt(p.beneficiaries)}</dd><dt>${B('Budget indicatif','Indicative budget')}</dt><dd>${esc(p.budget)}</dd></dl>
</div></div></section>
<section class="sec alt"><div class="wrap grid2">
 <div class="box"><h2>${B('Objectifs','Objectives')}</h2><ul>${lines(tr(p,'objectives')).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
 <div class="box"><h2>${B('Résultats obtenus','Results achieved')}</h2><ul>${lines(tr(p,'results')).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
</div></section>
<section class="sec"><div class="wrap"><h2>${B('Galerie','Gallery')}</h2><div class="grid" style="margin-top:20px">${gal.map(cardMedia).join('')||`<p>${B('Aucune photo pour ce projet.','No photo for this project.')}</p>`}</div></div></section>`;
}
/* ---------- pages : actualités, publications, galerie, partenaires, contact ---------- */
function newsView(){
  const q=S.q.toLowerCase(),cats=[...new Set(DB.articles.map(a=>a.category))];
  const list=published(DB.articles).filter(a=>(!S.cat||a.category===S.cat)&&(!q||(tr(a,'title')+' '+tr(a,'excerpt')+' '+tr(a,'body')).toLowerCase().includes(q)));
  return `${pageHead(B('Actualités','News'),B('Nouvelles, événements et vie de la fondation.','News, events and life at the foundation.'))}
<section class="sec"><div class="wrap">
 <form data-form="search2" class="searchbox" role="search"><input name="q" value="${esc(S.q)}" placeholder="${B('Rechercher un article…','Search articles…')}" aria-label="${B('Rechercher un article','Search articles')}"><button class="btn sm">${B('Rechercher','Search')}</button></form>
 <div class="chips"><button class="chip ${!S.cat?'on':''}" data-act="acat" data-v="">${B('Toutes','All')}</button>${cats.map(c=>`<button class="chip ${S.cat===c?'on':''}" data-act="acat" data-v="${esc(c)}">${esc(mp(c))}</button>`).join('')}</div>
 <p class="muted">${list.length} ${B('article(s)','article(s)')}${S.q?` ${B('pour','for')} « ${esc(S.q)} »`:''}</p>
 <div class="grid">${list.map(cardArticle).join('')||`<p>${B('Aucun article trouvé.','No article found.')}</p>`}</div>
</div></section>`;
}
function articleView(id){
  const a=DB.articles.find(x=>x.id===id&&x.published!==false);if(!a)return notFound(B('Article introuvable.','Article not found.'));
  return `<article class="sec"><div class="wrap narrow">
 <a href="#actualites">${B('← Actualités','← News')}</a>
 <p class="kick" style="margin-top:18px"><span class="pill">${esc(mp(a.category))}</span> &nbsp;${fmt(a.date)} · ${a.views||0} ${B('lectures','views')}</p>
 <h1>${esc(tr(a,'title'))}</h1>
 <img class="rounded" src="${pic('articles',a)}" alt="" style="margin:20px 0">
 <p class="lead">${esc(tr(a,'excerpt'))}</p>
 ${String(tr(a,'body')||'').split(/\n+/).filter(Boolean).map(p=>`<p>${esc(p)}</p>`).join('')}
 <div class="share"><span class="muted">${B('Partager :','Share:')}</span>${shareLinks(tr(a,'title'))}<button class="btn sm alt" data-act="copy" data-text="${esc(location.href)}">${B('Copier le lien','Copy link')}</button></div>
</div></article>`;
}
function pubsView(){
  const types=['Rapport annuel','Rapport financier','Communiqué','Document technique'];
  const list=DB.publications.filter(p=>!S.pubType||p.type===S.pubType);
  return `${pageHead(B('Publications & ressources','Publications & resources'),B('Rapports, communiqués et documents téléchargeables.','Reports, press releases and downloadable documents.'))}
<section class="sec"><div class="wrap">
 <div class="chips"><button class="chip ${!S.pubType?'on':''}" data-act="ptype" data-v="">${B('Tous','All')}</button>${types.map(t=>`<button class="chip ${S.pubType===t?'on':''}" data-act="ptype" data-v="${esc(t)}">${esc(mp(t))}</button>`).join('')}</div>
 <div class="grid">${list.map(p=>`<article class="card"><img class="cover" src="${pic('publications',p)}" alt=""><div class="body"><span class="pill bleu">${esc(mp(p.type))}</span><h3>${esc(tr(p,'title'))}</h3><p class="muted">${esc(tr(p,'summary'))}</p><small class="muted">${fmt(p.date)} · ${esc(p.size)} · ${p.downloads||0} ${B('téléchargements','downloads')}</small><div><button class="btn sm" data-act="dl" data-id="${esc(p.id)}">${B('Télécharger','Download')}</button></div></div></article>`).join('')||`<p>${B('Aucune publication.','No publication.')}</p>`}</div>
</div></section>`;
}
function galleryView(){
  const tabs=[['photos',B('Photos','Photos')],['videos',B('Vidéos','Videos')],['events',B('Événements','Events')]];
  let body;
  if(S.gal==='events')body=`<div style="display:grid;gap:16px">${DB.events.map(e=>{const d=new Date(e.date+'T00:00:00');return `<div class="card event"><div class="date"><b>${d.getDate()}</b><span>${d.toLocaleDateString(loc(),{month:'short'})}</span></div><div class="body"><h3>${esc(tr(e,'title'))}</h3><p class="muted small">${esc(tr(e,'place'))} · ${fmt(e.date)}</p><p>${esc(tr(e,'description'))}</p></div></div>`}).join('')}</div>`;
  else if(S.gal==='videos')body=`<div class="grid">${DB.media.filter(m=>m.kind==='Vidéo').map(m=>`<div class="card"><img class="cover" src="${pic('media',m)}" alt=""><div class="body"><h3 style="font-size:1rem">${esc(tr(m,'title'))}</h3>${m.url?`<a class="btn sm" href="${esc(m.url)}" target="_blank" rel="noopener">${B('Voir la vidéo','Watch video')}</a>`:`<span class="pill gris">${B('Vidéo à ajouter','Video to be added')}</span>`}</div></div>`).join('')||`<p>${B('Aucune vidéo.','No video.')}</p>`}</div>`;
  else body=`<div class="grid">${DB.media.filter(m=>m.kind==='Photo').map(cardMedia).join('')||`<p>${B('Aucune photo.','No photo.')}</p>`}</div>`;
  return `${pageHead(B('Galerie','Gallery'),B('Photos, vidéos et événements de nos programmes.','Photos, videos and events from our programmes.'))}
<section class="sec"><div class="wrap"><div class="chips">${tabs.map(([k,l])=>`<button class="chip ${S.gal===k?'on':''}" data-act="gal" data-v="${k}">${l}</button>`).join('')}</div>${body}</div></section>`;
}
function partnersView(){
  const tests=DB.testimonials.map(t=>`<figure class="box" style="margin:0"><div class="row" style="margin-bottom:12px"><img src="${portrait(t.author)}" alt="" style="width:56px;height:56px;border-radius:50%"><div><b>${esc(t.author)}</b><div class="small muted">${esc(tr(t,'role'))}</div></div></div><blockquote style="margin:0;font-style:italic">« ${esc(tr(t,'quote'))} »</blockquote></figure>`).join('');
  return `${pageHead(B('Partenaires','Partners'),B('Ils nous font confiance et agissent avec nous.','They trust us and act alongside us.'))}
<section class="sec"><div class="wrap"><div class="grid">${DB.partners.map(p=>`<div class="card"><img class="cover" src="${pic('partners',p)}" alt="" style="aspect-ratio:16/9"><div class="body"><h3>${esc(p.name)}</h3><span class="pill">${esc(mp(p.type))}</span>${p.website?`<a href="${esc(p.website)}" target="_blank" rel="noopener">${B('Site web','Website')}</a>`:''}</div></div>`).join('')}</div></div></section>
<section class="sec alt"><div class="wrap"><h2>${B('Témoignages','Testimonials')}</h2><div class="grid" style="margin-top:20px">${tests}</div><p class="muted small">${B('Témoignages fictifs de démonstration.','Fictional demonstration testimonials.')}</p></div></section>
<section class="sec"><div class="wrap narrow" style="text-align:center"><h2>${B('Devenir partenaire','Become a partner')}</h2><p class="lead" style="margin:0 auto 20px">${B('Bailleurs, entreprises, institutions ou organisations de la société civile : construisons ensemble des solutions durables.','Donors, companies, institutions or civil society organisations: let us build lasting solutions together.')}</p><a class="btn or" href="#contact">${B('Nous écrire','Write to us')}</a></div></section>`;
}
function contactView(){
  const s=DB.site,mq=encodeURIComponent((s.mapLat&&s.mapLng)?`${s.mapLat},${s.mapLng}`:(s.mapQuery||tr(s,'address'))),wa=digits(s.whatsapp);
  const soc=[['Facebook',s.facebook],['X',s.x],['LinkedIn',s.linkedin]].map(([n,u])=>u?`<a class="btn sm alt" href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`:`<span class="pill gris">${n} : ${B('à compléter','to be completed')}</span>`).join(' ');
  return `${pageHead('Contact',B('Une question, un projet, un don ? Écrivez-nous.','A question, a project, a donation? Write to us.'))}
<section class="sec"><div class="wrap split"><div>
 <h2>${B('Écrivez-nous','Write to us')}</h2>
 <form data-form="contact" class="box" style="display:flex;flex-direction:column;gap:14px">
  <div class="fgrid"><label>${B('Nom','Name')}<input name="name" required></label><label>E-mail<input name="email" type="email" required></label></div>
  <label>${B('Objet','Subject')}<select name="subject"><option value="Adhésion">${B('Adhésion','Membership')}</option><option value="Don">${B('Don','Donation')}</option><option value="Partenariat">${B('Partenariat','Partnership')}</option><option value="Information générale">${B('Information générale','General information')}</option></select></label>
  <label>${B('Message','Message')}<textarea name="message" required></textarea></label>
  <div class="row"><button class="btn">${B('Envoyer le message','Send message')}</button></div>
 </form>
</div><div class="box">
 <h3>${B('Coordonnées','Contact details')}</h3>
 <ul class="info"><li>${esc(tr(s,'address'))}</li><li>${B('Téléphone','Phone')} : ${esc(s.phone1)}${s.phone2?' · '+esc(s.phone2):''}</li><li>E-mail : ${s.email?esc(s.email):`<em>${B('à compléter','to be completed')}</em>`}</li></ul>
 ${wa?`<a class="btn" href="https://wa.me/${wa}" target="_blank" rel="noopener">${B('Écrire sur WhatsApp','Write on WhatsApp')}</a>`:''}
 <h3 style="margin-top:20px">${B('Réseaux sociaux','Social media')}</h3><div class="row">${soc}</div>
</div></div></section>
<section class="sec alt"><div class="wrap split"><div><h2>${B('Nous trouver','Find us')}</h2><p>${esc(tr(s,'address'))}</p><a class="btn alt" href="https://www.google.com/maps/search/?api=1&query=${mq}" target="_blank" rel="noopener">${B('Ouvrir dans Google Maps','Open in Google Maps')}</a></div>${s.mapImage?`<img class="map" src="${esc(fileURL(s.mapImage))}" alt="${esc(tr(s,'mapLabel'))}">`:mapSVG(tr(s,'mapLabel')||tr(s,'address'))}</div></section>
<section class="sec"><div class="wrap narrow"><h2>Newsletter</h2><form data-form="news" class="row"><input type="email" name="email" placeholder="${B('Votre e-mail','Your e-mail')}" required aria-label="${B('Adresse e-mail','E-mail address')}"><button class="btn">${B("S'abonner",'Subscribe')}</button></form></div></section>`;
}
const VIEWS={accueil:homeView,apropos:aboutView,actualites:newsView,publications:pubsView,galerie:galleryView,partenaires:partnersView,contact:contactView};
/* ---------- galerie & publications : vidéos et fichiers joints ---------- */
const videoCard=m=>`<div class="card">${m.video
  ?`<video controls preload="metadata" poster="${pic('media',m)}" src="${esc(fileURL(m.video))}" style="width:100%;aspect-ratio:16/10;background:#000"></video>`
  :`<img class="cover" src="${pic('media',m)}" alt="">`}
 <div class="body"><h3 style="font-size:1rem">${esc(tr(m,'title'))}</h3>${m.video?'':m.url
  ?`<a class="btn sm" href="${esc(m.url)}" target="_blank" rel="noopener">${B('Voir la vidéo','Watch video')}</a>`
  :`<span class="pill gris">${B('Vidéo à ajouter','Video to be added')}</span>`}</div></div>`;

VIEWS.galerie=function(){
  const tabs=[['photos',B('Photos','Photos')],['videos',B('Vidéos','Videos')],['events',B('Événements','Events')]];
  let body;
  if(S.gal==='events')body=`<div style="display:grid;gap:16px">${DB.events.map(e=>{const d=new Date(e.date+'T00:00:00');return `<div class="card event"><div class="date"><b>${d.getDate()}</b><span>${d.toLocaleDateString(loc(),{month:'short'})}</span></div><div class="body"><h3>${esc(tr(e,'title'))}</h3><p class="muted small">${esc(tr(e,'place'))} · ${fmt(e.date)}</p><p>${esc(tr(e,'description'))}</p></div></div>`}).join('')}</div>`;
  else if(S.gal==='videos')body=`<div class="grid">${DB.media.filter(m=>m.kind==='Vidéo').map(videoCard).join('')||`<p>${B('Aucune vidéo.','No video.')}</p>`}</div>`;
  else body=`<div class="grid">${DB.media.filter(m=>m.kind==='Photo').map(cardMedia).join('')||`<p>${B('Aucune photo.','No photo.')}</p>`}</div>`;
  return `${pageHead(B('Galerie','Gallery'),B('Photos, vidéos et événements de nos programmes.','Photos, videos and events from our programmes.'))}
<section class="sec"><div class="wrap"><div class="chips">${tabs.map(([k,l])=>`<button class="chip ${S.gal===k?'on':''}" data-act="gal" data-v="${k}">${l}</button>`).join('')}</div>${body}</div></section>`;
};

VIEWS.publications=function(){
  const types=['Rapport annuel','Rapport financier','Communiqué','Document technique'];
  const list=DB.publications.filter(p=>!S.pubType||p.type===S.pubType);
  return `${pageHead(B('Publications & ressources','Publications & resources'),B('Rapports, communiqués et documents téléchargeables.','Reports, press releases and downloadable documents.'))}
<section class="sec"><div class="wrap">
 <div class="chips"><button class="chip ${!S.pubType?'on':''}" data-act="ptype" data-v="">${B('Tous','All')}</button>${types.map(t=>`<button class="chip ${S.pubType===t?'on':''}" data-act="ptype" data-v="${esc(t)}">${esc(mp(t))}</button>`).join('')}</div>
 <div class="grid">${list.map(p=>`<article class="card"><img class="cover" src="${pic('publications',p)}" alt=""><div class="body"><span class="pill bleu">${esc(mp(p.type))}</span><h3>${esc(tr(p,'title'))}</h3><p class="muted">${esc(tr(p,'summary'))}</p><small class="muted">${fmt(p.date)} · ${esc(p.size)} · ${p.downloads||0} ${B('téléchargements','downloads')}</small><div class="row"><button class="btn sm" data-act="dl" data-id="${esc(p.id)}">${B('Consulter','View')}</button>${p.file?`<a class="btn sm alt" href="${esc(fileURL(p.file))}" target="_blank" rel="noopener">${B('Ouvrir le PDF','Open PDF')}</a>`:''}</div></div></article>`).join('')||`<p>${B('Aucune publication.','No publication.')}</p>`}</div>
</div></section>`;
};
/* ---------- admin : permissions ---------- */
function canSee(k){
  const u=S.user;if(!u)return false;
  const sa=u.role==='superadmin',ad=sa||u.role==='admin';
  if(k==='dash')return true;
  if(k==='users')return sa;
  if(['site','audit','backup'].includes(k))return ad;
  if(ad)return true;
  return (PERMS[u.role]||[]).includes(k);
}
function loginView(){
  return `<div class="login"><form data-form="login" aria-label="Connexion">
 ${LOGO}<h2>Espace administrateur</h2>
 <p class="muted small">Démonstration : les comptes ci-dessous utilisent le mot de passe « demo ». Cette version ne remplace pas une authentification serveur.</p>
 <label>E-mail<input type="email" name="email" value="superadmin@fomina.demo" required></label>
 <label>Mot de passe<input type="password" name="password" value="demo" required></label>
 <div class="row"><button class="btn">Se connecter</button><a href="#accueil">← Retour au site</a></div>
 <p class="small muted" style="margin:0">Comptes : superadmin@fomina.demo · admin@fomina.demo · editeur@fomina.demo · communication@fomina.demo</p>
 <span class="note"></span>
</form></div>`;
}
function adminView(){
  const u=S.user;
  if(!canSee(S.sec))S.sec='dash';
  const nav=SECS.filter(([k])=>canSee(k)).map(([k,l])=>`<button class="${S.sec===k?'on':''}" data-act="sec" data-v="${k}">${l}</button>`).join('');
  const body=S.sec==='dash'?dashView():S.sec==='site'?siteView():S.sec==='audit'?auditView():S.sec==='backup'?backupView():(S.sec==="library"?libraryView():crudView(S.sec));
  return `<div class="admin">
 <aside>
  <div class="who"><b>${esc(u.name)}</b><span>${esc(ROLES[u.role])}</span></div>
  <nav aria-label="Sections de l'administration">${nav}</nav>
  <a href="#accueil">Voir le site</a>
  <button class="btn sm gris" data-act="logout">Déconnexion</button>
 </aside>
 <section class="main">${body}</section>
</div>`;
}

/* ---------- dashboard ---------- */
const kpi=(l,v)=>`<div class="kpi"><span>${l}</span><b>${v}</b></div>`;
function dashView(){
  const views=DB.stats.views,tot=Object.values(views).reduce((a,b)=>a+b,0),max=Math.max(1,...Object.values(views));
  const bars=Object.entries(views).sort((a,b)=>b[1]-a[1]).map(([p,n])=>`<div class="barrow"><span>${esc(p)}</span><div class="bbar"><i style="width:${(n/max*100).toFixed(1)}%"></i></div><b>${n}</b></div>`).join('')||'<p class="muted">Aucune donnée.</p>';
  const pop=[...DB.articles].sort((a,b)=>(b.views||0)-(a.views||0)).slice(0,5).map(a=>`<li><a href="#article-${esc(a.id)}">${esc(a.title)}</a> <span class="muted small">${a.views||0} lectures</span></li>`).join('');
  const dls=DB.publications.reduce((s,p)=>s+(p.downloads||0),0);
  const unread=DB.messages.filter(m=>!m.read).length;
  const act=DB.audit.slice(0,8).map(a=>`<li><b>${esc(a.user)}</b> : ${esc(a.action)} ${esc(a.label)} <span class="muted small">${new Date(a.at).toLocaleString(loc())}</span></li>`).join('')||'<li class="muted">Aucune activité.</li>';
  const notif=DB.outbox.slice(0,5).map(n=>`<li>${esc(n.subject)} <span class="muted small">→ ${esc(n.to)}</span></li>`).join('')||'<li class="muted">Aucune notification.</li>';
  return `<div class="head"><h2>Tableau de bord</h2></div>
<p class="muted small">Indicateurs calculés à partir des interactions de cette démonstration.</p>
<div class="kpis">${kpi('Visiteurs (sessions)',DB.stats.visits)}${kpi('Pages vues',tot)}${kpi('Téléchargements',dls)}${kpi('Messages non lus',unread)}${kpi('Abonnés newsletter',DB.subscribers.length)}${kpi('Projets',DB.projects.length)}</div>
<div class="two"><div class="box"><h3>Consultations par page</h3>${bars}</div><div class="box"><h3>Articles populaires</h3><ol>${pop||'<li class="muted">Aucun article.</li>'}</ol></div></div>
<div class="two"><div class="box"><h3>Activité récente des administrateurs</h3><ul class="plain">${act}</ul></div><div class="box"><h3>Notifications e-mail (simulées)</h3><ul class="plain">${notif}</ul></div></div>`;
}

/* ---------- CRUD ---------- */
function cell(k,o,c){
  const v=o[c];
  if(k==='users'&&c==='role')return esc(ROLES[v]||v);
  if(c==='date')return esc(fmt(v));
  if(typeof v==='boolean')return v?'Oui':'Non';
  return esc(v??'');
}
function crudView(k){
  const sc=SCHEMA[k],list=DB[k]||[];
  const rows=list.map(o=>`<tr>${sc.cols.map(c=>`<td data-label="${esc(LBL[c]||c)}">${cell(k,o,c)}</td>`).join('')}<td class="acts"><button class="btn sm alt" data-act="edit" data-col="${k}" data-id="${esc(o.id)}">Modifier</button> <button class="btn sm del" data-act="del" data-col="${k}" data-id="${esc(o.id)}">Supprimer</button></td></tr>`).join('');
  return `<div class="head"><h2>${sc.t}</h2><button class="btn" data-act="new" data-col="${k}">+ Ajouter</button></div>
<p class="muted small">${list.length} élément(s). Les modifications sont enregistrées dans le journal.</p>
<div class="tablewrap"><table><thead><tr>${sc.cols.map(c=>`<th>${LBL[c]||c}</th>`).join('')}<th></th></tr></thead><tbody>${rows||`<tr><td colspan="${sc.cols.length+1}">Aucun élément.</td></tr>`}</tbody></table></div>`;
}
function imgField(col,key,label,v,o){
  const src=fileURL(v)||defPic(col,o);
  return `<div class="imgf wide"><span class="lbl">${esc(label)}</span><img data-prev="${esc(key)}" src="${esc(src)}" alt="">
 <input type="hidden" name="${esc(key)}" value="${esc(v)}">
 <div class="row"><label class="filebtn">Téléverser une image<input type="file" accept="image/*" data-img="${esc(key)}"></label>
 <button type="button" class="btn sm alt" data-act="regen" data-k="${esc(key)}">Générer une nouvelle illustration</button>
 <button type="button" class="btn sm gris" data-act="imgreset" data-k="${esc(key)}">Revenir à l'illustration par défaut</button></div></div>`;
}
function fieldBase(col,o,[key,t,label,opts]){
  const v=o[key]??(t==='bool'?key!=='read':t==='number'?0:t==='date'?today():'');
  if(t==='bool')return `<label class="chk"><input type="checkbox" name="${key}"${v?' checked':''}> ${esc(label)}</label>`;
  if(t==='image')return imgField(col,key,label,v,o);
  if(t==='select')return `<label>${esc(label)}<select name="${key}">${opts.map(op=>{const [val,lab]=Array.isArray(op)?op:[op,op];return `<option value="${esc(val)}"${val===v?' selected':''}>${esc(lab)}</option>`}).join('')}</select></label>`;
  if(t==='textarea'||t==='lines')return `<label class="wide">${esc(label)}<textarea name="${key}" rows="4">${esc(v)}</textarea></label>`;
  const type=t==='number'?'number':t==='email'?'email':t==='url'?'url':t==='date'?'date':'text';
  return `<label>${esc(label)}<input type="${type}" name="${key}" value="${esc(v)}"${t==='number'?' min="0"':''}></label>`;
}
function formModal(k,o){
  const sc=SCHEMA[k],isNew=!o;o=o||{};
  const body=sc.f.map(fd=>field(k,o,fd)).join('');
  modal(`<form data-form="crud" data-col="${k}" data-id="${esc(o.id||'')}">
 <h3>${isNew?'Ajouter':'Modifier'} : ${sc.nm}</h3>
 <div class="fgrid">${body}</div>
 <div class="row end" style="margin-top:16px"><button type="button" class="btn gris" data-act="close">Annuler</button><button class="btn">Enregistrer</button></div>
 <span class="note"></span></form>`,true);
}
function delItem(k,id){
  const o=DB[k].find(x=>x.id===id);if(!o)return;
  const label=o.title||o.name||o.email||o.subject||o.author||'cet élément';
  ask(`Supprimer « ${label} » ? Cette action est enregistrée dans le journal.`).then(ok=>{
    if(!ok)return;
    DB[k]=DB[k].filter(x=>x.id!==id);
    log('Suppression',k,label);save();render();
  });
}
function resetDemo(){
  ask('Réinitialiser toutes les données de démonstration ? Vos modifications seront perdues.').then(ok=>{
    if(!ok)return;DB=seed();save();S.sec='dash';render();
  });
}

/* ---------- site settings, journal, backup ---------- */
function siteView(){
  const s=DB.site;
  return `<div class="head"><h2>Paramètres du site</h2></div>
<p class="muted small">Ces textes alimentent l'accueil, la page À propos, le pied de page et la page Contact.</p>
<form data-form="site" class="box"><div class="fgrid">${SITE_FIELDS.map(fd=>field('site',s,fd)).join('')}</div>
 <div class="row end" style="margin-top:16px"><button class="btn">Enregistrer les paramètres</button></div><span class="note"></span></form>`;
}
function auditView(){
  const rows=DB.audit.map(a=>`<tr><td data-label="Date">${new Date(a.at).toLocaleString(loc())}</td><td data-label="Utilisateur">${esc(a.user)}</td><td data-label="Action">${esc(a.action)}</td><td data-label="Section">${esc(SCHEMA[a.col]?SCHEMA[a.col].t:(a.col||''))}</td><td data-label="Détail">${esc(a.label)}</td></tr>`).join('');
  return `<div class="head"><h2>Journal d'activité</h2></div>
<p class="muted small">Qui a modifié quoi, et quand.</p>
<div class="tablewrap"><table><thead><tr><th>Date</th><th>Utilisateur</th><th>Action</th><th>Section</th><th>Détail</th></tr></thead><tbody>${rows||'<tr><td colspan="5">Aucune activité.</td></tr>'}</tbody></table></div>`;
}
function backupView(){
  return `<div class="head"><h2>Sauvegarde des données</h2></div>
<p class="muted small">Cette démonstration ne peut pas télécharger de fichier. Copiez la sauvegarde ci-dessous et conservez-la hors de ce navigateur.</p>
<textarea readonly rows="8" id="bk">${esc(JSON.stringify(DB))}</textarea>
<div class="row" style="margin:12px 0 24px"><button class="btn" data-act="copy" data-text-from="bk">Copier la sauvegarde</button></div>
<h3>Restaurer une sauvegarde</h3>
<form data-form="restore"><textarea name="json" rows="6" placeholder="Collez ici une sauvegarde JSON"></textarea>
 <div class="row" style="margin-top:10px"><button class="btn or">Restaurer</button></div><span class="note"></span></form>
<h3 style="margin-top:28px">Réinitialiser la démonstration</h3>
<button class="btn del" data-act="reset">Réinitialiser les données</button>`;
}
/* ---------- fichiers joints : images, vidéos, PDF (jusqu'à 30 Mo, stockés dans IndexedDB) ---------- */
const FILE_MAX=30e6;
const insertAfter=(c,key,fd)=>{const i=SCHEMA[c].f.findIndex(f=>f[0]===key);SCHEMA[c].f.splice(i+1,0,fd)};
insertAfter('media','image',['video','video','Fichier vidéo joint (mp4 ou webm, 30 Mo max)','video/*']);
insertAfter('publications','content',['file','file','Fichier PDF joint (30 Mo max)','application/pdf']);

/* stockage : les fichiers vont dans IndexedDB, le JSON ne garde qu'une référence "idb:clé" */
let IDB=null;
const BLOB={};            // clé -> URL locale (blob:) utilisable dans les images, vidéos et liens
const isRef=v=>typeof v==='string'&&v.startsWith('idb:');
function fileURL(v){return isRef(v)?(BLOB[v.slice(4)]||''):(v||'')}
function idbOpen(){return new Promise((ok,ko)=>{if(IDB)return ok(IDB);const r=indexedDB.open('fomina-files',1);r.onupgradeneeded=()=>r.result.createObjectStore('files');r.onsuccess=()=>{IDB=r.result;ok(IDB)};r.onerror=()=>ko(r.error)})}
async function idbPut(key,blob){const db=await idbOpen();return new Promise((ok,ko)=>{const tx=db.transaction('files','readwrite');tx.objectStore('files').put(blob,key);tx.oncomplete=()=>ok();tx.onerror=()=>ko(tx.error)})}
async function idbGet(key){const db=await idbOpen();return new Promise((ok,ko)=>{const q=db.transaction('files').objectStore('files').get(key);q.onsuccess=()=>ok(q.result);q.onerror=()=>ko(q.error)})}
// au démarrage : charge tous les fichiers référencés dans les données
async function preloadFiles(){
  const refs=new Set();
  const walk=o=>Object.values(o).forEach(v=>{if(isRef(v))refs.add(v.slice(4));else if(Array.isArray(v))v.forEach(x=>x&&typeof x==='object'&&walk(x));else if(v&&typeof v==='object')walk(v)});
  walk(DB);
  for(const k of refs){try{const b=await idbGet(k);if(b)BLOB[k]=URL.createObjectURL(b)}catch(e){}}
}

function fileField(key,label,v,t,accept){
  const isVid=t==='video',src=fileURL(v);
  const prev=isVid
    ?`<video data-prev="${esc(key)}" controls ${src?'':'hidden'} src="${esc(src)}" style="width:100%;max-width:420px;border-radius:10px;background:#000"></video>`
    :`<a data-prev="${esc(key)}" ${src?'':'hidden'} href="${esc(src)}" target="_blank" rel="noopener" class="pill">Fichier joint : ouvrir</a>`;
  return `<div class="imgf wide"><span class="lbl">${esc(label)}</span>${prev}
 <p class="muted small" data-empty="${esc(key)}" ${src?'hidden':''}>Aucun fichier joint.</p>
 <input type="hidden" name="${esc(key)}" value="${esc(v)}">
 <div class="row"><label class="filebtn">${isVid?'Joindre une vidéo':'Joindre un fichier'}<input type="file" accept="${esc(accept)}" data-img="${esc(key)}"></label>
 <button type="button" class="btn sm gris" data-act="filereset" data-k="${esc(key)}">Retirer le fichier</button></div></div>`;
}
// champs vidéo et fichier : rendu dédié ; les autres types passent par l'affichage existant
function field(col,o,fd){
  if(fd[1]==='video'||fd[1]==='file')return fileField(fd[0],fd[2],o[fd[0]]??'',fd[1],fd[3]||'*/*');
  return fieldBase(col,o,fd);
}
function setPrev(form,k,src){
  const p=form.querySelector(`[data-prev="${k}"]`);if(!p)return;
  if(p.tagName==='A')p.href=src;else p.src=src;
  p.hidden=false;
  const em=form.querySelector(`[data-empty="${k}"]`);if(em)em.hidden=true;
}
document.addEventListener('change',async e=>{
  const el=e.target;
  if(!el.matches||!el.matches('input[type=file][data-img]'))return;
  const file=el.files&&el.files[0];if(!file)return;
  const form=el.closest('form'),accept=el.accept||'',k=el.dataset.img;
  if(file.size>FILE_MAX){note(form,B('Fichier trop lourd (maximum 30 Mo).','File too large (maximum 30 MB).'));el.value='';return}
  if(accept.includes('video')&&!file.type.startsWith('video/')){note(form,B('Le fichier doit être une vidéo.','The file must be a video.'));el.value='';return}
  if(accept.includes('pdf')&&file.type!=='application/pdf'){note(form,B('Le fichier doit être un PDF.','The file must be a PDF.'));el.value='';return}
  if(accept.startsWith('image')&&!file.type.startsWith('image/')){note(form,B("Le fichier doit être une image.",'The file must be an image.'));el.value='';return}
  try{
    const key=uid('f');
    await idbPut(key,file);
    BLOB[key]=URL.createObjectURL(file);
    form.querySelector(`[name="${k}"]`).value='idb:'+key;
    setPrev(form,k,BLOB[key]);
    note(form,B('Fichier joint. Pensez à enregistrer le formulaire.','File attached. Remember to save the form.'),true);
  }catch(err){note(form,B("Impossible d'enregistrer le fichier dans ce navigateur.",'Unable to store the file in this browser.'))}
});
document.addEventListener('click',e=>{
  const t=e.target.closest&&e.target.closest('[data-act="filereset"]');if(!t)return;
  const form=t.closest('form'),k=t.dataset.k;
  form.querySelector(`[name="${k}"]`).value='';
  const p=form.querySelector(`[data-prev="${k}"]`);
  if(p){p.removeAttribute('src');p.removeAttribute('href');p.hidden=true}
  const em=form.querySelector(`[data-empty="${k}"]`);if(em)em.hidden=false;
});
/* ---------- bibliothèque d'images centralisée (réutilisable dans tout le site) ---------- */
SCHEMA.library={t:'Bibliothèque d\'images',nm:'image',cols:['name','alt'],f:[['name','text','Nom du fichier'],['alt','text','Texte alternatif (décrit l\'image pour les lecteurs d\'écran)']]};
PERMS.editor.push('library');PERMS.comm.push('library');
SECS.splice(SECS.findIndex(s=>s[0]==='media')+1,0,['library','Bibliothèque d\'images']);

async function idbDel(key){const db=await idbOpen();return new Promise((ok,ko)=>{const tx=db.transaction('files','readwrite');tx.objectStore('files').delete(key);tx.oncomplete=()=>ok();tx.onerror=()=>ko(tx.error)})}
// nombre d'emplacements du site qui utilisent cette image
function libUses(key){
  let n=0;const ref='idb:'+key;
  const walk=o=>Object.values(o).forEach(v=>{if(v===ref)n++;else if(Array.isArray(v))v.forEach(x=>x&&typeof x==='object'&&walk(x));else if(v&&typeof v==='object')walk(v)});
  walk(DB);return n;
}
function libraryView(){
  const cards=DB.library.map(it=>`<div class="card"><img class="cover" src="${esc(fileURL('idb:'+it.key))}" alt="${esc(it.alt)}"><div class="body">
   <b>${esc(it.name)}</b><span class="small muted">${esc(it.alt||'Sans texte alternatif')}</span><span class="small muted">${libUses(it.key)} utilisation(s)</span>
   <div class="row"><button class="btn sm alt" data-act="edit" data-col="library" data-id="${esc(it.id)}">Modifier</button>
   <label class="btn sm gris filebtn">Remplacer<input type="file" accept="image/*" data-libreplace="${esc(it.id)}"></label>
   <button class="btn sm del" data-act="del" data-col="library" data-id="${esc(it.id)}">Supprimer</button></div></div></div>`).join('');
  return `<div class="head"><h2>Bibliothèque d'images</h2><label class="btn filebtn">+ Importer des images<input type="file" accept="image/*" multiple data-libup></label></div>
<p class="muted small">Ces images peuvent être réutilisées dans toutes les sections du site. Formats : JPEG, PNG, WebP ; 30 Mo maximum par image.</p>
<div class="grid" style="margin-top:18px">${cards||'<p>Aucune image dans la bibliothèque.</p>'}</div>`;
}

// ajout, remplacement et suppression
async function libAdd(files){
  for(const f of files){
    if(!f.type.startsWith('image/')||f.size>FILE_MAX)continue;
    const key=uid('l');await idbPut(key,f);BLOB[key]=URL.createObjectURL(f);
    DB.library.unshift({id:uid('li'),key,name:f.name,alt:'',size:f.size,created:today()});
  }
  save();log('Ajout','library',files.length+' image(s)');render();
}
document.addEventListener('change',async e=>{
  const el=e.target;if(!el.matches)return;
  if(el.matches('input[data-libup]')){await libAdd([...el.files]);return}
  if(el.matches('input[data-libreplace]')){
    const it=DB.library.find(x=>x.id===el.dataset.libreplace),f=el.files[0];
    if(!it||!f||!f.type.startsWith('image/')||f.size>FILE_MAX)return;
    await idbPut(it.key,f);BLOB[it.key]=URL.createObjectURL(f);it.name=f.name;
    save();log('Remplacement','library',it.name);render();
  }
});

// suppression : prévient si l'image est utilisée
function delItem(k,id){
  const o=DB[k].find(x=>x.id===id);if(!o)return;
  if(k==='library'){
    const n=libUses(o.key);
    ask(n?`Cette image est utilisée à ${n} endroit(s) du site. Elle en disparaîtra. Supprimer ?`:`Supprimer « ${o.name} » ?`).then(async ok=>{
      if(!ok)return;
      DB.library=DB.library.filter(x=>x.id!==id);
      try{await idbDel(o.key)}catch(e){}
      delete BLOB[o.key];log('Suppression','library',o.name);save();render();
    });
    return;
  }
  const label=o.title||o.name||o.email||o.subject||o.author||'cet élément';
  ask(`Supprimer « ${label} » ? Cette action est enregistrée dans le journal.`).then(ok=>{
    if(!ok)return;
    DB[k]=DB[k].filter(x=>x.id!==id);log('Suppression',k,label);save();render();
  });
}

// champ image : bouton « Choisir dans la bibliothèque » (panneau affiché sous le champ, sans quitter le formulaire)
function imgField(col,key,label,v,o){
  const src=fileURL(v)||defPic(col,o);
  return `<div class="imgf wide"><span class="lbl">${esc(label)}</span><img data-prev="${esc(key)}" src="${esc(src)}" alt="">
 <input type="hidden" name="${esc(key)}" value="${esc(v)}">
 <div class="row"><label class="filebtn">Téléverser une image<input type="file" accept="image/*" data-img="${esc(key)}"></label>
 <button type="button" class="btn sm alt" data-act="libpick" data-k="${esc(key)}">Choisir dans la bibliothèque</button>
 <button type="button" class="btn sm alt" data-act="regen" data-k="${esc(key)}">Générer une illustration</button>
 <button type="button" class="btn sm gris" data-act="imgreset" data-k="${esc(key)}">Revenir à l'illustration par défaut</button></div></div>`;
}
document.addEventListener('click',e=>{
  const t=e.target.closest&&e.target.closest('[data-act="libpick"],[data-act="libchoose"]');if(!t)return;
  if(t.dataset.act==='libpick'){
    const box=t.closest('.imgf'),k=t.dataset.k;
    const old=box.querySelector('.libpanel');if(old){old.remove();return}
    const p=document.createElement('div');p.className='libpanel';
    p.style.cssText='display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px;margin-top:8px';
    p.innerHTML=DB.library.map(it=>`<button type="button" data-act="libchoose" data-key="${esc(it.key)}" data-k="${esc(k)}" style="border:0;padding:0;cursor:pointer;background:none;text-align:left"><img src="${esc(fileURL('idb:'+it.key))}" alt="${esc(it.alt)}" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px;border:1px solid #ddd"><span class="small">${esc(it.name)}</span></button>`).join('')||'<p class="small muted">Bibliothèque vide : importez des images dans la section « Bibliothèque d\'images ».</p>';
    box.appendChild(p);return;
  }
  const form=t.closest('form'),k=t.dataset.k;
  form.querySelector(`[name="${k}"]`).value='idb:'+t.dataset.key;
  setPrev(form,k,fileURL('idb:'+t.dataset.key));
  t.closest('.libpanel').remove();
});

/* titre de la section « Projets » de l'accueil : modifiable dans Paramètres du site */
SITE_FIELDS.push(['projTitle','text','Titre de la section « Projets » sur l\'accueil'],['projTitle_en','text','Titre de la section « Projets » sur l\'accueil (anglais)']);
/* bloc « Le saviez-vous ? » de l'accueil : modifiable dans Paramètres du site */
SITE_FIELDS.push(['funKicker','text','Sur-titre du bloc « Le saviez-vous ? »'],['funKicker_en','text','Sur-titre du bloc (anglais)'],['funTitle','text','Titre du bloc'],['funTitle_en','text','Titre du bloc (anglais)'],['funText','textarea','Texte du bloc'],['funText_en','textarea','Texte du bloc (anglais)'],['funButton','text','Libellé du bouton'],['funButton_en','text','Libellé du bouton (anglais)'],['funLink','url','Lien du bouton (ex. #contact)'],['funImage','image','Image du bloc']);
/* localisation de la page Contact : modifiable dans Paramètres du site */
SITE_FIELDS.push(['address_en','text','Adresse (anglais)'],['mapLabel','text','Libellé sur la carte'],['mapLabel_en','text','Libellé sur la carte (anglais)'],['mapLat','text','Latitude (optionnel, pour le lien Google Maps)'],['mapLng','text','Longitude (optionnel, pour le lien Google Maps)'],['mapImage','image','Image de la carte (remplace le plan schématique, optionnel)']);
/* pied de page : modifiable dans Paramètres du site */
SITE_FIELDS.push(['footerLogo','image','Logo du pied de page (optionnel, sinon logo par défaut)'],
['footerSlogan','text','Slogan du pied de page'],['footerSlogan_en','text','Slogan du pied de page (anglais)'],
['footerNavTitle','text','Titre de la colonne de liens'],['footerNavTitle_en','text','Titre de la colonne de liens (anglais)'],
['footerNav','textarea','Liens du pied de page (Libellé|page, une ligne par lien ; pages : accueil, apropos, actualites, publications, galerie, partenaires, contact)'],['footerNav_en','textarea','Liens du pied de page (anglais, même format)'],
['footerContactTitle','text','Titre de la colonne contact'],['footerContactTitle_en','text','Titre de la colonne contact (anglais)'],
['footerNewsTitle','text','Titre de la colonne newsletter'],['footerNewsTitle_en','text','Titre de la colonne newsletter (anglais)'],
['footerNewsText','textarea','Texte d\'introduction de la newsletter (optionnel)'],['footerNewsText_en','textarea','Texte d\'introduction de la newsletter (anglais)'],
['footerNewsPlaceholder','text','Texte d\'aide du champ e-mail'],['footerNewsPlaceholder_en','text','Texte d\'aide du champ e-mail (anglais)'],
['footerNewsButton','text','Libellé du bouton newsletter'],['footerNewsButton_en','text','Libellé du bouton newsletter (anglais)'],
['footerCopy','text','Ligne de copyright'],['footerCopy_en','text','Ligne de copyright (anglais)'],
['footerCredit','text','Mention « réalisé par »'],['footerCredit_en','text','Mention « réalisé par » (anglais)'],
['footerCreditName','text','Nom du réalisateur (vide = pas de mention)'],['footerCreditUrl','url','Lien du réalisateur']);
/* ---------- form handlers ---------- */
const F={
  search(f){const q=(new FormData(f).get('q')||'').trim();S.q=q;S.cat='';if(location.hash==='#actualites')render();else location.hash='#actualites'},
  search2(f){S.q=(new FormData(f).get('q')||'').trim();render()},
  contact(f){
    const d=Object.fromEntries(new FormData(f));
    if(!(d.name||'').trim()||!isMail(d.email)||!(d.message||'').trim())return note(f,B('Merci de renseigner votre nom, un e-mail valide et votre message.','Please enter your name, a valid e-mail address and your message.'));
    const subject=d.subject||'Information générale';
    DB.messages.unshift({id:uid('m'),name:d.name.trim(),email:d.email.trim(),subject,message:d.message.trim(),date:today(),read:false});
    DB.outbox.unshift({to:'Équipe de communication',subject:'Nouveau message : '+subject+' (simulé)',at:new Date().toISOString()});
    save();f.reset();note(f,B('Merci ! Votre message a bien été reçu. Notre équipe vous répondra rapidement.','Thank you! Your message has been received. Our team will reply soon.'),true);
  },
  news(f){
    const e=(new FormData(f).get('email')||'').trim();
    if(!isMail(e))return note(f,B('Adresse e-mail invalide.','Invalid e-mail address.'));
    if(DB.subscribers.some(s=>s.email===e))return note(f,B('Vous êtes déjà abonné(e).','You are already subscribed.'),true);
    DB.subscribers.unshift({id:uid('s'),email:e,date:today()});
    DB.outbox.unshift({to:e,subject:'Bienvenue à la newsletter FOMINA-ONGD (simulé)',at:new Date().toISOString()});
    save();f.reset();note(f,B('Merci, votre abonnement est enregistré.','Thank you, your subscription is saved.'),true);
  },
  login(f){
    const d=new FormData(f);
    const u=DB.users.find(x=>x.email===(d.get('email')||'').trim()&&x.password===d.get('password')&&x.active);
    if(!u)return note(f,'Identifiants incorrects ou compte inactif.');
    S.user=u;S.sec='dash';log('Connexion','users',u.name);render();
  },
  crud(f){
    const k=f.dataset.col,id=f.dataset.id,sc=SCHEMA[k],d={};
    for(const [key,t] of sc.f){
      const el=f.querySelector(`[name="${key}"]`);if(!el)continue;
      d[key]=t==='bool'?el.checked:t==='number'?(Number(el.value)||0):el.value.trim();
    }
    if(k==='users'&&id&&!d.password)delete d.password;
    const label=d.title||d.name||d.author||d.email||d.subject||'';
    if(!label)return note(f,'Le champ principal est obligatoire.');
    if(id){const o=DB[k].find(x=>x.id===id);if(o)Object.assign(o,d);log('Modification',k,label)}
    else{DB[k].unshift({id:uid(k.slice(0,2)),views:0,downloads:0,...d});log('Création',k,label)}
    save();closeModal();render();
  },
  site(f){
    SITE_FIELDS.forEach(([key])=>{const el=f.querySelector(`[name="${key}"]`);if(el)DB.site[key]=el.value.trim()});
    log('Modification','site','Paramètres du site');save();note(f,'Paramètres enregistrés.',true);
  },
  restore(f){
    let obj;
    try{obj=JSON.parse(new FormData(f).get('json')||'')}catch(e){return note(f,'JSON invalide.')}
    if(!obj||!obj.projects||!obj.articles)return note(f,'Sauvegarde non reconnue.');
    DB={...seed(),...obj};fillEN();save();log('Restauration','site','Données restaurées');render();
  }
};

/* ---------- publications & gallery actions ---------- */
function dl(id){
  const p=DB.publications.find(x=>x.id===id);if(!p)return;
  p.downloads=(p.downloads||0)+1;save();
  modal(`<h3>${esc(p.title)}</h3><p class="note ok">${B('Démonstration : le document est affiché en texte. Le PDF réel se téléverse depuis le back-office.','Demonstration: the document is shown as text. The real PDF is uploaded from the back office.')}</p><textarea readonly rows="12">${esc(p.content)}</textarea><div class="row end" style="margin-top:12px"><button class="btn" data-act="copy" data-text="${esc(p.content)}">${B('Copier le texte','Copy text')}</button></div>`,true);
  render();
}
function lightbox(id){
  const m=DB.media.find(x=>x.id===id);if(!m)return;
  modal(`<img src="${pic('media',m)}" alt="${esc(m.title)}" style="width:100%;border-radius:12px"><h3 style="margin-top:12px">${esc(m.title)}</h3><p class="muted small">${esc(m.category)} · ${fmt(m.date)}</p>`,true);
}

/* ---------- global listeners ---------- */
document.addEventListener('click',e=>{
  if(e.target.id==='modal'){closeModal();return}
  const t=e.target.closest('[data-act]');if(!t)return;
  const a=t.dataset.act,ds=t.dataset;
  switch(a){
    case 'close':closeModal();break;
    case 'lang':S.lang=S.lang==='fr'?'en':'fr';render();break;
    case 'menu':S.menu=!S.menu;{const n=$('#nav'),b=document.querySelector('header.top .burger');if(n&&b){n.classList.toggle('open',S.menu);b.setAttribute('aria-expanded',String(S.menu))}else render()}break;
    case 'pcat':S.pcat=ds.v;render();break;
    case 'acat':S.cat=ds.v;render();break;
    case 'ptype':S.pubType=ds.v;render();break;
    case 'gal':S.gal=ds.v;render();break;
    case 'dl':dl(ds.id);break;
    case 'lightbox':lightbox(ds.id);break;
    case 'copy':copy(ds.textFrom?$('#'+ds.textFrom).value:ds.text);break;
    case 'logout':S.user=null;render();break;
    case 'sec':S.sec=ds.v;render();break;
    case 'new':formModal(ds.col,null);break;
    case 'edit':formModal(ds.col,DB[ds.col].find(x=>x.id===ds.id));break;
    case 'del':delItem(ds.col,ds.id);break;
    case 'reset':resetDemo();break;
    case 'regen':{
      const form=t.closest('form'),k=ds.k,src=form.dataset.col==='team'?portrait(Math.random()+''):art(Math.random()+'');
      form.querySelector(`[name="${k}"]`).value=src;form.querySelector(`[data-prev="${k}"]`).src=src;break;
    }
    case 'imgreset':{
      const form=t.closest('form'),k=ds.k,col=form.dataset.col||'site';
      const src=defPic(col,{id:form.dataset.id||'new'});
      form.querySelector(`[name="${k}"]`).value='';form.querySelector(`[data-prev="${k}"]`).src=src;break;
    }
  }
});
document.addEventListener('submit',e=>{
  e.preventDefault();
  const f=e.target,k=f.dataset.form;
  if(k&&F[k])F[k](f);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
window.addEventListener('hashchange',()=>{S.menu=false;window.scrollTo(0,0);render()});

/* ---------- start ---------- */
fillEN();DB.library=DB.library||[];
DB.stats.visits=(DB.stats.visits||0)+1;save();
preloadFiles().then(render);
