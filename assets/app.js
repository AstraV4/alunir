{
/* ============ À PERSONNALISER ============ */
const BRAND = {
  name: 'Orbe',                      // nom de l'activité
  email: '',                         // adresse de contact affichée sur le site (vide = masquée)
  formEndpoint: ''                   // URL du service de formulaire (Formspree, API…). Vide = démonstration
};
const OFFERS = [
  { id:'starter', name:'Starter', sub:'Site vitrine express', once:'890', month:'79', from:false,
    pitch:'Pour les artisans, les indépendants et les lancements rapides.', delay:'En ligne en 1 à 2 semaines',
    list:['One-page animé, jusqu’à 6 sections','Formulaire de contact relié à votre e-mail','Adapté mobile, tablette et ordinateur','SEO de base et fiche Google reliée','1 cycle de retouches'] },
  { id:'pro', name:'Pro', sub:'Multi-pages et animations', once:'2 490', month:'239', from:false, pop:true,
    pitch:'Pour les entreprises qui veulent que leur site travaille pour elles.', delay:'En ligne en 3 à 5 semaines',
    list:['Site complet sur-mesure, jusqu’à 10 pages','Animations avancées et transitions de page','Tableau de bord ou module interactif','Vitesse et SEO optimisés page par page','Contenus modifiables par vous-même','3 cycles de retouches'] },
  { id:'surmesure', name:'Sur-Mesure', sub:'Expérience Awwwards', once:'5 900', month:'549', from:true,
    pitch:'Pour les boutiques, plateformes et marques qui veulent se démarquer.', delay:'Planning défini ensemble',
    list:['Application web, boutique ou plateforme','Direction artistique 100 % unique','Fonctionnalités interactives complexes','Paiement, comptes clients, connexions API','Accompagnement prioritaire','Retouches illimitées en phase de design'] }
];
/* ========================================= */

const {useState,useRef,useEffect}=React;
const {motion,AnimatePresence,MotionConfig,useScroll,useSpring,useTransform,useMotionValue,useInView,useReducedMotion,animate}=window.Motion;
const html=htm.bind(React.createElement);
/* Icônes Lucide : <${L.Check} size=${18}/> (tracés dans assets/icons.js) */
const L=Object.fromEntries(Object.entries(window.ICONS).map(([n,d])=>[n,({size=24,className='',...p})=>html`<svg width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden=${p['aria-label']?undefined:true} className=${className} ...${p} dangerouslySetInnerHTML=${{__html:d}}/>`]));
const EASE=[.16,1,.3,1];
const NAV=[['Réalisations','realisations'],['Aperçu en direct','essayer'],['Services','services'],['Process','process'],['Offres & Tarifs','offres'],['FAQ','faq']];
const go=id=>document.getElementById(id)?.scrollIntoView();

const group={hidden:{},show:{transition:{staggerChildren:.09}}};
const item={hidden:{opacity:0,y:28},show:{opacity:1,y:0,transition:{duration:.8,ease:EASE}}};
const Stagger=({children,className,amount=.15})=>html`<${motion.div} className=${className} variants=${group} initial="hidden" whileInView="show" viewport=${{once:true,amount}}>${children}<//>`;
const Item=({children,className})=>html`<${motion.div} className=${className} variants=${item}>${children}<//>`;

/* Titre cinétique : chaque mot monte derrière un masque */
function Kinetic({as='h2',text,className,load}){
  const T=motion[as];
  const p=load?{animate:'show'}:{whileInView:'show',viewport:{once:true,amount:.5}};
  return html`<${T} className=${className} initial="hidden" ...${p} variants=${{hidden:{},show:{transition:{staggerChildren:.055,delayChildren:load?.15:0}}}}>
    ${text.split(' ').map((w,i)=>html`<${React.Fragment} key=${i}><span style=${{display:'inline-block',overflow:'hidden',verticalAlign:'top',padding:'0 .05em .14em 0',marginBottom:'-.14em'}}><${motion.span} style=${{display:'inline-block'}} variants=${{hidden:{y:'115%',rotate:5},show:{y:0,rotate:0,transition:{duration:1,ease:EASE}}}}>${w}<//></span>${' '}<//>`)}
  <//>`;
}
const Logo=()=>html`<span className="flex items-center gap-2.5 font-display font-bold text-xl tracking-tight">
  <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#818cf8"/><stop offset="1" stopColor="#06B6D4"/></linearGradient></defs><circle cx="15" cy="15" r="12.5" fill="none" stroke="url(#lg)" strokeWidth="3"/><circle cx="19" cy="11" r="4.5" fill="#F8FAFC"/></svg>${BRAND.name}</span>`;

function Header(){
  const [open,setOpen]=useState(false), [cur,setCur]=useState(''), [up,setUp]=useState(false);
  const {scrollY:sY}=useScroll();
  useEffect(()=>{let last=0;return sY.on('change',y=>{if(Math.abs(y-last)<8)return;setUp(y>last&&y>500);last=y})},[]);
  useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setCur(e.target.id)}),{rootMargin:'-45% 0px -50% 0px'});document.querySelectorAll('main section[id]').forEach(e=>o.observe(e));return()=>o.disconnect()},[]);
  const {scrollYProgress}=useScroll(); const sx=useSpring(scrollYProgress,{stiffness:160,damping:30});
  useEffect(()=>{const k=e=>e.key==='Escape'&&setOpen(false);addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);
  return html`<header className=${"fixed inset-x-0 top-0 z-50 pt-3 "+(up&&!open?"up":"")} style=${{pointerEvents:"none"}}><div className="wrap bar-in" style=${{pointerEvents:"auto"}}>
    <div className="relative rounded-2xl border border-white/10 overflow-hidden" style=${{background:'rgba(12,14,20,.72)',backdropFilter:'blur(18px)',WebkitBackdropFilter:'blur(18px)'}}>
      <div className="flex items-center justify-between h-16 pl-5 pr-2">
        <a href="#accueil" aria-label=${BRAND.name+', accueil'}><${Logo}/></a>
        <nav aria-label="Navigation principale" className="hidden lg:flex text-[15px] text-mute">${NAV.map(([t,h])=>html`<a key=${h} href=${'#'+h} aria-current=${cur===h?"true":undefined} className="nv">${cur===h&&html`<${motion.span} layoutId="nv" className="nv-on" transition=${{type:"spring",stiffness:380,damping:34}}/>`}<span>${t}</span></a>`)}</nav>
        <div className="flex items-center gap-2">
          <a href="#contact" className="btn btn-p !hidden sm:!inline-flex !min-h-[46px] !px-5 text-[15px]">Démarrer un projet</a>
          <button className="lg:hidden grid place-items-center w-12 h-12 rounded-xl" aria-label=${open?'Fermer le menu':'Ouvrir le menu'} aria-expanded=${open} onClick=${()=>setOpen(!open)}><${open?L.X:L.Menu} size=${22}/></button>
        </div>
      </div>
      <${AnimatePresence} initial=${false}>${open&&html`<${motion.nav} key="m" aria-label="Menu mobile" className="lg:hidden overflow-hidden" initial=${{height:0,opacity:0}} animate=${{height:'auto',opacity:1}} exit=${{height:0,opacity:0}} transition=${{duration:.4,ease:EASE}}>
        <div className="px-5 pb-5 pt-1 flex flex-col">${[...NAV,['Démarrer un projet','contact']].map(([t,h])=>html`<a key=${h} href=${'#'+h} onClick=${()=>setOpen(false)} className="py-3 text-xl font-display font-semibold border-t border-white/10">${t}</a>`)}</div><//>`}<//>
      <${motion.div} className="absolute bottom-0 inset-x-0 h-[2px]" style=${{scaleX:sx,transformOrigin:'0 50%',background:'var(--grad)'}}/>
    </div></div></header>`;
}
/* Fond animé du hero (WebGL). Sans WebGL, les halos CSS restent. */
const FRAG=`precision mediump float;uniform vec2 r,m;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}
void main(){vec2 u=gl_FragCoord.xy/r,p=u;p.x*=r.x/r.y;vec2 q=m;q.x*=r.x/r.y;float d=length(p-q);
p+=(p-q)*.16*exp(-d*d*7.);
float w=fb(p*1.35+vec2(t*.05,-t*.07));float v=fb(vec2(p.x*1.1-t*.04,p.y*2.6)+w*2.3);
float band=smoothstep(.42,.78,v);float edge=smoothstep(.16,0.,abs(v-.56))*.8+smoothstep(.03,0.,abs(v-.5))*.5;
vec3 c=mix(vec3(.18,.19,.75),vec3(.02,.62,.74),smoothstep(.3,.7,w+u.x*.18-.08));
float k=smoothstep(-.1,.95,u.x*.75+u.y*.45)*smoothstep(0.,.35,u.y);
vec3 o=vec3(.031,.035,.047)+c*band*k*.8+mix(vec3(.5,.55,1.),vec3(.4,.95,1.),w)*edge*band*k*.4;
o+=c*exp(-d*d*9.)*.1;o+=(h(gl_FragCoord.xy+t)-.5)*.022;gl_FragColor=vec4(o,1.);}`;
function Aurora(){
  const ref=useRef(), reduce=useReducedMotion();
  useEffect(()=>{const c=ref.current, g=c.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'}); if(!g)return;
    const sh=(ty,s)=>{const x=g.createShader(ty);g.shaderSource(x,s);g.compileShader(x);return x}, pr=g.createProgram();
    g.attachShader(pr,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));g.attachShader(pr,sh(g.FRAGMENT_SHADER,FRAG));g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))return;
    g.useProgram(pr);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(pr,0,'a');const al=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,g.FLOAT,false,0,0);
    const U=k=>g.getUniformLocation(pr,k), ur=U('r'),um=U('m'),ut=U('t');let id=0,seen=true,mx=.75,my=.7,x=mx,y=my,t0=performance.now();
    const size=()=>{c.width=Math.max(2,c.clientWidth*.5|0);c.height=Math.max(2,c.clientHeight*.5|0);g.viewport(0,0,c.width,c.height)};
    const draw=n=>{x+=(mx-x)*.05;y+=(my-y)*.05;g.uniform2f(ur,c.width,c.height);g.uniform2f(um,x,y);g.uniform1f(ut,20+(n-t0)/1000);g.drawArrays(g.TRIANGLES,0,3)};
    const loop=n=>{id=0;draw(n);if(seen&&!document.hidden&&!reduce)id=requestAnimationFrame(loop)}, wake=()=>{if(!id)id=requestAnimationFrame(loop)};
    const mv=e=>{const b=c.getBoundingClientRect();mx=(e.clientX-b.left)/b.width;my=1-(e.clientY-b.top)/b.height};
    const ro=new ResizeObserver(()=>{size();wake()}), io=new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)wake()});
    size();c.classList.add('ok');ro.observe(c);io.observe(c);addEventListener('pointermove',mv,{passive:true});document.addEventListener('visibilitychange',wake);
    return()=>{cancelAnimationFrame(id);ro.disconnect();io.disconnect();removeEventListener('pointermove',mv);document.removeEventListener('visibilitychange',wake)}},[reduce]);
  return html`<canvas ref=${ref} className="aurora" aria-hidden="true"/>`;
}
/* La même page, en fil de fer puis terminée */
function Scene({wire}){
  return html`<div className=${'scene '+(wire?'wire':'done')} aria-hidden="true">
    ${wire?html`<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0 100 100M100 0 0 100" stroke="#2c3242" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/></svg>`:html`<img src=${img(PH.nuages,1600)} alt="" fetchpriority="high" onError=${e=>{e.currentTarget.style.opacity=0}}/>`}
    <div className="ui"><div className="flex justify-between items-center"><span className="t name">Refuge Altaïr</span><span className="hm flex gap-8 sm"><span className="t">Chambres</span><span className="t">Table</span><span className="t">Sentiers</span></span></div>
      <div className="big"><div className="t">Dormir plus haut</div><div className="t mt-1">que les nuages.</div></div>
      <div className="t sm mt-4">Six chambres face aux sommets, à 2 140 m.</div>
      <div className="book sm"><span className="t">Ven. 12 juin</span><span className="t hm">2 nuits</span><span className="go"><span className="t">Réserver</span></span></div></div></div>`;
}
function Compare(){
  const reduce=useReducedMotion(), rest=innerWidth<700?86:66;
  const raw=useMotionValue(4), x=useSpring(raw,{stiffness:170,damping:26});
  const clip=useTransform(x,v=>`inset(0 0 0 ${v}%)`), left=useTransform(x,v=>v+'%');
  const [val,setVal]=useState(rest), touched=useRef(false);
  useEffect(()=>{ if(reduce){raw.jump(rest);x.jump(rest);return}
    const c=animate(raw,[4,95,rest],{duration:3.4,delay:1.1,ease:'easeInOut'}); return()=>c.stop()},[]);
  const set=v=>{touched.current=true;raw.stop();raw.set(v);setVal(Math.round(v))};
  const move=e=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();set(Math.min(97,Math.max(3,(e.clientX-r.left)/r.width*100)))};
  return html`<div className="rounded-[22px] border border-white/15 overflow-hidden bg-[#12141c]" style=${{boxShadow:'0 50px 140px -40px rgba(99,102,241,.55)'}}>
    <div className="flex items-center justify-between h-11 px-4 text-[13px] text-mute border-b border-white/10"><span className="text-snow">Site fini</span><span className="hidden sm:block">Déplacez le curseur : la maquette devient un vrai site</span><span>Maquette</span></div>
    <div className="cmp" onPointerMove=${move}><${Scene}/><${motion.div} className="absolute inset-0" style=${{clipPath:clip}}><${Scene} wire/><//>
      <input id="compare" type="range" min="3" max="97" value=${val} onChange=${e=>set(+e.target.value)} aria-label="Comparer la maquette et le site fini"/>
      <${motion.div} className="bar" style=${{left}}><span className="knob"><${L.MoveHorizontal} size=${20}/></span><//></div></div>`;
}
function Hero(){
  const ref=useRef(); const {scrollYProgress}=useScroll({target:ref,offset:['start start','end start']});
  const rx=useTransform(scrollYProgress,[0,.35],[14,0]), sc=useTransform(scrollYProgress,[0,.35],[.96,1]);
  const reduce=useReducedMotion();
  const mv=e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--x',e.clientX-r.left+'px');e.currentTarget.style.setProperty('--y',e.clientY-r.top+'px')};
  const late=d=>({initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.9,delay:d,ease:EASE}});
  return html`<section id="accueil" ref=${ref} onPointerMove=${mv} className="hero relative pt-32 sm:pt-36 pb-20 overflow-hidden">
    <${Aurora}/><div className="orb o1"/><div className="orb o2"/><div className="grid-bg"/><div className="grid-lit"/>
    <div className="wrap relative">
      <${motion.div} ...${late(.05)} className="inline-flex items-center gap-2.5 rounded-full glass px-4 h-10 text-sm mb-6"><span className="relative flex w-2 h-2"><span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping motion-reduce:animate-none"/><span className="relative w-2 h-2 rounded-full bg-emerald-400"/></span>Disponible pour de nouveaux projets<//>
      <${Kinetic} as="h1" load className="h1 max-w-[1120px]" text="Des sites web qui marquent les esprits et convertissent"/>
      <div className="mt-7 mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-7">
        <${motion.p} ...${late(.7)} className="text-lg text-mute max-w-[560px]">Je crée votre site de A à Z : design, développement, animations et mise en ligne. Vous obtenez un site rapide, beau sur mobile, qui donne envie de vous contacter.<//>
        <${motion.div} ...${late(.85)} className="flex flex-col sm:flex-row gap-3"><a href="#essayer" className="btn btn-p">Voir mon futur site <${L.ArrowRight} size=${18}/></a><a href="#offres" className="btn btn-g">Voir les offres</a><//>
      </div>
      <${motion.div} initial=${{opacity:0,y:70}} animate=${{opacity:1,y:0}} transition=${{duration:1.2,delay:.6,ease:EASE}} style=${{perspective:1600}}><${motion.div} style=${reduce?{}:{rotateX:rx,scale:sc,transformOrigin:'50% 0%'}}><${Compare}/><//><//>
    </div></section>`;
}

const TECH=[['React','Atom'],['Design sur-mesure','PenTool'],['Animations 60 i/s','Zap'],['Responsive mobile','Smartphone'],['SEO','Search'],['Framer Motion','Sparkles'],['E-commerce','ShoppingBag'],['Tailwind CSS','Wind']];
const Marquee=()=>html`<div className="mq border-y border-white/10 py-7" aria-label="Technologies et savoir-faire">${[0,1].map(k=>html`<ul key=${k} aria-hidden=${k===1}>${TECH.map(([t,i])=>html`<li key=${t} className="flex items-center gap-3 px-8 font-display font-semibold text-2xl whitespace-nowrap"><${L[i]||L.Circle} size=${22} className="text-cyan-400"/>${t}</li>`)}</ul>`)}</div>`;
/* ---------- Photos et sites de démonstration ---------- */
const img=(id,w=1000)=>`https://images.unsplash.com/photo-${id}?w=${w}&q=70&auto=format&fit=crop`;
const PH={salle:'1517248135467-4c7edcad34c4',plat:'1504674900247-0877df9cc836',table:'1414235077428-338989a2e8c0',steak:'1600891964092-4316c288032e',bowl:'1546069901-ba9599a7e63c',barbier:'1560066984-138dadb4c035',brushing:'1562322140-8baeececf3df',barbe:'1503951914875-452162b0f3f1',yoga:'1571019613454-1cb2f99b2d8b',halteres:'1534438327276-14e5300c3a48',baskets:'1476480862126-209bfaa8edc8',coureurs:'1552674605-db6ffd4facb5',magasin:'1441986300917-64674bd600d8',chantier:'1504307651254-35680f356dfd',maison:'1600585154340-be6161a56a0c',soin:'1544161515-4ab6ce6db874',nuages:'1506905925346-21bda4d32df4',abat:'1513506003901-1e6a229e2d15',lampadaire:'1507473885765-e6ed057f782c',salon:'1524758631624-e2822e304c36',canape:'1555041469-a586c61ea9bc',etude:'1522202176988-66273c2fd55f',commode:'1513694203232-719a280e022f',cuivre:'1540932239986-30128078f3c5',atelier:'1558618666-fcd25c85cd64'};
const SY='Syne',SE='"Young Serif"',AR='Archivo';
/* b fond, k texte, a accent, ak texte sur accent, s surface, f police */
const PALS=[
 {id:'nuit',n:'Nuit',b:'#10142b',k:'#f3f4ff',a:'#ffb84d',ak:'#241500',s:'#1c2244',f:SY},
 {id:'foret',n:'Forêt',b:'#143328',k:'#eef8ee',a:'#c9f26c',ak:'#16290b',s:'#1f4638',f:SE},
 {id:'ocean',n:'Océan',b:'#e4efff',k:'#0a2350',a:'#1559f5',ak:'#ffffff',s:'#ffffff',f:SY},
 {id:'corail',n:'Corail',b:'#ffffff',k:'#2b0f1c',a:'#e8402c',ak:'#ffffff',s:'#ffeae6',f:AR},
 {id:'prune',n:'Prune',b:'#3a0c2c',k:'#ffe9f3',a:'#ff86b6',ak:'#33061f',s:'#531742',f:SE}];
const TRADES=[
 {id:'resto',n:'Restaurant',ex:'Chez Marcel',lay:'full',pal:'nuit',nav:['La carte','Le lieu','Horaires'],h:'Une cuisine qui donne envie de rester.',p:'Produits frais, carte courte, service du mardi au samedi.',cta:'Réserver une table',bag:'Réservation',lt:'À la carte',items:[['Bavette et frites maison','19 €','steak'],['Bœuf mariné aux herbes','17 €','plat'],['Assiette du marché','16 €','table']],bt:'Une table pour ce soir ?',bp:'Réservez en ligne, la confirmation est immédiate.',i:'salle'},
 {id:'coiffure',n:'Coiffure',ex:'Atelier Lila',lay:'split',pal:'prune',nav:['Prestations','Le salon','Tarifs'],h:'Votre coupe, vraiment la vôtre.',p:'Un diagnostic, des conseils, et le temps de bien faire.',cta:'Prendre rendez-vous',bag:'Rendez-vous',lt:'Les prestations',items:[['Coupe et brushing','45 €','brushing'],['Taille de barbe','22 €','barbe'],['Forfait complet','62 €','barbier']],bt:'Un créneau cette semaine ?',bp:'Choisissez votre jour et votre heure en ligne.',i:'brushing'},
 {id:'artisan',n:'Artisan',ex:'Morel Rénovation',lay:'stack',pal:'corail',nav:['Métiers','Chantiers','Avis'],h:'Vos travaux, suivis de A à Z.',p:'Rénovation, extension et finitions, avec un seul interlocuteur.',cta:'Demander un devis',bag:'Devis',lt:'Nos métiers',items:[['Construction neuve','Sur devis','maison'],['Gros œuvre','Sur devis','chantier'],['Pièces sur-mesure','Sur devis','atelier']],bt:'Un projet de travaux ?',bp:'Décrivez-le en ligne et recevez un devis détaillé.',i:'maison'},
 {id:'boutique',n:'Boutique',ex:'Maison Ombre',lay:'split',pal:'foret',nav:['Nouveautés','Maison','Livraison'],h:'De belles pièces, choisies une à une.',p:'En magasin ou livrées chez vous en trois jours.',cta:'Voir la collection',bag:'Panier',lt:'Les nouveautés',items:[['Canapé Sauge','890 €','canape'],['Lampe Arc','149 €','lampadaire'],['Commode Lin','420 €','commode']],bt:'Passez nous voir.',bp:'Le magasin est ouvert du mardi au samedi.',i:'magasin'},
 {id:'sport',n:'Salle de sport',ex:'Club Impact',lay:'full',pal:'nuit',nav:['Cours','Coachs','Abonnements'],h:'Plus fort, à votre rythme.',p:'Cours collectifs, coaching et accès libre de 6 h à 23 h.',cta:'Essai gratuit',bag:'Mes cours',lt:'Cette semaine',items:[['Renforcement','Lundi, 18 h 30','yoga'],['Haltérophilie','Mercredi, 19 h','halteres'],['Course à pied','Samedi, 10 h','baskets']],bt:'La première séance est offerte.',bp:'Choisissez un cours, venez comme vous êtes.',i:'halteres'},
 {id:'bienetre',n:'Bien-être',ex:'Institut Solenn',lay:'stack',pal:'ocean',nav:['Soins','L’institut','Offrir'],h:'Une heure rien que pour vous.',p:'Massages et soins, sur rendez-vous, dans un lieu calme.',cta:'Réserver un soin',bag:'Réservation',lt:'Les soins',items:[['Massage aux huiles','75 €','soin'],['Yoga doux','18 €','yoga'],['Soin des cheveux','55 €','brushing']],bt:'Offrez un moment de calme.',bp:'Nos cartes cadeaux arrivent par e-mail en une minute.',i:'soin'}];
const palVars=p=>({'--b':p.b,'--k':p.k,'--ac':p.a,'--ak':p.ak,'--s':p.s,'--f':p.f,'--fw':p.f===SE?400:p.f===AR?800:700,'--ls':p.f===SE?'-.02em':'-.035em'});

/* Un vrai petit site, qui s'adapte à la largeur de son conteneur */
function DemoSite({s,pal,live}){
  const [n,setN]=useState(0), add=()=>setN(v=>v+1), items=useRef();
  const B=live?'button':'span', act=live?{type:'button',onClick:add}:{};
  return html`<div className="ds" style=${palVars(pal)}><div className=${'ds-top '+s.lay}>
      <div className="ds-nav"><b>${s.name}</b><span className="ds-links">${s.nav.map(x=>html`<span key=${x}>${x}</span>`)}</span><span className="ds-bag">${s.bag}<i key=${n} className=${n?'bump':''}>${n}</i></span></div>
      <div className="ds-pic" key=${'p'+s.i}><img src=${img(PH[s.i],1500)} alt="" onError=${e=>{e.currentTarget.style.opacity=0}}/></div>
      <div className="ds-txt" key=${'t'+s.h}><div className="ds-h">${s.h}</div><div className="ds-p">${s.p}</div><${B} className="ds-btn" ...${live?{type:'button',onClick:()=>items.current.scrollIntoView({behavior:'smooth',block:'start'})}:{}}>${s.cta}<//></div>
    </div>
    <div className="ds-list" ref=${items}><div className="ds-h2">${s.lt}</div><div className="ds-grid">${s.items.map(([t,d,i],k)=>html`<${B} className="ds-card" key=${t} style=${{'--i':k}} ...${act}><span className="ds-im"><img src=${img(PH[i],700)} alt="" onError=${e=>{e.currentTarget.style.opacity=0}}/></span><span className="ds-row"><b>${t}</b><span>${d}</span></span><span className="ds-add">${live?'Ajouter':''}</span><//>`)}</div></div>
    <div className="ds-band"><div><div className="ds-h2">${s.bt}</div><div className="ds-p">${s.bp}</div></div><${B} className="ds-btn inv" ...${act}>${s.cta}<//></div>
    <div className="ds-foot"><b>${s.name}</b><span>${live&&n?`${n} ajout${n>1?'s':''} : site de démonstration, rien n’est envoyé.`:'Site de démonstration'}</span></div></div>`;
}
const PROJECTS=[
 {n:'Braise',name:'Braise',t:'Restaurant',d:'La carte, le lieu et la réservation de table, accessibles en un instant.',tags:['Restauration','Réservation'],lay:'full',nav:['La carte','Le lieu','Horaires'],h:'Tout passe par le feu.',p:'Cuisine de saison au feu de bois, du mardi au samedi.',cta:'Réserver une table',bag:'Réservation',lt:'Ce soir à la carte',items:[['Bœuf fumé, herbes fraîches','19 €','plat'],['Assiette du chef','24 €','table'],['Saumon braisé, légumes','22 €','bowl']],bt:'Il reste des tables ce soir.',bp:'Réservez en deux clics, on garde votre place au chaud.',i:'steak',
  pal:{b:'#250a0c',k:'#ffeadb',a:'#ff8d2e',ak:'#2a0b02',s:'#3b1316',f:SE}},
 {n:'Filament',name:'Filament',t:'Boutique de luminaires',d:'Les clients découvrent la collection, puis commandent en quelques clics.',tags:['E-commerce','Paiement en ligne'],lay:'split',nav:['Suspensions','Lampes','Livraison'],h:'La lumière juste.',p:'Des luminaires en métal, dessinés pour durer.',cta:'Voir la collection',bag:'Panier',lt:'Les plus choisis',items:[['Suspension Opale','189 €','abat'],['Lampadaire Vigie','229 €','lampadaire'],['Lampe Héron','249 €','salon']],bt:'Livrée en trois jours.',bp:'Retour gratuit pendant trente jours.',i:'cuivre',
  pal:{b:'#e9e6e1',k:'#23201d',a:'#9a4f14',ak:'#ffffff',s:'#ffffff',f:SY}},
 {n:'Foulée',name:'FOULÉE',t:'Club de running',d:'Les coureurs voient les prochaines sorties et s’inscrivent en ligne.',tags:['Sport','Inscriptions'],lay:'full',nav:['Sorties','Le club','Courses'],h:'Courez mieux, ensemble.',p:'Trois sorties par semaine, tous niveaux.',cta:'Choisir une sortie',bag:'Mes sorties',lt:'Les prochaines sorties',items:[['8 km, allure facile','Jeudi, 19 h','baskets'],['Fractionné sur piste','Mardi, 18 h 30','coureurs'],['Renforcement','Samedi, 10 h','yoga']],bt:'La première sortie est libre.',bp:'Venez essayer, vous déciderez après.',i:'coureurs',
  pal:{b:'#06102b',k:'#ffffff',a:'#d8ff3e',ak:'#0d1500',s:'#0f2050',f:AR}},
 {n:'Méthodia',name:'Méthodia',t:'Plateforme de cours',d:'Les élèves choisissent une matière et réservent leur prochaine séance.',tags:['Éducation','Application web'],lay:'stack',nav:['Matières','Professeurs','Tarifs'],h:'Réviser devient simple.',p:'Des séances courtes, en petit groupe, avec un vrai professeur.',cta:'Choisir une séance',bag:'Mes séances',lt:'Les prochaines séances',items:[['Statistiques','Lundi, 17 h','etude'],['Expression écrite','Mercredi, 14 h','commode'],['Méthode de travail','Vendredi, 18 h','salon']],bt:'Un chapitre vous bloque ?',bp:'Réservez une séance, on le reprend ensemble.',i:'etude',
  pal:{b:'#dbe7ff',k:'#101f5c',a:'#2348e0',ak:'#ffffff',s:'#ffffff',f:SY}}];

/* Site réduit dans une carte : au survol, la page défile */
function Glide({p}){
  const box=useRef(), inn=useRef();
  useEffect(()=>{const f=()=>{const b=box.current,i=inn.current;if(!b||!i)return;const k=b.clientWidth/1180;i.style.setProperty('--k',k);i.style.setProperty('--dy',Math.min(0,b.clientHeight-i.offsetHeight*k)+'px')};
    const o=new ResizeObserver(f);o.observe(box.current);o.observe(inn.current);return()=>o.disconnect()},[]);
  return html`<div className="glide" ref=${box} aria-hidden="true"><div className="glide-in" ref=${inn}><${DemoSite} s=${p} pal=${p.pal}/></div></div>`;
}
function Project({p,onOpen,onPick}){
  const ref=useRef(), inV=useInView(ref,{amount:.6}), [h,setH]=useState(false), touch=matchMedia('(hover:none)').matches;
  const open=()=>onOpen(p,p.pal,ref.current.getBoundingClientRect());
  return html`<${motion.article} variants=${item} className=${'proj'+(h||(touch&&inV)?' on':'')}>
    <div ref=${ref} className="shot" onClick=${open} onPointerEnter=${()=>setH(true)} onPointerLeave=${()=>setH(false)}><${Glide} p=${p}/><span className="seal">Ouvrir le site<${L.ArrowRight} size=${18}/></span></div>
    <div className="p-6 flex flex-col flex-1"><div className="flex flex-wrap gap-2 mb-3">${p.tags.map(t=>html`<span key=${t} className="text-[13px] px-2.5 py-0.5 rounded-full border border-white/15 text-mute">${t}</span>`)}</div><h3 className="font-semibold text-xl">${p.n}, ${low(p.t)}</h3><p className="text-mute mt-1 mb-5">${p.d}</p>
    <div className="mt-auto flex flex-wrap gap-3"><button onClick=${open} className="btn btn-p">Ouvrir la démo</button><button onClick=${()=>onPick(p)} className="btn btn-g">Je veux ce type de site</button></div></div><//>`;
}
const low=t=>t[0].toLowerCase()+t.slice(1);
const Work=({onOpen,onPick})=>html`<section id="realisations" className="wrap py-20 sm:py-28">
  <div className="mb-12"><${Kinetic} className="h2 max-w-[900px]" text="Entrez dans quatre sites de démonstration"/><p className="mt-5 text-lg text-mute max-w-[620px]">Quatre métiers, quatre styles. Ouvrez-les, cliquez dedans, passez en version téléphone : le vôtre aura le même soin.</p></div>
  <${Stagger} amount=${.05} className="work">${PROJECTS.map(p=>html`<${Project} key=${p.n} p=${p} onOpen=${onOpen} onPick=${onPick}/>`)}<//></section>`;

const Device=({phone,set,id})=>html`<div className="dev" role="radiogroup" aria-label="Taille d’écran">${[[false,'Ordinateur','Monitor'],[true,'Téléphone','Smartphone']].map(([v,t,i])=>html`<button key=${t} type="button" role="radio" aria-checked=${phone===v} onClick=${()=>set(v)}>${phone===v&&html`<${motion.span} layoutId=${id} className="dev-on" transition=${{type:'spring',stiffness:420,damping:36}}/>`}<span><${L[i]} size=${17}/>${t}</span></button>`)}</div>`;

/* Démo plein écran : s'ouvre depuis la carte cliquée */
function Overlay({d,onClose,onWant}){
  const [phone,setPhone]=useState(false), close=useRef(), small=innerWidth<760;
  useEffect(()=>{const back=document.activeElement, els=document.querySelectorAll('header,main,footer,.stick');els.forEach(e=>e.inert=true);document.documentElement.style.overflow='hidden';close.current.focus({preventScroll:true});
    const k=e=>e.key==='Escape'&&onClose();addEventListener('keydown',k);
    return()=>{els.forEach(e=>e.inert=false);document.documentElement.style.overflow='';removeEventListener('keydown',k);back?.focus?.({preventScroll:true})}},[]);
  const r=d.r, from=`inset(${Math.max(0,r.top)}px ${Math.max(0,innerWidth-r.right)}px ${Math.max(0,innerHeight-r.bottom)}px ${Math.max(0,r.left)}px round 24px)`;
  return html`<${motion.div} className="ov" role="dialog" aria-modal="true" aria-label=${'Démonstration : '+d.s.name} initial=${{clipPath:from,opacity:.4}} animate=${{clipPath:'inset(0px 0px 0px 0px round 0px)',opacity:1}} exit=${{clipPath:from,opacity:0}} transition=${{duration:.65,ease:EASE,opacity:{duration:.3}}}>
    <div className="ov-bar"><b>${d.s.name}</b>${!small&&html`<${Device} phone=${phone} set=${setPhone} id="ov"/>`}<div className="flex items-center gap-2"><button className="btn btn-p !min-h-[46px] !px-5 text-[15px]" onClick=${onWant}>Je veux ce site</button><button ref=${close} className="ov-x" aria-label="Fermer la démonstration" onClick=${onClose}><${L.X} size=${22}/></button></div></div>
    <div className=${'ov-stage'+(phone&&!small?' phone':'')}><div className="ov-page"><${DemoSite} s=${d.s} pal=${d.pal} live/></div></div><//>`;
}

/* ---------- Aperçu en direct au nom du visiteur ---------- */
function Builder({onOpen,onWant}){
  const [name,setName]=useState(''), [tid,setTid]=useState('resto'), [pid,setPid]=useState('nuit'), [phone,setPhone]=useState(innerWidth<760);
  const t=TRADES.find(x=>x.id===tid), pal=PALS.find(x=>x.id===pid), s={...t,name:name.trim()||t.ex};
  const stage=useRef(), frame=useRef(), inner=useRef(), reduce=useReducedMotion();
  const k=useSpring(phone?1:0,{stiffness:120,damping:22});
  /* Le cadre rétrécit pour de vrai : la page se réorganise en direct */
  useEffect(()=>{const paint=()=>{const f=frame.current,i=inner.current,st=stage.current;if(!f||!i||!st)return;const v=Math.min(1,Math.max(0,k.get())),W=st.clientWidth,H=st.clientHeight,pw=Math.min(W,320);
      const w=W+(pw-W)*v, iw=Math.max(390,W<760?900:1180)*(1-v)+390*v, sc=w/iw;
      f.style.width=w+'px';f.style.borderRadius=18+22*v+'px';i.style.width=iw+'px';i.style.height=(f.clientHeight-38)/sc+'px';i.style.transform=`scale(${sc})`};
    paint();const a=k.on('change',paint),o=new ResizeObserver(paint);o.observe(stage.current);return()=>{a();o.disconnect()}},[]);
  useEffect(()=>{reduce?k.jump(phone?1:0):k.set(phone?1:0)},[phone]);
  const pick=x=>{setTid(x.id);setPid(x.pal)};
  const slug=s.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'votre-site';
  return html`<section id="essayer" className="bd"><div className="wrap"><div className="bd-grid">
    <div className="bd-ctl"><${Kinetic} className="h2" text="Voyez votre futur site, maintenant"/><p className="mt-5 mb-8 text-mute">Tapez le nom de votre entreprise et choisissez votre métier. L’aperçu se met à jour sous vos yeux.</p>
      <label htmlFor="b-name" className="block mb-2 font-medium text-[15px]">Le nom de votre entreprise</label><input id="b-name" className="field" type="text" maxLength="26" autoComplete="organization" placeholder=${t.ex} value=${name} onChange=${e=>setName(e.target.value)}/>
      <fieldset className="mt-6"><legend className="mb-2 font-medium text-[15px]">Votre métier</legend><div className="chips">${TRADES.map(x=>html`<button key=${x.id} type="button" aria-pressed=${tid===x.id} onClick=${()=>pick(x)}>${tid===x.id&&html`<${motion.span} layoutId="trade" className="chip-on" transition=${{type:'spring',stiffness:420,damping:36}}/>`}<span>${x.n}</span></button>`)}</div></fieldset>
      <fieldset className="mt-6"><legend className="mb-2 font-medium text-[15px]">L’ambiance : ${pal.n}</legend><div className="sws">${PALS.map(x=>html`<button key=${x.id} type="button" aria-label=${'Ambiance '+x.n} aria-pressed=${pid===x.id} onClick=${()=>setPid(x.id)} style=${{background:`linear-gradient(135deg,${x.b} 50%,${x.a} 50%)`}}/>`)}</div></fieldset>
      <button className="btn btn-p w-full mt-8" onClick=${()=>onWant(`J’aimerais un site pour ${name.trim()||'mon entreprise'} (${low(t.n)}), dans l’ambiance « ${pal.n} » de votre aperçu. `)}>Je veux ce site<${L.ArrowRight} size=${18}/></button></div>
    <div className="bd-view"><div className="bd-tools"><${Device} phone=${phone} set=${setPhone} id="bd"/><button type="button" className="bd-full" onClick=${()=>onOpen(s,pal,frame.current.getBoundingClientRect(),`J’aimerais un site pour ${name.trim()||'mon entreprise'} (${low(t.n)}), dans l’ambiance « ${pal.n} » de votre aperçu. `)}>Voir en grand</button></div>
      <div className="bd-stage" ref=${stage}><div className="bd-frame" ref=${frame}><div className="bd-url"><i/><i/><i/><span>${slug}.fr</span></div><div ref=${inner} className="bd-in" aria-hidden="true"><${DemoSite} s=${s} pal=${pal}/></div></div></div>
      <p className="sr-only" role="status">${`Aperçu : ${s.name}, ${t.n}, ambiance ${pal.n}`}</p></div>
  </div></div></section>`;
}
/* ---------- Conviction : les mots s'allument au défilement ---------- */
const SAY='Vos clients regardent votre site avant de vous appeler. En quelques secondes, ils décident si vous êtes sérieux. Je fais en sorte que la réponse soit oui.';
const Word=({p,a,b,w})=>html`<${motion.span} style=${{opacity:useTransform(p,[a,b],[.16,1])}}>${w} <//>`;
function Count({to}){const ref=useRef(), seen=useInView(ref,{once:true,amount:.8}), reduce=useReducedMotion(), [v,setV]=useState(0), dec=to%1?1:0;
  useEffect(()=>{if(!seen)return;if(reduce){setV(to);return}const c=animate(0,to,{duration:1.5,ease:EASE,onUpdate:setV});return()=>c.stop()},[seen,to]);
  return html`<span ref=${ref}><span aria-hidden="true">${v.toFixed(dec).replace('.',',')}</span><span className="sr-only">${String(to).replace('.',',')}</span></span>`}
function Conviction(){
  const ref=useRef(), {scrollYProgress:p}=useScroll({target:ref,offset:['start 85%','end 50%']}), ws=SAY.split(' '), reduce=useReducedMotion();
  const [ms]=useState(()=>performance.getEntriesByName('first-contentful-paint')[0]?.startTime||0);
  const sec=Math.max(.1,Math.round(ms/100)/10);
  const facts=[ms&&sec<=3?[sec,' s','Premier affichage','Le temps mesuré à l’instant, sur votre appareil, pour cette page.']:[3,'','Formats testés','Téléphone, tablette et ordinateur, avant chaque mise en ligne.'],[100,' %','Sur-mesure','Un design créé pour votre activité, jamais un modèle tout fait.'],[24,' h','Pour vous répondre','Vous avez un retour sous 24 h, les jours ouvrés.'],[1,'','Seul interlocuteur','La personne qui dessine votre site est celle qui le développe.']];
  return html`<section className="wrap py-20 sm:py-28" aria-label="Pourquoi soigner votre site"><p ref=${ref} className="say">${reduce?SAY:ws.map((w,i)=>html`<${Word} key=${i} p=${p} a=${i/ws.length*.9} b=${i/ws.length*.9+.1} w=${w}/>`)}</p>
    <${Stagger} className="facts">${facts.map(([n,u,l,d])=>html`<${Item} key=${l}><div className="font-display font-bold text-5xl tracking-tight whitespace-nowrap"><${Count} to=${n}/>${u}</div><div className="mt-2 font-semibold">${l}</div><p className="mt-1 text-mute text-[15px]">${d}</p><//>`)}<//></section>`;
}

/* ---------- Services, avec une petite scène animée chacun ---------- */
const V={
 vitrine:html`<div className="v v1"><div className="v-page"><i/><i/><i/></div>${['Nouvelle demande de devis','Un appel prévu à 14 h','Nouvelle demande de devis'].map((t,i)=>html`<span key=${i} style=${{'--i':i}}>${t}</span>`)}</div>`,
 shop:html`<div className="v v2"><div className="v-prod" style=${{backgroundImage:`url(${img(PH.canape,400)})`}}/><div className="v-prod fly" style=${{backgroundImage:`url(${img(PH.canape,400)})`}}/><div className="v-cart"><b>Panier</b><i/></div></div>`,
 refonte:html`<div className="v v3"><div className="old"><b>Bienvenue sur notre site !!!</b><u>Cliquez ici</u><u>Plan du site</u></div><div className="new"><b>Menuiserie Daubert</b><span>Des meubles faits pour durer.</span><em>Demander un devis</em></div></div>`,
 app:html`<div className="v v4">${[...Array(21)].map((_,i)=>html`<i key=${i} className=${[2,4,8,9,12,15,18].includes(i)?'q':''} style=${{'--i':i}}>${i+1}</i>`)}</div>`};
const SERVICES=[['vitrine','Site vitrine','Présentez votre activité, rassurez vos visiteurs et recevez des demandes de contact.'],['shop','Boutique en ligne','Vendez vos produits à toute heure, avec paiement en ligne et suivi des commandes.'],['refonte','Refonte de site','Votre site a vieilli ? Je le modernise en tenant compte de son référencement actuel.'],['app','Application web','Réservation, espace client, tableau de bord : un outil adapté à votre métier.']];
function Services(){const ref=useRef(), on=useInView(ref);
 return html`<section id="services" ref=${ref} className=${'wrap py-20 sm:py-28 '+(on?'play':'')}>
  <div className="svc-head"><${Kinetic} className="h2" text="Ce que je crée pour vous"/><p className="text-mute max-w-[420px]">Vous ne savez pas encore ce qu’il vous faut ? Décrivez votre besoin, je vous oriente vers la solution la plus simple.</p></div>
  <${Stagger} className="svcs">${SERVICES.map(([i,t,d])=>html`<${Item} key=${t} className="svc glass"><div aria-hidden="true">${V[i]}</div><div className="p-7"><h3 className="font-semibold text-xl">${t}</h3><p className="text-mute mt-2">${d}</p></div><//>`)}<//></section>`;
}
/* ---------- Offres ---------- */
function Offer({o,monthly,onPick}){
  const rx=useSpring(0,{stiffness:200,damping:22}), ry=useSpring(0,{stiffness:200,damping:22}), reduce=useReducedMotion();
  const mv=e=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    e.currentTarget.style.setProperty('--mx',x*100+'%');e.currentTarget.style.setProperty('--my',y*100+'%');if(!reduce){ry.set((x-.5)*7);rx.set((.5-y)*5)}};
  const out=()=>{rx.set(0);ry.set(0)};
  return html`<${motion.div} variants=${item} style=${{perspective:1200}} className=${o.pop?'lg:-my-4':''}><${motion.article} className=${'offer '+(o.pop?'pop':'')} onPointerMove=${mv} onPointerLeave=${out} style=${{rotateX:rx,rotateY:ry}}>
    <div className=${'in '+(o.pop?'lg:!py-11':'glass')}>
      <div className="flex items-center justify-between gap-3 min-h-[32px]"><h3 className="font-bold text-2xl">${o.name}</h3>${o.pop&&html`<span className="text-[13px] font-semibold px-3 py-1 rounded-full bg-indigo-400/20 text-indigo-200 whitespace-nowrap">La plus populaire</span>`}</div>
      <div className="text-mute">${o.sub}</div>
      <div className="mt-6 h-[84px]"><div className="text-sm text-mute h-5">${o.from?'À partir de':''}</div><div className="flex items-baseline gap-2 overflow-hidden"><${AnimatePresence} mode="popLayout" initial=${false}><${motion.span} key=${monthly?'m':'o'} initial=${{y:'90%',opacity:0}} animate=${{y:0,opacity:1}} exit=${{y:'-90%',opacity:0}} transition=${{duration:.45,ease:EASE}} className="font-display font-bold text-4xl sm:text-5xl lg:text-4xl xl:text-5xl tracking-tight whitespace-nowrap !leading-[1.2]">${monthly?o.month:o.once} €<//><//><span className="text-mute whitespace-nowrap">${monthly?'/ mois':'en une fois'}</span></div></div>
      <p className="mt-4">${o.pitch}</p>
      <ul className="mt-6 space-y-3 text-[15px] mb-8">${[...o.list,...(monthly?['Hébergement, maintenance et mises à jour inclus']:[])].map(t=>html`<${motion.li} layout="position" key=${t} initial=${false} className="flex gap-3"><${L.Check} size=${18} className="text-cyan-400 flex-none mt-[3px]"/>${t}<//>`)}</ul>
      <div className="mt-auto"><div className="flex items-center gap-2 text-sm text-mute mb-4"><${L.Clock} size=${16}/>${o.delay}</div><button onClick=${()=>onPick(o.id)} className=${'btn w-full '+(o.pop?'btn-p':'btn-g')}>Choisir ${o.name}<${L.ArrowRight} size=${18}/></button></div>
    </div><//><//>`;
}
const TABLE=[['Nombre de pages','1 page','Jusqu’à 10','Selon le projet'],['Design adapté mobile',1,1,1],['Formulaire de contact',1,1,1],['Référencement (SEO)','De base','Optimisé','Optimisé'],['Animations','Essentielles','Avancées','Sur-mesure'],['Contenus modifiables par vous',0,1,1],['Module interactif',0,1,1],['Paiement en ligne et comptes clients',0,0,1],['Retouches','1 cycle','3 cycles','Illimitées au design']];
const Table=()=>html`<div className="hidden md:block mt-20"><h3 className="font-bold text-2xl mb-6">Comparer les offres en détail</h3><table className="w-full text-left"><thead><tr className="border-b border-white/15"><th className="py-4 font-medium text-mute w-[34%]">Ce qui est inclus</th>${OFFERS.map(o=>html`<th key=${o.id} scope="col" className=${'py-4 px-5 font-display font-semibold text-lg '+(o.pop?'bg-indigo-400/10 rounded-t-2xl':'')}>${o.name}</th>`)}</tr></thead>
  <tbody>${TABLE.map(([t,...v])=>html`<tr key=${t} className="border-b border-white/10"><th scope="row" className="py-4 pr-4 font-normal">${t}</th>${v.map((x,i)=>html`<td key=${i} className=${'py-4 px-5 '+(i===1?'bg-indigo-400/10 ':'')+(x===0?'text-mute':'')}>${x===1?html`<${L.Check} size=${20} className="text-cyan-400" aria-label="Inclus" role="img"/>`:x===0?'Non inclus':x}</td>`)}</tr>`)}</tbody></table></div>`;
function Pricing({monthly,setMonthly,onPick}){
  return html`<section id="offres" className="relative py-20 sm:py-28"><div className="absolute inset-0 pointer-events-none" style=${{background:'radial-gradient(60% 50% at 50% 45%,rgba(99,102,241,.2),transparent)'}}/><div className="wrap relative">
    <div className="text-center flex flex-col items-center"><${Kinetic} className="h2 max-w-[820px]" text="Trois offres, des prix clairs"/><p className="mt-4 text-mute max-w-[540px]">Payez votre site en une fois, ou chaque mois avec l’hébergement et la maintenance inclus.</p>
      <div role="radiogroup" aria-label="Mode de paiement" className="mt-8 mb-14 glass rounded-2xl p-1.5 grid sm:grid-cols-2 w-full max-w-[560px]">${[[false,'Paiement unique',''],[true,'Abonnement mensuel','maintenance incluse']].map(([v,t,s])=>html`<button key=${t} role="radio" aria-checked=${monthly===v} onClick=${()=>setMonthly(v)} className=${'relative min-h-[52px] px-4 rounded-xl font-semibold transition-colors '+(monthly===v?'text-night':'text-mute hover:text-snow')}>${monthly===v&&html`<${motion.span} layoutId="pill" className="absolute inset-0 rounded-xl bg-snow" transition=${{type:'spring',stiffness:420,damping:36}}/>`}<span className="relative block leading-tight">${t}${s&&html`<span className="block text-[13px] font-normal">${s}</span>`}</span></button>`)}</div></div>
    <${Stagger} amount=${.05} className="grid lg:grid-cols-3 gap-5 lg:gap-6">${OFFERS.map(o=>html`<${Offer} key=${o.id} o=${o} monthly=${monthly} onPick=${onPick}/>`)}<//>
    <p className="text-center text-mute text-sm mt-12">Abonnement avec engagement de 12 mois. Nom de domaine en supplément, au prix coûtant.</p><${Table}/></div></section>`;
}
/* ---------- Process ---------- */
const STEPS=[['Appel et brief','30 minutes pour comprendre votre activité, vos clients et votre objectif. Vous recevez ensuite un devis détaillé, sans engagement.','PhoneCall','Jour 1'],['Maquette et design','Je dessine vos pages clés. Vous commentez directement dessus, et rien n’est codé avant votre accord.','PenTool','Semaine 1'],['Développement et animations','Le design prend vie. Vous suivez l’avancée sur un lien privé, depuis votre téléphone ou votre ordinateur.','Code','Semaines 2 à 4'],['Mise en ligne et suivi','Tests, référencement, mise en ligne, puis une prise en main pour modifier vos contenus en autonomie.','Rocket','Livraison']];
function ProcessList(){
  const ref=useRef(); const {scrollYProgress}=useScroll({target:ref,offset:['start 70%','end 60%']}); const sy=useSpring(scrollYProgress,{stiffness:120,damping:28});
  return html`<section id="process" className="overflow-x-clip wrap py-20 sm:py-28 grid lg:grid-cols-12 gap-12">
    <div className="lg:col-span-5"><div className="lg:sticky lg:top-32"><${Kinetic} className="h2" text="Comment ça se passe"/><p className="mt-5 text-mute max-w-[400px]">Quatre étapes, du premier appel à la mise en ligne, avec un seul interlocuteur. Calendrier donné pour une offre Pro.</p><a href="#contact" className="btn btn-g mt-8">Réserver un appel <${L.ArrowRight} size=${18}/></a></div></div>
    <ol ref=${ref} className="lg:col-span-7 relative"><div className="absolute left-[27px] top-4 bottom-4 w-[2px] bg-white/10"/><${motion.div} className="absolute left-[27px] top-4 bottom-4 w-[2px]" style=${{scaleY:sy,transformOrigin:'50% 0',background:'linear-gradient(#6366F1,#06B6D4)'}}/>
      ${STEPS.map(([t,d,ic,w],i)=>html`<${motion.li} key=${t} initial="off" whileInView="on" viewport=${{once:true,margin:'0px 0px -32% 0px'}} className="relative pl-[84px] pb-14 last:pb-0">
        <${motion.span} variants=${{off:{scale:.8,backgroundColor:'#12141c',color:'#A6ADBD'},on:{scale:1,backgroundColor:'#4f52d9',color:'#F8FAFC'}}} transition=${{type:'spring',stiffness:260,damping:18}} className="absolute left-0 top-0 grid place-items-center w-14 h-14 rounded-2xl border border-white/15"><${L[ic]||L.Code2||L.Circle} size=${22}/><//>
        <${motion.div} variants=${{off:{opacity:.35,x:24},on:{opacity:1,x:0}}} transition=${{duration:.8,ease:EASE}}><div className="text-sm text-cyan-300">${w}</div><h3 className="font-semibold text-2xl mt-1">${i+1}. ${t}</h3><p className="text-mute mt-2 max-w-[520px]">${d}</p><//><//>`)}</ol></section>`;
}
/* ---------- Process : le site se construit pendant qu'on défile ---------- */
const CODE=['<section class="accueil">','  <h1>Des bols qui ont du goût.</h1>','  <Photo src="bol.jpg" zoom />','  <Bouton>Commander</Bouton>','</section>'];
const Build=({s})=>html`<div className="pv" data-s=${s} aria-hidden="true">
  <div className="pv-win"><div className="pv-bar"><i/><i/><i/><span>bol-et-cie.fr</span><em>En ligne</em></div>
    <div className="pv-body"><b className="w logo">Bol & Cie</b><span className="w menu">La carte</span><div className="w ti">Des bols qui ont du goût.</div><div className="w pa">Frais, locaux, prêts en dix minutes.</div><div className="w bt">Commander</div><div className="w ph"><img src=${img(PH.bowl,900)} alt=""/></div></div></div>
  ${['J’ouvre un restaurant de bols à Nantes','Objectif : des commandes en ligne','Style : frais, coloré, simple'].map((t,i)=>html`<div key=${i} className=${'note n'+i}>${t}</div>`)}
  <div className="pv-say"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M3 2 21 10 13 13 9 21Z" fill="#22d3ee" stroke="#08090C" strokeWidth="1.5"/></svg><span>Vous : « La photo en plus grand ? »</span></div>
  <pre className="pv-code">${CODE.map((c,i)=>html`<code key=${i} style=${{'--i':i}}>${c}</code>`)}</pre>
  <div className="pv-tel"><b>Bol & Cie</b><img src=${img(PH.bowl,500)} alt=""/><div>Des bols qui ont du goût.</div><span>Commander</span></div>
  <div className="pv-toast"><b>Nouvelle commande</b><span>2 bols, retrait à 12 h 30</span></div></div>`;
function Process(){
  const reduce=useReducedMotion(), [short]=useState(innerHeight<600); return reduce||short?html`<${ProcessList}/>`:html`<${ProcessPin}/>`;
}
function ProcessPin(){
  const ref=useRef(), {scrollYProgress:p}=useScroll({target:ref,offset:['start start','end end']}), [s,setS]=useState(0), N=STEPS.length;
  useEffect(()=>p.on('change',v=>setS(Math.min(N-1,Math.max(0,Math.floor(v*N))))),[]);
  const sy=useSpring(p,{stiffness:140,damping:30});
  const jump=i=>{const r=ref.current.getBoundingClientRect();scrollTo({top:scrollY+r.top+(r.height-innerHeight)*(i+.5)/N})};
  return html`<section id="process" ref=${ref} className="pin"><div className="pin-in wrap">
    <div className="pin-l"><${Kinetic} className="h2" text="Du premier appel à la mise en ligne"/>
      <ol className="pin-ol"><${motion.span} className="pin-line" style=${{scaleY:sy}}/>${STEPS.map(([t,d,ic,w],i)=>html`<li key=${t} className=${i===s?'on':i<s?'past':''}><button type="button" onClick=${()=>jump(i)} aria-current=${i===s?'step':undefined}><span className="pin-w">${w}</span>${t}</button><div className="pin-d"><p>${d}</p></div></li>`)}</ol></div>
    <div className="pin-r"><${Build} s=${s}/></div></div></section>`;
}
/* ---------- FAQ ---------- */
const QA=[['Combien de temps faut-il pour avoir mon site ?','Comptez 1 à 2 semaines pour un Starter et 3 à 5 semaines pour un Pro. Un projet Sur-Mesure fait l’objet d’un planning précis dans le devis. Le délai démarre dès que j’ai reçu vos textes et vos images.'],['L’hébergement est-il compris ?','Il est inclus dans l’abonnement mensuel. En paiement unique, je configure l’hébergement à votre nom : vous gardez la main et le réglez directement au fournisseur.'],['Pourrai-je modifier mon site moi-même ?','Oui, avec les offres Pro et Sur-Mesure : textes et images se changent depuis une interface simple, et je vous la présente à la livraison. Avec un Starter, envoyez-moi vos modifications, je m’en charge.'],['Comment se passe le paiement ?','En paiement unique : 40 % à la commande, 30 % à la validation du design et 30 % à la mise en ligne. En abonnement : un prélèvement par mois, avec un engagement de 12 mois.'],['Et si le design ne me plaît pas ?','Rien n’est développé avant votre accord sur la maquette. Chaque offre prévoit des cycles de retouches pour arriver au résultat que vous attendez.'],['Le site m’appartient-il ?','En paiement unique, il est à vous dès le dernier règlement. En abonnement, il vous revient à la fin des 12 premiers mois.']];
function Faq(){
  const [o,setO]=useState(0);
  return html`<section id="faq" className="wrap py-20 sm:py-28 grid lg:grid-cols-12 gap-10"><div className="lg:col-span-4"><${Kinetic} className="h2" text="Questions fréquentes"/><p className="mt-5 text-mute">Une autre question ? Posez-la dans le formulaire plus bas.</p></div>
    <div className="lg:col-span-8 border-t border-white/10">${QA.map(([q,a],i)=>html`<div key=${q} className="border-b border-white/10"><h3><button id=${'q'+i} aria-expanded=${o===i} aria-controls=${'a'+i} onClick=${()=>setO(o===i?-1:i)} className="w-full flex items-center justify-between gap-6 text-left py-6 font-semibold text-lg sm:text-xl hover:text-indigo-200 transition-colors">${q}<${motion.span} animate=${{rotate:o===i?45:0}} transition=${{type:'spring',stiffness:320,damping:22}} className="flex-none"><${L.Plus} size=${22}/><//></button></h3>
      <${AnimatePresence} initial=${false}>${o===i&&html`<${motion.div} key="a" id=${'a'+i} role="region" aria-labelledby=${'q'+i} initial=${{height:0,opacity:0}} animate=${{height:'auto',opacity:1}} exit=${{height:0,opacity:0}} transition=${{duration:.45,ease:EASE}} className="overflow-hidden"><p className="text-mute pb-7 max-w-[640px]">${a}</p><//>`}<//></div>`)}</div></section>`;
}

/* ---------- Contact ---------- */
const EMPTY={offer:'pro',name:'',email:'',msg:''};
function Contact({f,setF,monthly}){
  const [err,setErr]=useState({}), [st,setSt]=useState('idle');
  const up=k=>e=>{setF({...f,[k]:e.target.value});setErr({...err,[k]:null})};
  const submit=async e=>{e.preventDefault();const x={};
    if(!f.name.trim())x.name='Indiquez votre nom.'; if(!/^\S+@\S+\.\S+$/.test(f.email.trim()))x.email='Indiquez une adresse e-mail valide.'; if(f.msg.trim().length<10)x.msg='Décrivez votre projet en quelques mots.';
    setErr(x);const first=Object.keys(x)[0];if(first){document.getElementById('f-'+first).focus();return}
    setSt('busy');
    try{ if(BRAND.formEndpoint){const r=await fetch(BRAND.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...f,paiement:monthly?'mensuel':'unique'})});if(!r.ok)throw 0}
      else{await new Promise(r=>setTimeout(r,700));if(BRAND.email)location.href='mailto:'+BRAND.email+'?subject='+encodeURIComponent('Demande de devis, offre '+OFFERS.find(o=>o.id===f.offer).name)+'&body='+encodeURIComponent(f.msg+'\n\n'+f.name+'\n'+f.email)}
      setSt('done')}catch(_){setSt('fail')}};
  const Field=(k,label,node)=>html`<div><label htmlFor=${'f-'+k} className="block mb-2 font-medium text-[15px]">${label}</label>${node}${err[k]&&html`<p id=${'e-'+k} className="mt-2 text-sm text-rose-300">${err[k]}</p>`}</div>`;
  const pr=k=>({id:'f-'+k,value:f[k],onChange:up(k),className:'field','aria-invalid':!!err[k],'aria-describedby':err[k]?'e-'+k:undefined});
  return html`<section id="contact" className="relative py-20 sm:py-28 overflow-hidden"><div className="absolute inset-0 pointer-events-none" style=${{background:'radial-gradient(50% 70% at 85% 60%,rgba(6,182,212,.2),transparent),radial-gradient(50% 70% at 15% 90%,rgba(99,102,241,.28),transparent)'}}/>
   <div className="wrap relative grid lg:grid-cols-12 gap-12"><div className="lg:col-span-5"><${Kinetic} className="h2" text="Demandez votre devis gratuit"/><p className="mt-5 text-lg text-mute max-w-[420px]">Remplissez ce formulaire en deux minutes. Je vous réponds sous 24 h, les jours ouvrés.</p>
      <ul className="mt-8 space-y-4">${[['MessageCircle','Un échange direct, sans intermédiaire'],['FileText','Un devis détaillé et gratuit'],['ShieldCheck','Aucun engagement avant signature']].map(([i,t])=>html`<li key=${t} className="flex items-center gap-3"><${L[i]||L.Check} size=${20} className="text-cyan-400"/>${t}</li>`)}</ul></div>
    <div className="lg:col-span-7 glass rounded-[26px] p-5 sm:p-9 min-h-[560px] grid" style=${{backdropFilter:'blur(14px)'}}><${AnimatePresence} mode="wait" initial=${false}>
     ${st==='done'?html`<${motion.div} key="ok" role="status" initial=${{opacity:0,scale:.95}} animate=${{opacity:1,scale:1}} exit=${{opacity:0}} transition=${{duration:.5,ease:EASE}} className="self-center text-center flex flex-col items-center">
       <div className="relative w-32 h-32">${[...Array(12)].map((_,i)=>html`<${motion.span} key=${i} className="absolute left-1/2 top-1/2 w-2 h-2 -ml-1 -mt-1 rounded-full" style=${{background:i%2?'#06B6D4':'#818cf8'}} initial=${{x:0,y:0,opacity:0}} animate=${{x:Math.cos(i*Math.PI/6)*110,y:Math.sin(i*Math.PI/6)*110,opacity:[0,1,0],scale:[1,1.4,.3]}} transition=${{duration:1.1,delay:.55,ease:'easeOut'}}/>`)}
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><defs><linearGradient id="okg"><stop stopColor="#818cf8"/><stop offset="1" stopColor="#06B6D4"/></linearGradient></defs><${motion.circle} cx="60" cy="60" r="52" stroke="url(#okg)" strokeWidth="5" initial=${{pathLength:0}} animate=${{pathLength:1}} transition=${{duration:.7,ease:'easeInOut'}}/><${motion.path} d="M38 62 54 78 84 45" stroke="#F8FAFC" strokeWidth="7" initial=${{pathLength:0,opacity:0}} animate=${{pathLength:1,opacity:1}} transition=${{duration:.4,delay:.6}}/></svg></div>
       <h3 className="font-bold text-3xl mt-7">${BRAND.formEndpoint?'Demande envoyée':BRAND.email?'Votre e-mail est prêt':'Merci de votre intérêt'}</h3><p className="text-mute mt-3 max-w-[420px]">${BRAND.formEndpoint?'Je vous réponds sous 24 h, les jours ouvrés.':BRAND.email?'Votre messagerie s’ouvre avec votre demande : il ne reste qu’à l’envoyer. Sinon, écrivez à '+BRAND.email+'.':'Le site est en cours de lancement et l’envoi n’est pas encore activé : votre message n’a pas été transmis.'}</p>
       <button className="btn btn-g mt-8" onClick=${()=>{setF(EMPTY);setSt('idle')}}>Faire une autre demande</button><//>`
     :html`<${motion.form} key="f" noValidate onSubmit=${submit} exit=${{opacity:0,y:-20}} transition=${{duration:.3}} className="space-y-6">
       <fieldset><legend className="mb-2 font-medium text-[15px]">L’offre qui vous intéresse</legend><div className="grid sm:grid-cols-3 gap-2.5">${OFFERS.map(o=>html`<label key=${o.id} className=${'relative cursor-pointer rounded-2xl border p-4 transition-colors has-[:focus-visible]:ring-2 ring-cyan-300 '+(f.offer===o.id?'border-transparent':'border-white/15 hover:border-white/35')}>
         <input type="radio" name="offer" id=${'f-offer-'+o.id} value=${o.id} checked=${f.offer===o.id} onChange=${up('offer')} className="sr-only"/>${f.offer===o.id&&html`<${motion.span} layoutId="chip" className="absolute inset-0 rounded-2xl border-2 border-indigo-400 bg-indigo-400/15" transition=${{type:'spring',stiffness:420,damping:36}}/>`}<span className="relative block font-semibold">${o.name}</span><span className="relative block text-sm text-mute">${o.from?'dès ':''}${monthly?o.month+' € / mois':o.once+' €'}</span></label>`)}</div></fieldset>
       <div className="grid sm:grid-cols-2 gap-5">${Field('name','Votre nom',html`<input type="text" autoComplete="name" placeholder="Camille Martin" ...${pr('name')}/>`)}${Field('email','Votre e-mail',html`<input type="email" autoComplete="email" placeholder="camille@entreprise.fr" ...${pr('email')}/>`)}</div>
       ${Field('msg','Votre projet',html`<textarea rows="5" placeholder="Votre activité, l’objectif du site, une date idéale…" ...${pr('msg')}/>`)}
       ${st==='fail'&&html`<p role="alert" className="text-rose-300">L’envoi a échoué. Réessayez dans un instant${BRAND.email?', ou écrivez à '+BRAND.email:''}.</p>`}
       <button type="submit" disabled=${st==='busy'} className="btn btn-p w-full">${st==='busy'?html`<${L.LoaderCircle} size=${18} className="animate-spin"/>Envoi en cours`:html`Envoyer ma demande<${L.Send} size=${17}/>`}</button><//>`}<//></div></div></section>`;
}
const Footer=()=>html`<footer className="border-t border-white/10 overflow-hidden"><div className="wrap py-14 grid md:grid-cols-12 gap-10"><div className="md:col-span-6"><${Logo}/><p className="text-mute mt-4 max-w-[340px]">Création de sites web sur-mesure et animés, pour les indépendants, les commerces et les entreprises.</p></div>
  <nav aria-label="Pied de page" className="md:col-span-3 flex flex-col items-start">${NAV.map(([t,h])=>html`<a key=${h} href=${'#'+h} className="link py-2.5 text-mute hover:text-snow">${t}</a>`)}</nav>
  <div className="md:col-span-3"><div className="py-2.5 font-medium">Un projet en tête ?</div><a href=${BRAND.email?'mailto:'+BRAND.email:'#contact'} className="link py-2.5 inline-block text-mute hover:text-snow">${BRAND.email||'Demander un devis gratuit'}</a></div></div>
  <div className="wrap border-t border-white/10 py-6 text-sm text-mute">© ${new Date().getFullYear()} ${BRAND.name}. Tous droits réservés. Photos de démonstration : Unsplash.</div>
  <${motion.div} className="giant" aria-hidden="true" initial="hidden" whileInView="show" viewport=${{once:true,amount:.3}} variants=${group}>${[...BRAND.name].map((c,i)=>html`<${motion.span} key=${i} variants=${{hidden:{y:'105%'},show:{y:0,transition:{duration:1.1,ease:EASE}}}}>${c}<//>`)}<//></footer>`;

/* Rappel discret en bas d'écran sur téléphone */
function Sticky(){const [on,setOn]=useState(false);
  useEffect(()=>{let hero=true,con=false;const up=()=>setOn(!hero&&!con), o=new IntersectionObserver(es=>{es.forEach(e=>{if(e.target.id==='contact')con=e.isIntersecting;else hero=e.isIntersecting});up()});o.observe(document.getElementById('accueil'));o.observe(document.getElementById('contact'));return()=>o.disconnect()},[]);
  return html`<div className=${'stick'+(on?' on':'')}><a href="#contact" className="btn btn-p w-full" tabIndex=${on?0:-1}>Demander un devis gratuit</a></div>`}

function App({saved}){
  const [monthly,setMonthly]=useState(!!saved.monthly), [f,setF]=useState({...EMPTY,...saved.f}), [demo,setDemo]=useState(null);
  const live=useRef(); live.current={monthly,f}; const auto=useRef('');
  useEffect(()=>{window.claude?.hot?.snapshot?.(()=>live.current);
    /* Boutons magnétiques, à la souris seulement */
    if(!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)return;let cur=null;
    const mv=e=>{const b=e.target.closest?.('.btn-p');if(cur&&cur!==b)cur.style.translate='';cur=b;if(b){const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*Math.min(.16,14/r.width)}px ${(e.clientY-r.top-r.height/2)*.2}px`}};
    addEventListener('pointermove',mv,{passive:true});return()=>removeEventListener('pointermove',mv)},[]);
  const pickOffer=id=>{setF(v=>({...v,offer:id}));go('contact')};
  /* Préremplit le message sans effacer ce que le visiteur a écrit */
  const want=m=>{setF(v=>{if(v.msg.trim()&&v.msg!==auto.current)return v;auto.current=m;return{...v,msg:m}});setDemo(null);setTimeout(()=>go('contact'),60)};
  const like=p=>`J’aimerais un site du même type que l’exemple « ${p.n} » (${low(p.t)}). Mon activité : `;
  const open=(s,pal,r,msg)=>setDemo({s,pal,r,msg:msg||like(s)});
  return html`<${MotionConfig} reducedMotion="user"><a href="#offres" className="sr-only focus:not-sr-only focus:fixed focus:z-[60] focus:top-4 focus:left-4 focus:bg-snow focus:text-night focus:p-3">Aller aux offres</a><${Header}/><main><${Hero}/><${Marquee}/><${Work} onOpen=${open} onPick=${p=>want(like(p))}/><${Builder} onOpen=${open} onWant=${want}/><${Conviction}/><${Services}/><${Process}/><${Pricing} monthly=${monthly} setMonthly=${setMonthly} onPick=${pickOffer}/><${Faq}/><${Contact} f=${f} setF=${setF} monthly=${monthly}/></main><${Footer}/><${Sticky}/><${AnimatePresence}>${demo&&html`<${Overlay} key="d" d=${demo} onClose=${()=>setDemo(null)} onWant=${()=>want(demo.msg)}/>`}<//><//>`;
}
const start=d=>ReactDOM.createRoot(document.getElementById('root')).render(html`<${App} saved=${d||{}}/>`);
const hot=window.claude?.hot; hot?.ready?hot.ready(start):start(hot?.data);
}
