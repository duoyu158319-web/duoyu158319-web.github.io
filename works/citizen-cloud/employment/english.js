// English text layers use the original 1919 x 1079 dashboard coordinates.
// Keep labels and the underlying data in the same viewport at every zoom level.
const panel = '#102443', dark = '#091c34', accent = '#66cafa', white = '#f1f8ff';
function rect(x, y, w, h, bg = panel, radius = 0) {
  return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+radius+'" fill="'+bg+'"/>';
}
function text(x, y, value, size = 14, color = white, weight = 500, anchor = 'middle') {
  const content = String(value).replaceAll('&','&amp;').replaceAll('<','&lt;');
  return '<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="'+weight+'" fill="'+color+'" text-anchor="'+anchor+'">'+content+'</text>';
}
function label(x, y, w, h, value, size = 14, bg = panel, fg = white, weight = 600) {
  return rect(x,y,w,h,bg,3)+text(x+w/2,y+h/2+size*.34,value,size,fg,weight);
}
function title(x,y,w,value) {
  return rect(x,y,w,25,'url(#band)',3)+text(x+6,y+19,value,19,white,700,'start');
}
function header() {
  return label(694,7,530,40,'Nanmatou Road Employment Services',26,'url(#heading)',white,700)
    +label(1607,38,107,33,'Job records',14,'#303746')
    +label(1740,38,107,33,'Navigation',14,'#303746')
    +label(595,92,177,24,'Households',16,dark)
    +label(857,92,244,24,'Registered population',16,dark)
    +label(1137,92,260,24,'Registered unemployed',16,dark);
}
function indicators(filtered) {
  let s = title(104,99,331,'Registered unemployment · 2025')
    +label(279,151,151,25,'Monthly average',15)
    +rect(83,356,385,24);
  'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov'.split(' ').forEach((v,i)=>{
    s+=text(104+i*33.8,373,v,12);
  });
  s+=title(105,392,348,'Employment target progress');
  const metrics = [
    ['Job seekers re-employed','926'],
    ['People facing barriers placed in work','388'],
    ['Long-term unemployed placed in work','50'],
    ['Support rate for graduates seeking work',''],
    ['Entrepreneurs and start-ups assisted','59']
  ];
  metrics.forEach(([name,count],i)=>{
    const y=433+i*30;
    s+=rect(110,y,378,16,panel)+text(117,y+13,name,13,white,500,'start')
      +text(470,y+13,count,13,'#a3e9ff',700,'end');
  });
  s+=title(105,609,316,'Job seeker profiles')
    +label(112,653,96,19,'Age group',14)
    +label(113,837,100,21,'Education',14)
    +rect(131,780,358,23)+rect(126,971,375,20)
    +label(270,807,164,21,'Age group · November',13)
    +label(270,997,203,20,'Education in November',13);
  const age=filtered ? [168,262,356,450] : [164,238,312,386,460];
  age.forEach((x,i)=>{s+=text(x,796,['19–24','25–34','35–44','45–54','55–60'][i+5-age.length],12)});
  const education=filtered ? [159,234,309,384,459] : [155,216,277,339,399,463];
  education.forEach((x,i)=>{s+=text(x,986,['Primary','Jr. high','High / Voc.','Associate','Bachelor','Graduate'][i+6-education.length],11.5)});
  return s+label(96,1029,390,25,'Counts include registered job seekers with data on file.',13,'#061429');
}

function services(layer) {
  const filtered=layer==='area', housing=layer==='housing'||layer==='density';
  let s=title(1476,96,184,'Service resources')+label(1660,98,162,25,'Hub activity',13,'#254472');
  ['Service hubs','Talent housing','Business parks'].forEach((v,i)=>{
    const active = (i===0 && !housing)||(i===1 && layer==='housing');
    const bg=active?'#2676c4':'#304769';
    s+=rect(1477+123*i,142,114,34,bg,12)+text(1534+123*i,164,v,14,white,600);
  });
  const x=housing?1503:1465, y=housing?208:182, w=housing?332:370, split=housing?166:229;
  const rows=housing ? [['Tianjian Binjiang Tiandi','Talent apartments'],['Jingbo','Talent apartments'],['Nanshe','Talent apartments']]
    : [['Nanfeng Employment Hub',filtered?6:40],['Linyi No. 6 Hub',12],['Liuli No. 3 Hub',11]];
  const count=filtered?1:3;
  s+=rect(x,y,w,55,'#304d86')+rect(x,y+55,w,filtered?47:housing?155:170,'#11284b');
  s+=text(x+12,y+33,housing?'Property':'Hub',16,white,700,'start')
    +text(x+split+12,y+33,housing?'Facility type':'Events',16,white,700,'start');
  for(let i=0;i<count;i++){
    s+=text(x+12,y+82+46*i,rows[i][0],housing?12.6:15,white,500,'start')
      +text(x+split+12,y+82+46*i,rows[i][1],15,white,500,'start')
      +rect(x,y+100+i*46,w,1,'#335177');
  }
  return s+rect(x+split,y,1,filtered?101:housing?210:225,'#395681');
}

function industries(layer) {
  const filtered=layer==='area';
  let s=title(1471,457,331,'Industry profile')
    +label(1580,501,171,23,'Local businesses',15)
    +label(1746,517,83,22,'Density',13,layer==='density'?'#2676c4':'#304769')
    +label(1489,587,160,24,'Top 10 industries',15)
    +label(1729,589,102,23,'Businesses',13,'#304769');
  const sectors={
    trade:'Wholesale & retail',services:'Leasing & business services',research:'Research & technical services',
    arts:'Culture, sports & entertainment',build:'Construction',property:'Real estate',
    tech:'Information, software & IT services',finance:'Finance',local:'Personal services & repairs',
    industry:'Manufacturing',transport:'Transport, warehousing & postal services'
  };
  const order=filtered?'services research trade arts tech build industry transport finance local'
    :'trade services research arts build property tech finance local industry';
  order.split(' ').forEach((id,i)=>{
    const y=615+18*i;
    s+=rect(1556,y,277,12,'#102748')+text(1560,y+10,sectors[id],11.8,white,500,'start');
  });
  s+=title(1500,805,280,'Highlights')+rect(1503,859,338,60,'#304d86')
    +rect(1503,919,294,114,'#102747');
  [['News',1568],['Date',1675],['Type',1756],['View',1819]].forEach(([v,x])=>{
    s+=text(x,894,v,14,white,700);
  });
  [1634,1715,1797].forEach(x=>{s+=rect(x,859,1,174,'#3d5676')});
  ['Bimo AI won a','Rising Star award','at the 2nd Chuangling','Pudong Innovation','& Entrepreneurship','Competition.'].forEach((v,i)=>{
    s+=text(1568,937+17*i,v,12);
  });
  return s+text(1675,974,'July',14)+text(1675,993,'2024',14)
    +text(1756,974,'Company',13)+text(1756,993,'awards',13);
}

// Map positions are local to the map, keeping streets aligned between all four layers.
function mapLabels(layer) {
  function place(x,y,w,name,angle=0){
    return '<g transform="translate('+x+' '+y+') rotate('+angle+')">'
      +label(-w/2,-11,w,22,name,12.5,'#17263b','#afc6de',500)+'</g>';
  }
  function pin(x,y,w,name){
    return label(x-w/2,y-12,w,24,name,15,'#06182f',white,600);
  }
  let s = place(726,10,234,"Shanghai Children's Medical Center")
    +place(448,60,100,'Longyang Rd',16)
    +place(661,113,132,'Inner Ring Viaduct',16)
    +place(107,181,166,'InterContinental Expo Hotel')
    +place(335,335,148,'Bailian Linyi Mall')
    +place(516,398,111,'Linyi Xincun')
    +place(111,540,99,'Pudong S Rd',-64)
    +place(24,706,100,'Pudong S Rd',-64)
    +place(255,708,96,'Gaoke W Rd')
    +place(222,743,89,'Home Inn')
    +place(228,805,202,'Shanghai Experimental School')
    +place(208,846,86,'Sports Hall')
    +place(729,631,104,'Yanggao S Rd')
    +place(666,733,100,'Yanggao S Rd',-70)
    +place(744,554,96,layer==='stations'?'':'Yanggao S Rd',-70)
    +place(797,367,101,'Yanggao S Rd',-70)
    +'<g transform="translate(870 190) rotate(-70)">'+rect(-53,-16,110,35,'#17263b')+text(0,4,'Yanggao S Rd',12.5,'#afc6de')+'</g>'
    +rect(623,841,28,38,'#17263b');
  // Edge fragments of labels clipped at the original map boundary.
  s+=rect(526,0,31,31,'#17253a')+rect(862,0,23,44,'#1b2b42')
     +rect(873,812,12,31,'#1b2b42');
  if(layer==='stations'||layer==='area')s+=pin(270,563,205,'Nanfeng Employment Hub');
  if(layer==='stations'){
    s+=pin(216,256,324,'Nanmatou Community Service Center')
      +pin(733,182,264,'Dongfang City Garden Hub')
      +pin(360,363,229,'Linyi No. 6 Employment Hub')
      +pin(646,549,208,'Liuli No. 3 Employment Hub');
  }
  if(layer==='housing'){
    s+=pin(326,45,114,'Jingbo Apts.')
      +pin(105,414,132,'Jingshang Apts.')
      +pin(379,498,191,'Tianjian Binjiang Tiandi')
      +pin(625,611,119,'Nanshe Apts.');
  }
  if(layer==='density')s+=label(643,149,189,38,'Dongfang City Garden',15,'#08172c');
  return '<svg x="550" y="167" width="885" height="870" overflow="hidden">'+s+'</svg>';
}

const gradients = '<defs><linearGradient id="heading" x2="0" y2="1"><stop stop-color="#1c3c85"/><stop offset="1" stop-color="#2258ad"/></linearGradient>'
  +'<linearGradient id="band"><stop stop-color="#15416e"/><stop offset="1" stop-color="#0c213e"/></linearGradient></defs>';

function dashboard(src,layer) {
  return '<image href="'+src+'" width="1919" height="1079"/>'
    +header()+indicators(layer==='area')+services(layer)+industries(layer)+mapLabels(layer);
}

function lobby(src,screen) {
  return '<image href="'+src+'" width="1024" height="576"/>'
    +'<svg x="291" y="126" width="485" height="210" viewBox="0 0 1919 1079" preserveAspectRatio="none">'+dashboard(screen,'housing')+'</svg>'
    +'<g transform="translate(856 227) skewY(-19)">'+label(0,0,37,15,'Services',6,'#292631','#f8b38c')+'</g>'
    +'<g transform="translate(925 200) skewY(-18)">'+label(0,0,56,19,'Employment',7,'#292631','#f8b38c')+'</g>';
}

// PhotoSwipe and the page share one English SVG per view, including the map.
// Embed the current site's original images because SVG images cannot load external resources.
const links = [...document.querySelectorAll('#employment a[data-layer]')];
const sources = new Map();
function source(layer, original) {
  if (!sources.has(layer)) {
    const url = original || links.find(link=>link.dataset.layer===layer).dataset.image;
    sources.set(layer, fetch(url).then(async response=>{
      if(!response.ok) throw new Error('Dashboard unavailable');
      const file = await response.blob();
      return new Promise((resolve,reject)=>{
        const reader = new FileReader();
        reader.onload = ()=>resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }).catch(error=>{
      sources.delete(layer);
      throw error;
    }));
  }
  return sources.get(layer);
}

async function render(link) {
  const {layer,pswpWidth:w,pswpHeight:h} = link.dataset;
  const img = link.querySelector('img');
  const src = await source(layer);
  const view = layer==='lobby' ? lobby(src,await source('housing')) : dashboard(src,layer);
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" font-family="Arial, sans-serif">'
    +gradients+view+'</svg>';
  const url = URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
  img.src = url;
  link.href = url;
}

function load(link) {
  render(link).catch(()=>{
    const retry = document.createElement('button');
    retry.textContent = 'Reload image';
    retry.type = 'button';
    retry.onclick = ()=>{ retry.remove(); load(link); };
    link.after(retry);
  });
}
const observer = new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)) {
    observer.disconnect();
    links.forEach(load);
  }
},{rootMargin:'1200px'});
observer.observe(document.querySelector('#employment'));

// Show the two original screenshots unless the visitor requests the English labels.
// These overlays change text only. Both charts, their point markers and tooltips stay in place.
function profileLabels() {
  let s=label(42,21,184,29,'Job seeker profiles',19)
    +label(52,69,80,18,'Age group',13)
    +label(103,172,61,17,'45–54',14,'#182638')
    +label(121,193,161,19,'November · Age group · 417',12,'#182638')
    +label(201,223,134,15,'Age group · November',10,dark)
    +label(52,250,86,22,'Education',14)
    +label(201,412,137,18,'Education · November',10,dark)
    +label(65,444,332,22,'Only registered job seekers with available data are included.',10,dark);
  ['19–24','25–34','35–44','45–54','55–60'].forEach((range,i)=>{
    // The original tooltip overlaps the middle ticks.
    if (i===0) s+=label(76,198,29,13,range,9,panel);
    if (i>=3) s+=label(78+74.2*i,197,39,15,range,10,panel);
  });
  s+=rect(64,384,367,19,dark);
  ['Primary','Jr. high','High / Voc.','Associate','Bachelor','Graduate'].forEach((v,i)=>{
    s+=text(91+61.5*i,398,v,10);
  });
  return s;
}

function activityLabels() {
  return label(573,79,331,43,'Service hub activity',30,'#061426')
    +label(504,490,84,22,'Events: 7',15,'#223146')
    +label(705,735,115,26,'Event count',16,'#08182b');
}

const language = document.querySelector('#emp-chart-language');
const originals = [...document.querySelectorAll('.emp-originals a')].map((link,index)=>({
  link, original:link.href, layer:index===0?'age':'events',
  labels:index===0?profileLabels:activityLabels
}));
async function toggleLabels() {
  const enabled=language.checked;
  const status=document.querySelector('.emp-chart-heading [role="status"]');
  status.textContent='';
  try {
    if(enabled) {
      language.disabled=true;
      await Promise.all(originals.map(async chart=>{
        if(chart.english) return;
        const {pswpWidth:w,pswpHeight:h}=chart.link.dataset;
        const raw=await source(chart.layer,chart.original);
        const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" font-family="Arial, sans-serif">'
          +'<image href="'+raw+'" width="'+w+'" height="'+h+'"/>'+chart.labels()+'</svg>';
        chart.english=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
      }));
    }
    for(const {link,original,english} of originals) {
      link.href=enabled?english:original;
      link.querySelector('img').src=link.href;
    }
  } catch {
    language.checked=false;
    status.textContent='English labels could not load. The original charts are still available.';
  } finally {
    language.disabled=false;
  }
}
language.checked=false;
language.addEventListener('change',toggleLabels);
