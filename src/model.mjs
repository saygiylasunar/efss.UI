export const TYPES={
  "mechanic": [
    "Mekanik",
    "#8498dc"
  ],
  "system": [
    "Sistem",
    "#64bdb0"
  ],
  "input": [
    "Girdi",
    "#6caecb"
  ],
  "output": [
    "Çıktı",
    "#d9b26d"
  ],
  "task": [
    "Görev",
    "#b29ad8"
  ],
  "acceptance": [
    "Kabul kriteri",
    "#d08a9a"
  ],
  "goal": [
    "Hedef",
    "#8eaec8"
  ],
  "player": [
    "Oyuncu / ajan",
    "#83b1d7"
  ],
  "state": [
    "Durum",
    "#9fa9c0"
  ],
  "action": [
    "Eylem / strateji",
    "#8cc6b3"
  ],
  "decision": [
    "Karar",
    "#d7b270"
  ],
  "condition": [
    "Koşul",
    "#d1a2a0"
  ],
  "event": [
    "Olay / olasılık",
    "#bba5db"
  ],
  "resource": [
    "Kaynak / ekonomi",
    "#d7ba82"
  ],
  "reward": [
    "Ödül / fayda",
    "#b9cf83"
  ],
  "progression": [
    "İlerleme",
    "#77bba6"
  ],
  "feedback": [
    "Geri bildirim",
    "#8ca6da"
  ],
  "motivation": [
    "Motivasyon / psikoloji",
    "#cd9fca"
  ],
  "balance": [
    "Denge / kısıt",
    "#b1b6c4"
  ],
  "loop": [
    "Döngü",
    "#79c3bf"
  ],
  "risk": [
    "Risk / bedel",
    "#d78f83"
  ],
  "note": [
    "Not",
    "#a4a4a4"
  ]
};
Object.assign(TYPES,{"vision":["Vizyon / tasarım ilkesi","#a99ad5"],"experience":["Oyuncu deneyimi","#c7a2d0"],"dynamic":["Dinamik","#83b4b6"],"asset":["Varlık / içerik","#9daf78"],"variable":["Ortak değişken","#8cb3cf"],"formula":["Formül","#8cb3cf"],"fsm":["Durum makinesi","#8d9dc8"],"transition":["Durum geçişi","#d1a2a0"],"session":["Oturum / yaşam döngüsü","#729bbf"],"interface":["Arayüz / etkileşim","#b59cce"],"technical":["Teknik sözleşme","#8e9caf"],"metric":["Metrik / ölçüm","#c98d85"],"invariant":["Değişmez kural","#c98d85"],"test":["Test senaryosu","#d08a9a"],"content":["İçerik üretimi","#9daf78"],"strategy":["Strateji / fayda","#cead72"],"hypothesis":["Hipotez","#c18cba"],"milestone":["Kilometre taşı","#b29ad8"],"subgraph":["Alt sistem","#64bdb0"]});
Object.assign(TYPES,{"spatial":["Mekân / yerleşim","#80a8bb"],"timing":["Zaman / zamanlama","#9fa8cb"],"inventory":["Envanter / ekipman","#b8ad79"],"recipe":["Tarif / üretim","#9daf78"],"entity":["Varlık şablonu","#88b3a1"],"combat":["Çatışma / savaş","#d08a85"],"ability":["Yetenek / durum etkisi","#b5a0d7"],"quest":["Görev / diyalog","#c1a8d6"],"loot":["Ganimet / rastlantı tablosu","#d5bd76"],"match":["Maç / tur / sefer","#83a8d2"],"team":["Takım / sinerji","#84b4c0"],"agentBehavior":["Ajan davranışı","#8da5c9"],"persistence":["Kayıt / kalıcılık","#9fa9c0"],"network":["Çok oyunculu sözleşme","#8e9caf"],"market":["Ticaret / mağaza","#d7ba82"]});
export const REL={"flow":"Akış","data":"Veri","dependency":"Ön koşul","verification":"Doğrulama","influence":"Etki","feedback":"Geri besleme","tradeoff":"Ödünleşim"};
export const STATES=["draft","ready","doing","done","blocked"];
export function uid(){return globalThis.crypto?.randomUUID?.()||"n-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);}

export function port(id,kind="flow",dataType="any",label=id){return {id,label,kind,dataType};}

export const PARAMETER_TEMPLATES={
  "player": {
    "objective": null,
    "availableInformation": [],
    "strategies": []
  },
  "action": {
    "cost": null,
    "requirements": [],
    "effects": []
  },
  "decision": {
    "actor": null,
    "alternatives": [],
    "information": [],
    "utility": null
  },
  "condition": {
    "predicate": null
  },
  "event": {
    "outcomes": [],
    "probabilityModel": null
  },
  "resource": {
    "unit": null,
    "initial": null,
    "min": null,
    "max": null,
    "sources": [],
    "sinks": []
  },
  "reward": {
    "amount": null,
    "unit": null,
    "eligibility": null
  },
  "progression": {
    "curve": null,
    "thresholds": []
  },
  "motivation": {
    "hypothesis": null,
    "metric": null
  },
  "balance": {
    "metric": null,
    "target": null,
    "tolerance": null
  },
  "risk": {
    "probability": null,
    "cost": null,
    "mitigation": null
  },
  "loop": {
    "entry": null,
    "exit": null,
    "reset": null
  },
  "feedback": {
    "signal": null,
    "delay": null
  },
  "state": {
    "variables": {}
  }
};
Object.assign(PARAMETER_TEMPLATES,{"vision":{"genre":null,"audience":null,"pillars":[]},"experience":{"desiredExperience":null,"channel":null,"metric":null},"dynamic":{"emergentBehavior":null,"mechanisms":[]},"asset":{"category":null,"attributes":{},"assetPath":null},"variable":{"dataType":null,"unit":null,"initial":null,"min":null,"max":null,"scope":"project"},"formula":{"expression":null,"unit":null,"rounding":null},"fsm":{"initialState":null,"terminalStates":[]},"transition":{"trigger":null,"guard":null,"effects":[]},"session":{"entry":null,"exit":null,"persistence":null},"interface":{"screen":null,"interaction":null,"feedback":null},"technical":{"component":null,"files":[],"interfaces":[]},"metric":{"definition":null,"target":null,"measurement":null},"invariant":{"predicate":null,"violation":null},"test":{"given":[],"when":[],"then":[]},"content":{"distribution":null,"unlock":null},"strategy":{"actor":null,"payoffs":[],"information":[]},"hypothesis":{"claim":null,"evidence":[],"metric":null},"milestone":{"scope":null,"acceptance":[]},"subgraph":{}});
Object.assign(PARAMETER_TEMPLATES,{"spatial":{"coordinateSystem":null,"dimensions":null,"cellSize":null,"adjacency":null,"placementRules":[],"navigation":null,"visibility":null},"timing":{"clock":null,"unit":null,"duration":null,"interval":null,"cooldown":null,"offlinePolicy":null,"concurrency":null},"inventory":{"slots":null,"capacity":null,"weightLimit":null,"stacking":null,"transferRules":[],"lossPolicy":null},"recipe":{"inputs":[],"outputs":[],"duration":null,"station":null,"requirements":[],"failurePolicy":null},"entity":{"category":null,"attributes":{},"tags":[],"inherits":null,"components":[],"spawnRules":[]},"combat":{"mode":null,"targeting":null,"damage":null,"range":null,"accuracy":null,"mitigation":null,"deathPolicy":null},"ability":{"target":null,"cost":null,"cooldown":null,"duration":null,"effects":[],"stacking":null},"quest":{"prerequisites":[],"objectives":[],"branches":[],"rewards":[],"failurePolicy":null},"loot":{"entries":[],"selection":null,"rollCount":null,"seedPolicy":null,"guarantees":[]},"match":{"mode":null,"phases":[],"participants":null,"winCondition":null,"lossCondition":null,"settlement":null},"team":{"size":null,"roles":[],"alignment":null,"synergies":[],"sharedResources":[]},"agentBehavior":{"perception":null,"priorities":[],"movement":null,"selection":null,"fallback":null},"persistence":{"scope":null,"savedFields":[],"checkpoint":null,"resetPolicy":null,"migration":null},"network":{"authority":null,"transport":null,"matchmaking":null,"replication":[],"disconnectPolicy":null,"validation":[],"latencyPolicy":null},"market":{"currency":null,"stock":[],"pricing":null,"refresh":null,"purchaseRules":[],"saleRules":[]}});
export function node(type,id=uid(),title=TYPES[type][0]){return {id,type,title,status:"draft",description:"",rules:"",rationale:"",criteria:"",reference:"",parameters:JSON.parse(JSON.stringify(PARAMETER_TEMPLATES[type]||{})),inputs:[port("in")],outputs:[port("out")]};}

export function blank(title="Yeni oyun tasarımı"){return {format:"efss.game-design",version:1,project:{title,description:""},nodes:[],edges:[],layout:{nodes:{}}};}

export function validate(g){
 const errors=[],warnings=[],fail=s=>errors.push(s),warn=s=>warnings.push(s);
 const obj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x),str=x=>typeof x==="string",id=x=>str(x)&&/^[a-zA-Z0-9_.:-]{1,128}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x);
 if(!obj(g)||g.format!=="efss.game-design"||g.version!==1||!Array.isArray(g.nodes)||!Array.isArray(g.edges)||!obj(g.project)||!str(g.project.title)||!obj(g.layout)||!obj(g.layout.nodes))return {errors:["EFSS v1 şeması geçersiz."],warnings};
 if(g.nodes.length>1000||g.edges.length>5000)return {errors:["Grafik boyutu sınırı aşıldı."],warnings};
 const ns=new Map(),es=new Set(),used=new Set(),targets=new Set(),degree=new Map(),deps=new Map();
 for(const n of g.nodes){
  if(!obj(n)||!id(n.id)||ns.has(n.id)||!Object.hasOwn(TYPES,n.type)||!str(n.title)||!n.title.trim()||!STATES.includes(n.status)||!obj(n.parameters)||["description","rules","rationale","criteria","reference"].some(k=>!str(n[k]))){fail("Geçersiz düğüm: "+(n?.id??"?"));continue;}
  ns.set(n.id,n);degree.set(n.id,0);deps.set(n.id,[]);
  for(const d of ["inputs","outputs"]){const seen=new Set();if(!Array.isArray(n[d])||n[d].length>64){fail(n.id+": port listesi");continue;}for(const p of n[d]){if(!obj(p)||!id(p.id)||seen.has(p.id)||!str(p.label)||!Object.hasOwn(REL,p.kind)||!str(p.dataType)||!p.dataType.trim())fail(n.id+": geçersiz port");else seen.add(p.id);}}
  const xy=g.layout.nodes[n.id];if(!obj(xy)||!Number.isFinite(xy.x)||!Number.isFinite(xy.y)||Math.abs(xy.x)>100000||Math.abs(xy.y)>100000)fail(n.id+": konum geçersiz.");
  if(n.type==="acceptance"&&!n.criteria.trim())warn(n.title+": kabul kriteri boş.");
  if(["decision","risk","motivation","balance","reward"].includes(n.type)&&!n.rationale.trim())warn(n.title+": tasarım gerekçesi eksik.");
 }
 for(const e of g.edges){
  if(!obj(e)||!id(e.id)||es.has(e.id)||!obj(e.from)||!obj(e.to)||!Object.hasOwn(REL,e.kind)||!str(e.label)||(e.semantics!==undefined&&!obj(e.semantics))){fail("Geçersiz bağlantı.");continue;}es.add(e.id);
  const a=ns.get(e.from.node),b=ns.get(e.to.node),p=Array.isArray(a?.outputs)&&a.outputs.find(x=>x?.id===e.from.port),q=Array.isArray(b?.inputs)&&b.inputs.find(x=>x?.id===e.to.port);
  if(!p||!q||a.id===b.id||p.kind!==e.kind||q.kind!==e.kind||!(p.dataType===q.dataType||p.dataType==="any"||q.dataType==="any")){fail(e.id+": port/tür uyuşmazlığı.");continue;}
  const sig=JSON.stringify([e.from,e.to]),t=JSON.stringify(e.to);if(used.has(sig)||targets.has(t))fail(e.id+": yinelenen bağlantı veya dolu giriş.");used.add(sig);targets.add(t);
  if(e.kind==="verification"&&b.type!=="acceptance")fail(e.id+": doğrulama hedefi kabul kriteri olmalı.");
  if(e.kind==="dependency")deps.get(a.id).push(b.id);
  degree.set(a.id,degree.get(a.id)+1);degree.set(b.id,degree.get(b.id)+1);
 }
 const state=new Map();function visit(k){if(state.get(k)===1){fail("Ön koşul döngüsü: "+k);return;}if(state.get(k)===2)return;state.set(k,1);for(const x of deps.get(k))visit(x);state.set(k,2);}for(const k of ns.keys())visit(k);
 for(const [k,n] of ns){if(!degree.get(k)&&n.type!=="note")warn(n.title+": bağlantısız.");if(n.type==="decision"&&g.edges.filter(e=>e?.from?.node===k&&e.kind==="flow").length<2)warn(n.title+": en az iki karar dalı tanımla.");if(n.type==="task"&&!n.criteria.trim()&&!g.edges.some(e=>e?.kind==="verification"&&e.from?.node===k))warn(n.title+": kabul koşulu yok.");}
 return {errors,warnings};
}

export function migrate(old){
 if(old?.format==="efss.game-design")return old;
 if(![1,2].includes(old?.version)||!Array.isArray(old.nodes)||!Array.isArray(old.edges))throw Error("Desteklenmeyen şema.");
 const g=blank("ÇuvukGraph aktarımı"),map=new Map();
 for(const v of old.nodes){const n=node(v.type,v.id,v.title);Object.assign(n,{status:v.status||"draft",parameters:{legacy:v.parameters||""},reference:v.reference||"",rules:v.rules||"",criteria:v.criteria||"",inputs:(v.inputs||[]).map(x=>port(x,"data")),outputs:(v.outputs||[]).map(x=>port(x,"data"))});map.set(n.id,n);g.nodes.push(n);g.layout.nodes[n.id]={x:v.x,y:v.y};}
 for(const [i,e] of old.edges.entries()){const a=map.get(e.source),b=map.get(e.target),k=e.kind||"flow";if(!a||!b)throw Error("Eski bağlantı ucu bulunamadı.");let p=e.sourcePort,q=e.targetPort;if(k!=="data"){p="out-"+i;q="in-"+i;a.outputs.push(port(p,k,"any",REL[k]));b.inputs.push(port(q,k,"any",REL[k]));}g.edges.push({id:e.id,kind:k,from:{node:a.id,port:p},to:{node:b.id,port:q},label:e.label||""});}
 return g;
}

export function example(){
 const g=blank("Örnek: macera döngüsü");g.project.description="Örnek, onaylanmış oyun dengesi değildir.";
 const specs=[["adventure","mechanic","Macera","Yeni karşılaşmayı başlat."],["encounter","event","Karşılaşma","Olay türünü seç."],["combat","system","Savaş","Sonucu HP, ATK ve DEF ile belirle."],["reward","reward","Ödül","Sonuca göre XP ve altın ver."],["growth","progression","Gelişim","XP ve ekipmanı ilerlemeye dönüştür."],["motivation","motivation","Yetkinlik hissi","İlerlemeyi oyuncuya anlaşılır göster."],["test","acceptance","Döngü testi",""]];
 for(const [i,[id,type,title,rules]] of specs.entries()){const n=node(type,id,title);n.rules=rules;n.inputs=[];n.outputs=[];if(id==="test")n.criteria="Ödül gelişimi etkiler ve yeni macera başlayabilir.";if(id==="reward")n.rationale="Ödül, kazanım ile harcanan çaba arasında anlaşılır ilişki kurar.";if(id==="motivation")n.rationale="Yetkinlik algısını destekleme hipotezi; oyuncu testi gerekir.";g.nodes.push(n);g.layout.nodes[id]={x:50+(i%4)*250,y:70+Math.floor(i/4)*230};}
 const links=[["adventure","encounter","flow"],["encounter","combat","flow"],["combat","reward","flow"],["reward","growth","flow"],["growth","adventure","feedback"],["growth","motivation","influence"],["growth","test","verification"]];
 for(const [i,[a,b,k]] of links.entries()){const p="out-"+i,q="in-"+i;g.nodes.find(n=>n.id===a).outputs.push(port(p,k,"any",REL[k]));g.nodes.find(n=>n.id===b).inputs.push(port(q,k,"any",REL[k]));g.edges.push({id:"e"+i,kind:k,from:{node:a,port:p},to:{node:b,port:q},label:""});}
 return g;
}

export function decisionExample(){
 const g=blank("Örnek: karar ve gelişim döngüsü");g.project.description="Örnek tasarım; oyun değerleri ve psikoloji hipotezleri onaylanmış değildir.";
 const specs=[
 ["player","player","Oyuncu",30,30,"Hedef: ilerleme; seçenekleri değerlendirebilir."],
 ["adventure","mechanic","Macera",300,30,"Yeni karşılaşmayı başlat."],
 ["encounter","event","Karşılaşma",570,30,"Olayı ağırlıklara göre seç."],
 ["decision","decision","Savaş veya kaç",840,30,"Oyuncu mevcut duruma göre seçenek seçer."],
 ["combat","system","Savaş",1110,30,"Savaş sonucu hesaplanır."],
 ["result","condition","Başarılı mı?",1380,30,"Başarı ve başarısızlık dallarını ayır."],
 ["retreat","action","Geri çekil",840,260,"Karşılaşmayı sonlandır, maliyeti uygula."],
 ["recovery","mechanic","Toparlanma",1380,260,"Başarısızlıktan sonra tekrar giriş sağla."],
 ["reward","reward","Ödül",1110,470,"Başarılı sonuca göre kaynak ve XP üret."],
 ["growth","progression","Gelişim",570,470,"Kaynakları gelişime dönüştür."],
 ["resource","resource","Kaynak ekonomisi",840,470,"Üretim ve harcamayı ayrı takip et."],
 ["risk","risk","Risk / bedel",1110,260,"Seçeneklerin maliyetini oyuncuya anlaşılır göster."],
 ["motivation","motivation","Yetkinlik hissi",300,470,"Gelişimi görünür kıl."],
 ["balance","balance","Denge kontrolü",570,260,"Ödül, zorluk ve maliyet dengesini değerlendir."],
 ["test","acceptance","Döngü kabulü",30,470,""]];
 for(const [id,type,title,x,y,rules] of specs){const n=node(type,id,title);n.rules=rules;n.inputs=[];n.outputs=[];n.rationale=["reward","risk","decision","balance","motivation"].includes(type)?"Tasarım hipotezi; oyuncu testi ve ölçüm ile doğrulanmalı.":"";if(id==="test")n.criteria="Başarı ödül ve gelişim üretir; kaçış ve başarısızlık yeniden maceraya dönebilir; kaynak sınırları korunur.";g.nodes.push(n);g.layout.nodes[id]={x,y};}
 const links=[["player","adventure","flow","Başla"],["adventure","encounter","flow","Yeni olay"],["encounter","decision","flow","Karşılaşma"],["decision","combat","flow","Savaş"],["decision","retreat","flow","Kaç"],["combat","result","flow","Sonuç"],["result","reward","flow","Başarılı"],["result","recovery","flow","Başarısız"],["retreat","recovery","flow","Toparlan"],["recovery","adventure","feedback","Yeniden dene"],["reward","resource","data","Kaynak kazanımı","resource_delta"],["reward","growth","data","XP kazanımı","xp_delta"],["resource","growth","data","Harcanabilir kaynak","resource_state"],["growth","adventure","feedback","Yeni güç seviyesi"],["risk","decision","influence","Algılanan maliyet"],["balance","reward","influence","Ödül dengesi"],["growth","motivation","influence","İlerleme algısı"],["growth","test","verification","Döngü"],["recovery","test","verification","Toparlanma"],["resource","test","verification","Kaynak sınırları"],["risk","reward","tradeoff","Risk ve ödül"]];
 for(const [i,[a,b,k,label,dt="any"]] of links.entries()){const p="out-"+i,q="in-"+i;g.nodes.find(n=>n.id===a).outputs.push(port(p,k,dt,label));g.nodes.find(n=>n.id===b).inputs.push(port(q,k,dt,label));g.edges.push({id:"e"+i,kind:k,from:{node:a,port:p},to:{node:b,port:q},label});}
 return g;
}
