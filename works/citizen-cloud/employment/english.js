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
    s+=rect(113,y,299,16,panel)+text(117,y+13,name,13,white,500,'start')
      +(count?label(442,y,19,16,i===4?'org.':'',10):'');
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
    const bg=active?'#4fa8fd':'#6c788b';
    s+=label(1480+123*i,148,108,23,v,13,bg,active?white:dark);
  });
  const rows=housing ? ['Tianjian Binjiang Tiandi','Jingbo','Nanshe']
    : ['Nanfeng Employment Hub','Linyi No. 6 Hub','Liuli No. 3 Hub'];
  const head='#324d85',cell='#132746';
  if(housing){
    s+=label(1526,218,69,32,'Property',14,head)+label(1685,218,93,32,'Facility type',14,head);
    rows.forEach((name,i)=>{
      s+=label(1507,270+45*i,155,28,name,13,cell)
        +label(1685,270+45*i,133,28,'Talent apartments',13,cell);
    });
    return s+rect(1512,410,140,7,cell)+rect(1710,410,80,7,cell);
  }
  s+=label(1473,192,39,31,'Hub',15,head)+label(filtered?1740:1732,192,68,31,'Events',15,head);
  s+=label(1473,245,166,28,rows[0],13,cell);
  if(!filtered) s+=label(1473,286,166,49,rows[1],14,cell)+label(1473,350,166,27,rows[2],14,cell)
    +rect(1473,395,166,10,cell);
  return s;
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
  const head='#324d85';
  return s+title(1500,805,166,'Highlights')
    +label(1510,864,64,45,'News',14,head)+label(1645,864,36,45,'Date',14,head)
    +label(1721,864,44,45,'Type',14,head)+label(1800,864,37,45,'View',13,head)
    +rect(1510,926,119,106,panel)
    +['Bimo AI won a','Rising Star award','at the 2nd Chuangling','Pudong Innovation','& Entrepreneurship','Competition.'].map((v,i)=>text(1569,940+17*i,v,11)).join('')
    +label(1641,962,64,44,'Jul 2024',13)+label(1721,962,70,44,'Awards',13);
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

function dashboard(layer) {
  return header()+indicators(layer==='area')+services(layer)+industries(layer)+mapLabels(layer);
}

function lobby() {
  return '<svg x="291" y="126" width="485" height="210" viewBox="0 0 1919 1079" preserveAspectRatio="none">'+header()+indicators(false)+services('housing')+industries('housing')+'</svg>';
}

function workshop() {
  const bg='#081527';
  let s=label(515,26,890,24,'Nanmatou Employment Assistance Month · Coffee tasting.jpg',16,'#000')
    +label(275,95,846,44,'Nanmatou Employment Assistance Month · Nanfeng Employment Hub',24,bg,'#b9e2ff')
    +label(278,149,1042,42,'15-minute employment services · Coffee tasting workshop',28,bg)
    +label(842,232,110,35,'Photos',23,'#183457');
  ['Venue','Time','Attendance'].forEach((name,i)=>{
    s+=label(270,[232,383,535][i],156,32,name,22,'#153459');
  });
  return s+label(267,281,335,33,'1F, Building 5, 3601 Dongfang Road',18,bg)
    +label(267,442,335,34,'January 5, 2025 · 3:30–4:30 pm',18,bg)
    +label(267,590,101,35,'12 people',18,bg);
}
function hubEvents() {
  let s=label(43,20,180,31,'Service resources',18)
    +label(228,27,63,17,'Activity',11,'#697990',dark)
    +label(47,73,104,23,'Service hubs',14,'#4fa8fd')
    +label(172,73,101,23,'Talent housing',13,'#6c788b',dark)
    +label(294,73,103,23,'Business parks',13,'#6c788b',dark);
  [[38,52,'Event'],[197,43,'Venue'],[273,35,'Count'],[334,45,'Date']].forEach(([x,w,v])=>{
    s+=label(x,115,w,47,v,12,'#324d85');
  });
  const bg='#162948';
  return s+label(39,179,143,99,'Decoupage workshop',13,bg)
    +rect(197,176,69,104,bg)
    +['1F, Bldg 5','3601','Dongfang','Road'].map((v,i)=>text(231,197+i*20,v,12)).join('')
    +label(335,202,65,48,'1 Dec 2025',11,bg)
    +label(69,316,267,34,'Hub  ›  Nanfeng Employment Hub',15);
}

// Only the lettering is translated. The images carry all original icons, values and plots.
const ink='#192b48', blue='#2764f3', pale='#f7f8fa', paper='#fff';
function field(x,y,w,h,v,size=13,bg=paper,fg=ink) {
  return label(x,y,w,h,v,size,bg,fg,500);
}
function adminHeader(active) {
  let s=label(12,10,510,43,'Nanmatou Employment Services',28,'#766df6')
    +field(1683,19,85,26,'Jobs map')+field(1808,19,87,26,'Home');
  ['Employment records','Job seekers','Service resources','Subsidies','Applications','Payments','Analysis'].forEach((v,i)=>{
    const x=i===0||i===3?36:60;
    s+=field(x,77+i*45.5,154,28,v,14,i===active?'#e9e8f8':pale,i===active?'#5949eb':ink);
  });
  return s;
}
function statistics() {
  let s=adminHeader(6)+field(339,77,210,38,'Subsidy statistics',21);
  ['Applications','Total amount','Subsidy types','Average amount'].forEach((v,i)=>{
    s+=field([382,767,1157,1540][i],187,153,36,v,18);
  });
  s+=field(342,422,180,35,'Subsidy types',20)+field(797,422,185,35,'Review decisions',20)
    +field(1441,422,205,35,'By neighborhood',20);
  [[544,546,82,'Job training'],[408,677,78,'Qihang'],[602,823,89,'Job support'],[669,610,95,'Youth internship'],[692,672,55,'Other']].forEach(([x,y,w,v])=>{
    s+=field(x-w/2,y-7,w,14,v,11);
  });
  [[410,76,'Job support'],[510,75,'Qihang'],[596,53,'Training'],[1086,95,'Review status'],[1638,106,'Neighborhood']].forEach(([x,w,v])=>{
    s+=field(x,878,w,19,v,11);
  });
  [[975,'No'],[1261,'Yes'],[1503,'Liuli No. 1'],[1630,'Shangnan Garden'],[1755,'Linyi No. 1']].forEach(([x,v])=>{
    s+=field(x-55,855,110,17,v,11);
  });
  return s;
}

function quickEdit() {
  let s=field(96,121,34,25,'No')+field(96,161,32,26,'Yes')+field(96,194,32,24,'No',13,paper,blue)
    +field(0,128,53,19,'Local',12,blue,paper);
  for(const y of [-14,51,116,181,246]){
    s+=field(407,y,y===116?66:55,20,y===116?'Declined':'Approved',11,y===116?'#fa3d3d':'#31bf02',paper)
      +field(528,y-2,16,44,'…',12,paper,blue);
  }
  for(const y of [-6,59,254]){
    s+=field(115,y,57,23,'Shanghai…',10)+field(192,y,58,23,'Shanghai…',10)
      +field(270,y,55,23,y===59?'Public jobs':'1,000 jobs',10);
  }
  return s;
}

function eventList() {
  let s=adminHeader(2)+field(307,73,252,40,'Service resources',22,paper,'#6559ff');
  [[309,77,'Hubs'],[410,83,'Projects'],[514,59,'Firms']].forEach(([x,w,v],i)=>{
    s+=field(x,118,w,30,v,14,paper,i?ink:blue);
  });
  s+=field(331,169,84,26,'Filters',13,pale)+field(1767,268,45,25,'Cancel',12)
    +field(1828,268,47,25,'Search',12,blue,paper)
    +field(398,331,49,27,'Add',13,blue,paper)+field(463,331,77,27,'Delete',12,pale,'#929cae');
  [[347,'Event name'],[746,'Venue'],[1155,'Service hub'],[1521,'Start date'],[1678,'End date']].forEach(([x,v])=>{
    s+=field(x,217,135,22,v,14,x===1155?pale:paper,'#8995aa');
  });
  const headings=[[377,'Event'],[1009,'Service hub'],[1182,'Venue'],[1317,'Date'],[1450,'People'],[1525,'Notes'],[1687,'Photos'],[1761,'Actions'],[1875]];
  headings.slice(0,-1).forEach(([x,v],i)=>{s+=field(x,379,headings[i+1][0]-x-1,29,v,12,pale)});
  const items=['Fan painting workshop','Year of the Dragon start-up fair','Lei Feng Day skills workshop','Herbal sachet workshop','New Year skills training','Career guidance','Job search workshop','Re-employment and career assessment','Red Cross first aid training','Occupational health workshop'];
  items.forEach((v,i)=>{
    const y=447+65*i, n=i<4?0:i<9?1:2;
    s+=rect(379,y-23,617,46,paper)+text(384,y+4,v,13,ink,500,'start')
      +field(1008,y-22,163,44,['Dongfang City Garden Hub','Linyi No. 6 Hub','Liuli No. 3 Hub'][n],12)
      +field(1181,y-16,127,32,['1881 Dongfang Rd','167, Ln 181 Linyi Rd','58, Ln 99 Qiheng Rd'][n],11.5)
      +field(1525,y-22,150,44,'15-minute service network',11)
      +field(1687,y-15,58,30,'View',12,paper,blue);
    s+=field(1762,y-24,37,23,'Edit',11,paper,blue)+field(1800,y-24,37,23,'View',11,paper,blue)
      +field(1762,y,42,24,'Delete',11,paper,'#ed3748');
  });
  return s;
}

const translations={
  lobby,stations:dashboard,area:dashboard,housing:dashboard,density:dashboard,
  'age-education':profileLabels,'hub-activity':activityLabels,'hub-events':hubEvents,
  workshop,subsidies:statistics,'quick-edit':quickEdit,'event-list':eventList
};

// The page and full-screen viewer use the same image. The original PNG remains
// the fallback until the optional translated version has finished decoding.
async function translatedImage(link, original) {
  const {layer,pswpWidth:w,pswpHeight:h}=link.dataset;
  const response=await fetch(original);
  if(!response.ok)throw new Error('Image unavailable');
  const file=await response.blob();
  const raw=await new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.onerror=reject;
    reader.readAsDataURL(file);
  });
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" font-family="Arial, sans-serif">'
    +gradients+'<image href="'+raw+'" width="'+w+'" height="'+h+'"/>'+translations[layer](layer)+'</svg>';
  const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
  const preview=new Image();
  preview.src=url;
  await preview.decode();
  return url;
}

for(const section of document.querySelectorAll('#employment .emp-intro, #employment .emp-gallery')){
  const toggle=section.querySelector('input[type=checkbox]');
  const status=section.querySelector('[role=status]');
  const items=[...section.querySelectorAll('a[data-layer]')].map(link=>({link,original:link.href}));
  async function update(item){
    const {link,original}=item;
    if(toggle.checked){
      if(!item.visible)return;
      try{
        item.english??=translatedImage(link,original);
        const url=await item.english;
        if(!toggle.checked)return;
        link.href=url;
      }catch{
        item.english=null;
        status.textContent='English labels unavailable. Showing the original image.';
        return;
      }
    }else{
      link.href=original;
    }
    link.querySelector('img').src=link.href;
  }
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      const item=items.find(item=>item.link===entry.target);
      observer.unobserve(item.link);
      item.visible=true;
      update(item);
    }
  },{rootMargin:'650px'});
  items.forEach(item=>observer.observe(item.link));
  toggle.addEventListener('change',()=>{
    status.textContent='';
    items.forEach(update);
  });
}
