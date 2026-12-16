/* Bouwtekeningen voor de bouwkaarten. Alle maten in cm, tekeningen zijn schematisch (niet op schaal te printen tenzij vermeld). */
(function(){
const C={hout:'#ecd3a0',houtR:'#b08a4e',karton:'#d9b583',kartonR:'#9c7646',water:'#a9d0ea',folie:'#d5dde3',zwart:'#3a3d42',rood:'#e4572e',groen:'#5a9a3a',grijs:'#c7cbd0',blauw:'#2f6db5',geel:'#f2b134'};
const f=n=>+n.toFixed(1);
function dimH(x1,x2,y,t,onder){const ty=onder?y+13:y-5;return `<g class="m"><line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/><line x1="${x1}" y1="${y-5}" x2="${x1}" y2="${y+5}"/><line x1="${x2}" y1="${y-5}" x2="${x2}" y2="${y+5}"/><line x1="${x1-3}" y1="${y+3}" x2="${x1+3}" y2="${y-3}"/><line x1="${x2-3}" y1="${y+3}" x2="${x2+3}" y2="${y-3}"/><text x="${f((x1+x2)/2)}" y="${ty}" text-anchor="middle">${t}</text></g>`}
function dimV(y1,y2,x,t,links){return `<g class="m"><line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/><line x1="${x-5}" y1="${y1}" x2="${x+5}" y2="${y1}"/><line x1="${x-5}" y1="${y2}" x2="${x+5}" y2="${y2}"/><line x1="${x-3}" y1="${y1+3}" x2="${x+3}" y2="${y1-3}"/><line x1="${x-3}" y1="${y2+3}" x2="${x+3}" y2="${y2-3}"/><text x="${links?x-7:x+7}" y="${f((y1+y2)/2+4)}" text-anchor="${links?'end':'start'}">${t}</text></g>`}
function lab(x,y,t,a='start'){return `<text class="lb" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`}
function wijs(x1,y1,x2,y2,t,a){const tx=a==='end'?x1-4:x1+4;return `<line class="ld" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><circle cx="${x2}" cy="${y2}" r="2" class="dot"/>${lab(tx,y1+4,t,a||'start')}`}
function staaf(x1,y1,x2,y2,w=6,k=C.hout,r=C.houtR){return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${r}" stroke-width="${w+2}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${k}" stroke-width="${w}" stroke-linecap="round"/>`}
function rect(x,y,w,h,k,r,rx=0,extra=''){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${k}" stroke="${r||'var(--ink)'}" stroke-width="1.4" ${extra}/>`}
function nr(x,y,n){return `<circle cx="${x}" cy="${y}" r="9" fill="var(--ink)"/><text x="${x}" y="${y+4}" text-anchor="middle" class="nr">${n}</text>`}
const svg=(w,h,b,titel)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${titel}">${b}</svg>`;

const T={};

/* 1. Brug van ijsstokjes */
T.brug=[
 ['Zijaanzicht op twee tafels',()=>{let b='';
  b+=rect(0,190,50,60,C.grijs)+rect(370,190,70,60,C.grijs)+lab(25,224,'tafel','middle')+lab(405,224,'tafel','middle');
  const top=130,bot=186,bx=[26,87,148,210,271,332,394],tx=[87,148,210,271,332];
  b+=staaf(26,bot,394,bot,7);b+=staaf(87,top,332,top,7);
  b+=staaf(26,bot,87,top)+staaf(394,bot,332,top);
  tx.forEach(x=>b+=staaf(x,top,x,bot,5));
  [[87,148],[148,210],[271,210],[332,271]].forEach(([a,c])=>b+=staaf(a,top,c,bot,5));
  b+=`<line x1="210" y1="190" x2="210" y2="226" stroke="var(--ink)" stroke-width="1.5"/>`+rect(194,226,32,26,C.rood,null,4)+lab(232,244,'tas met pakken suiker');
  b+=dimH(26,394,104,'46 cm')+dimH(50,370,270,'40 cm tussen de tafels',1)+dimV(126,190,412,'8 cm');
  b+=wijs(60,50,148,128,'bovenrand: 2 lagen stokjes')+wijs(300,72,240,158,'schuine stokjes wijzen naar het midden');
  return svg(600,284,b,'Zijaanzicht van de brug')}],
 ['Details',()=>{let b='';
  b+=lab(10,22,'Eén ijsstokje');b+=rect(10,34,228,20,C.hout,C.houtR,10)+dimH(10,238,74,'11,4 cm',1)+dimV(34,54,246,'1 cm');
  b+=lab(10,124,'Lange randen: twee lagen, de naden verspringen');
  for(let i=0;i<3;i++)b+=rect(10+i*114,136,114,14,C.hout,C.houtR,7);
  for(let i=0;i<3;i++)b+=rect(10+57+i*114,150,i<2?114:57,14,C.hout,C.houtR,7);
  b+=rect(10,150,57,14,C.hout,C.houtR,7);
  b+=lab(448,22,'Doorsnede');
  b+=rect(460,40,14,70,C.hout,C.houtR,3)+rect(526,40,14,70,C.hout,C.houtR,3);
  b+=rect(456,34,88,8,C.hout,C.houtR,3)+rect(456,108,88,8,C.hout,C.houtR,3);
  b+=dimH(460,540,126,'7 cm',1)+lab(500,160,'twee zijkanten,','middle')+lab(500,174,'boven en onder','middle')+lab(500,188,'dwarsstokjes','middle');
  return svg(600,210,b,'Details van de brug')}]];

/* 2. Knikkerbaan van karton */
T.knikker=[
 ['Vooraanzicht van de wand',()=>{let b='';
  b+=rect(40,20,300,230,C.karton,C.kartonR,4);
  const goten=[[60,52,300,68],[300,98,90,114],[90,144,300,160],[300,190,80,206]];
  goten.forEach(([x1,y1,x2,y2])=>b+=staaf(x1,y1,x2,y2,9,'#f4e6cc','#7a5a32'));
  b+=`<path d="M300 72 q18 10 6 24" class="l" stroke-dasharray="4 3"/><path d="M90 118 q-18 10 -4 24" class="l" stroke-dasharray="4 3"/><path d="M300 164 q18 10 6 24" class="l" stroke-dasharray="4 3"/>`;
  b+=`<circle cx="66" cy="44" r="6" fill="${C.blauw}"/>`+`<path d="M76 210 h-26 v30 h40 v-26" class="l"/>`+lab(70,234,'bakje','middle');
  b+=dimH(40,340,14,'50 cm')+dimV(20,250,352,'70 cm');
  b+=wijs(360,64,300,68,'goot: 1 cm dalen per 10 cm');
  b+=wijs(360,96,306,96,'bocht: tape een stukje rol schuin');
  return svg(600,262,b,'Vooraanzicht knikkerbaan')}],
 ['Zo maak je een goot',()=>{let b='';
  b+=lab(10,20,'A. Rol in de lengte doorknippen');
  b+=`<ellipse cx="40" cy="60" rx="14" ry="22" fill="${C.karton}" stroke="var(--ink)"/><rect x="40" y="38" width="140" height="44" fill="${C.karton}" stroke="none"/><path d="M40 38 h140 M40 82 h140" class="l"/><ellipse cx="180" cy="60" rx="14" ry="22" fill="#f4e6cc" stroke="var(--ink)"/><path d="M30 60 h170" stroke="${C.rood}" stroke-width="2" stroke-dasharray="6 4"/>`;
  b+=lab(10,124,'B. Of vouw een strook karton');
  b+=rect(10,136,180,48,'#f4e6cc',C.kartonR)+`<path d="M10 152 h180 M10 168 h180" stroke="${C.rood}" stroke-dasharray="5 4"/>`+dimV(136,184,200,'6 cm')+lab(100,200,'vouw op 2 en 4 cm','middle');
  b+=`<path d="M260 150 v30 h40 v-30" class="l" stroke-width="3"/>`+lab(280,200,'doorsnede','middle')+`<circle cx="280" cy="172" r="7" fill="${C.blauw}"/>`;
  b+=lab(260,40,'Vastzetten:')+lab(260,56,'schilderstape of plakband')+lab(260,72,'op de achterwand');
  return svg(600,210,b,'Goten maken')}]];

/* 3. Kartonnen kruk */
T.kruk=[
 ['Zo ziet de kruk eruit',()=>{let b='';
  b+=`<polygon points="70,90 200,60 330,90 200,120" fill="#f0dcb6" stroke="var(--ink)" stroke-width="1.4"/>`;
  b+=`<polygon points="70,90 200,120 200,250 70,220" fill="${C.karton}" stroke="var(--ink)" stroke-width="1.4"/><polygon points="330,90 200,120 200,250 330,220" fill="#c9a26f" stroke="var(--ink)" stroke-width="1.4"/>`;
  b+=`<path d="M135 105 v130 M265 105 v130" stroke="${C.kartonR}" stroke-dasharray="4 4"/>`;
  b+=dimV(90,220,50,'40 cm',1)+lab(200,40,'zitting 35 × 35 cm, drie lagen','middle');
  b+=wijs(360,180,265,180,'binnenin: twee platen in een kruis');
  return svg(600,262,b,'Kartonnen kruk')}],
 ['Onderdelen (knip of snijd ze 3 keer en plak ze op elkaar)',()=>{let b='';
  b+=lab(10,18,'Plaat A');b+=`<path d="M10 30 h140 v160 h-140z" fill="${C.karton}" stroke="var(--ink)" stroke-width="1.4"/><rect x="76" y="30" width="8" height="80" fill="var(--card)" stroke="var(--ink)"/>`;
  b+=dimH(10,150,212,'35 cm',1)+dimV(30,190,160,'40 cm')+dimV(30,110,96,'20 cm');
  b+=lab(220,18,'Plaat B');b+=`<path d="M220 30 h140 v160 h-140z" fill="${C.karton}" stroke="var(--ink)" stroke-width="1.4"/><rect x="286" y="110" width="8" height="80" fill="var(--card)" stroke="var(--ink)"/>`;
  b+=lab(290,232,'sleuf: zo breed als 3 lagen karton (ongeveer 1,5 cm)','middle');
  b+=`<path d="M232 44 v40 M244 44 v40 M256 44 v40" stroke="${C.kartonR}"/>`+wijs(380,60,256,64,'golven staan rechtop');
  return svg(600,244,b,'Onderdelen van de kruk')}]];

/* 4. Hydraulische grijparm */
T.grijp=[
 ['Zijaanzicht',()=>{let b='';
  b+=rect(20,220,300,22,C.karton,C.kartonR)+lab(170,236,'voet 30 × 20 cm','middle');
  b+=rect(80,90,22,130,C.karton,C.kartonR);
  b+=staaf(91,100,290,60,10,C.karton,C.kartonR);
  b+=staaf(290,60,320,150,8,C.karton,C.kartonR);
  b+=`<circle cx="91" cy="100" r="4" fill="var(--ink)"/><circle cx="290" cy="60" r="4" fill="var(--ink)"/>`;
  b+=`<path d="M312 150 l-8 22 M328 150 l8 22" stroke="var(--ink)" stroke-width="3"/>`;
  b+=rect(106,122,70,12,C.folie,'var(--ink)',3,'transform="rotate(-47 141 128)"')+staaf(170,98,184,86,3,C.grijs,'#888');
  b+=wijs(340,140,150,124,'spuit 1 duwt de arm omhoog');
  b+=`<path d="M112 164 C 150 210, 300 214, 380 207" fill="none" stroke="${C.blauw}" stroke-width="3"/>`;
  b+=rect(380,200,64,14,C.folie,'var(--ink)',3)+rect(444,204,22,6,C.grijs)+lab(380,192,'spuit 2: hier duw jij');
  b+=dimV(90,220,60,'15 cm',1)+dimH(91,290,40,'25 cm');
  b+=wijs(340,100,291,61,'scharnier: splitpen');
  return svg(600,256,b,'Hydraulische grijparm')}],
 ['Hoe de spuiten werken',()=>{let b='';
  b+=rect(20,60,110,24,C.folie,'var(--ink)',4)+rect(130,68,40,8,C.grijs)+rect(-6,64,26,16,C.grijs);
  b+=rect(290,60,110,24,C.folie,'var(--ink)',4)+rect(250,68,40,8,C.grijs)+rect(400,64,26,16,C.grijs);
  b+=`<rect x="60" y="62" width="70" height="20" fill="${C.water}"/><rect x="290" y="62" width="70" height="20" fill="${C.water}"/>`;
  b+=`<path d="M170 72 h80" stroke="${C.blauw}" stroke-width="4"/>`+lab(210,58,'slangetje 50 cm','middle');
  b+=`<path d="M30 112 h40" stroke="${C.rood}" stroke-width="3" marker-end="url(#pijl)"/>`+lab(20,132,'jij duwt')+`<path d="M360 112 h40" stroke="${C.rood}" stroke-width="3" marker-end="url(#pijl)"/>`+lab(360,132,'deze komt eruit');
  b+=lab(10,168,'Vul één spuit helemaal met water (met een druppel kleurstof),')+lab(10,184,'de andere spuit staat ingedrukt. Zet ze dan pas op het slangetje.')+lab(10,200,'Luchtbellen? Dan duwt hij slapper: opnieuw vullen.');
  b+=`<defs><marker id="pijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="${C.rood}"/></marker></defs>`;
  return svg(600,210,b,'Spuiten en slang')}]];

/* 5. Zonne-oven */
T.zon=[
 ['Zo ziet de oven eruit',()=>{let b='';
  b+=`<polygon points="40,170 220,200 380,160 200,135" fill="${C.karton}" stroke="var(--ink)" stroke-width="1.4"/>`;
  b+=`<polygon points="40,170 220,200 220,230 40,200" fill="#c9a26f" stroke="var(--ink)" stroke-width="1.4"/><polygon points="220,200 380,160 380,190 220,230" fill="#b88f5c" stroke="var(--ink)" stroke-width="1.4"/>`;
  b+=`<polygon points="75,168 215,190 345,160 205,140" fill="${C.folie}" stroke="var(--ink)" opacity=".85"/>`;
  b+=`<polygon points="75,168 205,140 225,40 95,62" fill="#e9eef2" stroke="var(--ink)" stroke-width="1.4"/><polygon points="95,62 225,40 205,140 75,168" fill="url(#glans)"/>`;
  b+=`<line x1="210" y1="140" x2="214" y2="60" stroke="${C.houtR}" stroke-width="3"/>`;
  b+=`<defs><linearGradient id="glans" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#c4ccd3"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>`;
  b+=wijs(400,60,190,90,'klep met aluminiumfolie')+wijs(400,100,212,100,'satéprikker houdt de klep schuin')+wijs(400,140,260,168,'huishoudfolie over het gat')+wijs(400,210,300,190,'binnenin: zwart papier');
  return svg(600,250,b,'Zonne-oven van een pizzadoos')}],
 ['Snijden in het deksel (bovenaanzicht)',()=>{let b='';
  b+=rect(20,20,200,200,C.karton,C.kartonR,4);
  b+=`<path d="M36 36 h168 v168 h-168" stroke="${C.rood}" stroke-width="2.5" fill="none"/><path d="M36 204 v-168" stroke="${C.rood}" stroke-width="2" stroke-dasharray="6 4"/>`;
  b+=dimH(20,220,240,'33 cm (doos)',1)+dimH(20,36,10,'2,5 cm');
  b=`<g transform="translate(0 14)">${b}`+'</g>';b+=lab(240,60,'rode lijn: snijden met de cutter')+lab(240,80,'stippellijn: niet snijden, alleen vouwen')+lab(240,120,'Zo krijg je een klep die open kan,')+lab(240,136,'met een rand van 2,5 cm eromheen.');
  return svg(600,276,b,'Snijpatroon deksel')}]];

/* 6. Ballonauto */
T.ballon=[
 ['Bovenaanzicht',()=>{let b='';
  b+=rect(100,60,200,100,C.karton,C.kartonR,4);
  b+=staaf(120,40,120,180,3,C.hout,C.houtR)+staaf(280,40,280,180,3,C.hout,C.houtR);
  b+=rect(112,64,16,92,'#fff','var(--ink)',3,'opacity=".7"')+rect(272,64,16,92,'#fff','var(--ink)',3,'opacity=".7"');
  [[120,32],[120,188],[280,32],[280,188]].forEach(([x,y])=>b+=rect(x-18,y-6,36,12,C.rood,null,3));
  b+=`<ellipse cx="60" cy="110" rx="52" ry="34" fill="${C.geel}" stroke="var(--ink)"/><path d="M112 110 H318" stroke="#fff" stroke-width="6"/><path d="M112 110 H318" stroke="var(--ink)" stroke-width="1.2" fill="none"/>`;
  b+=dimH(100,300,230,'20 cm',1)+dimV(60,160,340,'10 cm');
  b+=wijs(380,40,288,70,'dik rietje = lager')+wijs(380,144,312,110,'rietje van de ballon')+wijs(380,190,280,180,'satéprikker = as');
  return svg(600,250,b,'Ballonauto bovenaanzicht')}],
 ['Wiel en as (zijaanzicht)',()=>{let b='';
  b+=`<circle cx="80" cy="90" r="50" fill="${C.rood}" stroke="var(--ink)" stroke-width="1.4"/><circle cx="80" cy="90" r="4" fill="var(--ink)"/>`+dimV(40,140,150,'Ø 3 cm (dop)')+lab(80,170,'gat precies in het midden','middle')+lab(80,186,'(met een priem of handboor)','middle');
  b+=lab(240,40,'Rietje iets breder dan de satéprikker:')+lab(240,56,'dan draait de as soepel.')+lab(240,96,'Wiebelt een wiel?')+lab(240,112,'Een druppel lijm uit het lijmpistool')+lab(240,128,'zet het vast op de as.');
  return svg(600,200,b,'Wiel en as')}]];

/* 7. Katapult */
T.katapult=[
 ['Zijaanzicht',()=>{let b='';
  b+=staaf(40,204,340,204,7)+staaf(40,198,340,150,7);
  for(let i=0;i<5;i++)b+=rect(190,180+i*3.6,18,3.6,C.hout,C.houtR,1);
  b+=`<path d="M186 176 l26 26 M212 176 l-26 26" stroke="${C.blauw}" stroke-width="2"/><path d="M38 190 v22 M43 190 v22" stroke="${C.blauw}" stroke-width="3"/>`;
  b+=`<path d="M318 132 h30 v14 h-30z" fill="${C.grijs}" stroke="var(--ink)" transform="rotate(-9 333 140)"/><circle cx="333" cy="124" r="8" fill="#ffd6e0" stroke="var(--ink)"/>`;
  b+=wijs(20,60,41,196,'elastiek: twee stokjes aan één kant vast')+wijs(170,110,199,182,'stapel van 5 stokjes, dwars (dit is het draaipunt)')+wijs(400,90,340,128,'dop vastgelijmd, propje papier erin');
  b+=lab(40,236,'Duw de bovenste stok naar beneden en laat los.');
  return svg(600,246,b,'Katapult van ijsstokjes')}],
 ['Onderzoek: verschuif het draaipunt',()=>{let b='';
  [[20,'dichtbij het elastiek'],[52,'in het midden'],[88,'ver weg']].forEach(([d,t],i)=>{const x0=20+i*190,ey=f(116-12*130/(d+6));b+=staaf(x0,120,x0+130,120,5)+staaf(x0,116,x0+130,ey,5)+rect(x0+d,105,12,12,C.hout,C.houtR,1)+`<path d="M${x0} 108 v18" stroke="${C.blauw}" stroke-width="3"/>`;b+=lab(x0+65,150,t,'middle')});
  b+=lab(20,190,'Meet bij elke stand 10 schoten. Welke stand schiet het verst? En welke het zuiverst?');
  return svg(600,204,b,'Draaipunt verschuiven')}]];

/* 8. Windmolen die gewicht optilt */
T.wind=[
 ['Vooraanzicht',()=>{let b='';
  b+=`<path d="M150 250 v-150 q0 -14 14 -18 h12 q14 4 14 18 v150z" fill="#d7ecf4" stroke="var(--ink)" stroke-width="1.4"/><path d="M150 230 h40 v20 h-40z" fill="#e9d9b5"/>`+lab(170,244,'zand','middle');
  b+=rect(162,62,16,24,C.grijs);
  b+=staaf(80,74,260,74,3,C.hout,C.houtR);
  for(let i=0;i<6;i++){const a=i*Math.PI/3;b+=`<path d="M80 74 L${f(80+Math.cos(a-0.25)*60)} ${f(74+Math.sin(a-0.25)*60)} L${f(80+Math.cos(a+0.25)*60)} ${f(74+Math.sin(a+0.25)*60)}z" fill="${i%2?C.geel:'#fbe3a3'}" stroke="var(--ink)"/>`}
  b+=`<circle cx="80" cy="74" r="7" fill="${C.houtR}"/>`;
  b+=`<path d="M250 74 v120" stroke="var(--ink)"/><path d="M246 194 h8 l-4 10z" fill="${C.grijs}" stroke="var(--ink)"/>`+lab(262,204,'paperclips');
  b+=dimV(80,250,330,'ongeveer 30 cm')+wijs(300,40,250,76,'touw wikkelt zich om de as');
  b+=wijs(300,140,190,150,'PET-fles 1,5 liter');
  return svg(600,262,b,'Windmolen')}],
 ['De rotor',()=>{let b='';
  b+=`<rect x="20" y="40" width="40" height="40" rx="6" fill="${C.houtR}"/>`+lab(40,100,'kurk','middle');
  b+=rect(90,40,120,40,C.geel,null,3)+dimH(90,210,30,'12 cm')+dimV(40,80,218,'4 cm');
  b+=lab(20,140,'Steek 6 wieken van stevig karton in de kurk.')+lab(20,156,'Zet ze allemaal een beetje scheef (ongeveer 30 graden),')+lab(20,172,'allemaal dezelfde kant op.');
  b+=lab(300,40,'De as (satéprikker) draait in')+lab(300,56,'twee gaatjes bovenin de fles.')+lab(300,72,'Gaatjes boren met de handboor.');
  return svg(600,190,b,'Rotor')}]];

/* 9. Insectenhotel */
T.hotel=[
 ['Doorsnede (van opzij)',()=>{let b='';
  b+=`<path d="M60 70 h260 v110 h-260z" fill="#e3f0f6" stroke="var(--ink)" stroke-width="1.4"/><path d="M320 70 q22 55 0 110" fill="#d0e6f0" stroke="var(--ink)" stroke-width="1.4"/>`;
  for(let i=0;i<8;i++)b+=rect(70,78+i*12.5,240,10,i%3==0?'#f4e6cc':C.hout,C.houtR,5);
  b+=`<path d="M40 60 L340 54 L340 64 L40 70z" fill="${C.groen}" stroke="var(--ink)"/>`;
  b+=dimH(60,320,210,'15 cm',1)+lab(60,240,'Hang hem iets schuin naar voren: dan loopt regen eruit.');
  b+=wijs(370,100,320,110,'achterkant dicht: de bodem van de fles')+wijs(370,30,300,58,'dakje steekt 3 cm uit')+wijs(370,150,260,140,'holle stengels of papieren kokers');
  return svg(600,250,b,'Doorsnede insectenhotel')}],
 ['Vooraanzicht en kokers maken',()=>{let b='';
  b+=`<circle cx="90" cy="100" r="70" fill="#e3f0f6" stroke="var(--ink)" stroke-width="1.4"/>`;
  const R=[[90,100,7],[70,82,5],[110,82,6],[60,108,8],[120,110,5],[90,70,4],[90,130,7],[66,134,5],[114,134,6],[40,96,5],[140,94,6],[90,46,5],[52,62,5],[128,60,6],[100,156,4],[78,156,5]];
  R.forEach(([x,y,r])=>b+=`<circle cx="${x}" cy="${y}" r="${r+3}" fill="${C.hout}" stroke="${C.houtR}"/><circle cx="${x}" cy="${y}" r="${r}" fill="#5b4630"/>`);
  b+=lab(90,196,'gaatjes van 3 tot 9 mm','middle');
  b+=lab(220,40,'Papieren koker maken:')+`<rect x="220" y="56" width="140" height="44" fill="#fff" stroke="var(--ink)"/><rect x="220" y="104" width="140" height="8" rx="4" fill="${C.houtR}"/>`+lab(220,130,'rol een strook papier (15 × 10 cm)')+lab(220,146,'strak om een potlood, plak dicht,')+lab(220,162,'trek het potlood eruit.');
  return svg(600,206,b,'Vooraanzicht insectenhotel')}]];

/* 10. Waterfilter */
T.filter=[
 ['Doorsnede van de filter',()=>{let b='';
  b+=`<path d="M120 30 h120 v170 q0 14 -14 20 l-30 14 h-32 l-30 -14 q-14 -6 -14 -20z" fill="#eef6fa" stroke="var(--ink)" stroke-width="1.4"/>`;
  const L=[[40,'#9aa0a6','grind','4 cm'],[30,'#e2c98e','grof zand','3 cm'],[50,'#f0deb0','fijn zand','5 cm'],[30,'#2d2f33','actieve kool','3 cm'],[20,'#ffffff','watten of koffiefilter','2 cm']];
  let y=40;L.forEach(([h,k,t,m])=>{b+=`<rect x="122" y="${y}" width="116" height="${h}" fill="${k}" stroke="#0002"/>`;b+=wijs(280,y+h/2-2,238,y+h/2,`${t} (${m})`);y+=h});
  b+=`<path d="M186 234 v18" stroke="${C.blauw}" stroke-width="3" stroke-dasharray="3 3"/>`+rect(156,252,60,10,C.folie);
  b+=lab(180,22,'fles ondersteboven, bodem eraf','middle');
  b+=wijs(280,230,200,240,'dop met een paar gaatjes');
  return svg(600,268,b,'Doorsnede waterfilter')}],
 ['Hoe helder is het water? (troebelheidsbuis)',()=>{let b='';
  b+=`<path d="M60 30 h40 v170 h-40z" fill="#eef6fa" stroke="var(--ink)" stroke-width="1.4"/><rect x="62" y="80" width="36" height="118" fill="#cbb48a" opacity=".55"/><path d="M70 186 l20 8 M90 186 l-20 8" stroke="var(--ink)" stroke-width="2"/>`;
  b+=dimV(80,200,120,'hoogte water');
  b+=lab(240,50,'Teken een kruis op de bodem van een hoge, doorzichtige pot.')+lab(240,70,'Giet er langzaam water in en kijk van bovenaf.')+lab(240,90,'Hoe hoog staat het water als het kruis verdwijnt?')+lab(240,120,'Hoe hoger, hoe helderder het water.')+lab(240,140,'Meet vóór en na het filteren.');
  return svg(600,214,b,'Troebelheid meten')}]];

window.TEKENINGEN=T;
})();
