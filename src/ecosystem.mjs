
import {TYPES,REL,blank,validate,migrate,decisionExample,node,port} from './model.mjs';
const copy=x=>JSON.parse(JSON.stringify(x));
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const validId=x=>typeof x==='string'&&/^[a-zA-Z0-9_.:-]{1,128}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x);
export function graphRecord(g,id='root',title='Ana grafik',parent=null){return {id,title,description:'',parent,nodes:copy(g.nodes),edges:copy(g.edges),layout:copy(g.layout)};}
export function localGraph(g,project){return {format:'efss.game-design',version:1,project:copy(project),nodes:copy(g.nodes),edges:copy(g.edges),layout:copy(g.layout)};}
export function upgrade(input){
 if(input?.format==='efss.game-design'&&input.version===2)return copy(input);
 const g=migrate(input),v=validate(g);if(v.errors.length)throw Error(v.errors.join(' · '));
 return {format:'efss.game-design',version:2,project:{...g.project,vision:'',genre:'',audience:'',pillars:[],constraints:[],revisionNotes:[]},rootGraph:'root',graphs:[graphRecord(g)],crossEdges:[]};
}
export function fresh(){return upgrade(blank());}
export function validateDocument(doc){
 const errors=[],warnings=[],fail=s=>errors.push(s),warn=s=>warnings.push(s);
 if(!obj(doc)||doc.format!=='efss.game-design'||doc.version!==2||!obj(doc.project)||typeof doc.project.title!=='string'||!doc.project.title.trim()||!validId(doc.rootGraph)||!Array.isArray(doc.graphs)||!Array.isArray(doc.crossEdges)||doc.graphs.length>100||doc.crossEdges.length>5000)return {errors:['Geçersiz EFSS v2 belge yapısı.'],warnings};
 const gs=new Map(),ns=new Map(),ds=new Map(),occupied=new Set(),owners=new Set(),edgeIds=new Set();
 const key=(g,n)=>JSON.stringify([g,n]),target=(g,n,p)=>JSON.stringify([g,n,p]);
 for(const g of doc.graphs){
  if(!obj(g)||!validId(g.id)||gs.has(g.id)||typeof g.title!=='string'||!g.title.trim()||typeof g.description!=='string'||!Array.isArray(g.nodes)||!Array.isArray(g.edges)||!obj(g.layout)){fail('Geçersiz grafik.');continue;}
  gs.set(g.id,g);const v=validate(localGraph(g,doc.project));errors.push(...v.errors.map(x=>g.id+': '+x));warnings.push(...v.warnings.filter(x=>!x.endsWith(': bağlantısız.')).map(x=>g.id+': '+x));
  for(const n of g.nodes){if(!obj(n)||!validId(n.id))continue;const k=key(g.id,n.id);ns.set(k,n);ds.set(k,[]);}
  for(const e of g.edges){if(!obj(e)||!obj(e.from)||!obj(e.to))continue;occupied.add(target(g.id,e.to.node,e.to.port));}
 }
 const root=gs.get(doc.rootGraph);if(!root||root.parent!==null)fail('Ana grafik bulunamadı veya üst sisteme bağlı.');
 for(const g of gs.values()){
  if(g.id!==doc.rootGraph){const p=g.parent,k=key(p?.graph,p?.node),n=ns.get(k);if(!obj(p)||!n||!['system','subgraph'].includes(n.type)||owners.has(k))fail(g.id+': geçersiz veya yinelenen üst sistem.');else owners.add(k);let seen=new Set([g.id]),cur=g;while(cur.id!==doc.rootGraph){const next=gs.get(cur.parent?.graph);if(!next||seen.has(next.id)){fail(g.id+': üst grafik döngüsü veya kopuk hiyerarşi.');break;}seen.add(next.id);cur=next;}}
  for(const n of g.nodes){if(!obj(n))continue;if(n.refs!==undefined){if(!Array.isArray(n.refs))fail(g.id+'/'+n.id+': refs dizi olmalı.');else for(const r of n.refs){if(!obj(r)||typeof r.relation!=='string'||!r.relation.trim()||!ns.has(key(r.graph,r.node)))fail(g.id+'/'+n.id+': kopuk referans.');}}}
  for(const e of g.edges){if(e?.kind==='dependency'&&ds.has(key(g.id,e.from?.node))&&ds.has(key(g.id,e.to?.node)))ds.get(key(g.id,e.from.node)).push(key(g.id,e.to.node));}
 }
 for(const e of doc.crossEdges){
  if(!obj(e)||!validId(e.id)||edgeIds.has(e.id)||!obj(e.from)||!obj(e.to)||e.from.graph===e.to.graph||!Object.hasOwn(REL,e.kind)||typeof e.label!=='string'||(e.semantics!==undefined&&!obj(e.semantics))){fail('Geçersiz sistemler arası bağlantı.');continue;}edgeIds.add(e.id);
  const a=ns.get(key(e.from.graph,e.from.node)),b=ns.get(key(e.to.graph,e.to.node)),p=Array.isArray(a?.outputs)&&a.outputs.find(x=>x?.id===e.from.port),q=Array.isArray(b?.inputs)&&b.inputs.find(x=>x?.id===e.to.port),t=target(e.to.graph,e.to.node,e.to.port);
  if(!p||!q||p.kind!==e.kind||q.kind!==e.kind||!(p.dataType===q.dataType||p.dataType==='any'||q.dataType==='any')||occupied.has(t)||(e.kind==='verification'&&b.type!=='acceptance')){fail(e.id+': geçersiz veya dolu sistemler arası port.');continue;}occupied.add(t);
  if(e.kind==='dependency')ds.get(key(e.from.graph,e.from.node)).push(key(e.to.graph,e.to.node));
 }
 const indegree=new Map([...ds.keys()].map(k=>[k,0]));for(const v of ds.values())for(const x of v)indegree.set(x,(indegree.get(x)||0)+1);const queue=[...indegree].filter(([,v])=>v===0).map(([k])=>k);for(let i=0;i<queue.length;i++)for(const x of ds.get(queue[i])||[]){indegree.set(x,indegree.get(x)-1);if(indegree.get(x)===0)queue.push(x);}if(queue.length!==ds.size)fail('Sistemler arası ön koşul döngüsü.');
 const connected=new Set();for(const g of gs.values()){for(const e of g.edges){connected.add(key(g.id,e?.from?.node));connected.add(key(g.id,e?.to?.node));}for(const n of g.nodes){if(!obj(n))continue;for(const r of Array.isArray(n.refs)?n.refs:[]){if(!obj(r))continue;connected.add(key(g.id,n.id));connected.add(key(r.graph,r.node));}}if(g.parent)connected.add(key(g.parent.graph,g.parent.node));}for(const e of doc.crossEdges){connected.add(key(e?.from?.graph,e?.from?.node));connected.add(key(e?.to?.graph,e?.to?.node));}
 for(const [k,n] of ns){if(n.type!=='note'&&!connected.has(k))warn(k+': bağlantısız.');if(n.type==='subgraph'&&!owners.has(k))warn(k+': alt grafik henüz tanımlı değil.');}
 return {errors,warnings};
}
export function impact(doc,graphId,nodeId){
 const key=(g,n)=>JSON.stringify([g,n]),adj=new Map();const add=(a,b)=>{if(!adj.has(a))adj.set(a,new Set());adj.get(a).add(b);};
 for(const g of doc.graphs){for(const e of g.edges)add(key(g.id,e.from.node),key(g.id,e.to.node));for(const n of g.nodes)for(const r of Array.isArray(n.refs)?n.refs:[])add(key(r.graph,r.node),key(g.id,n.id));if(g.parent)for(const n of g.nodes){add(key(g.parent.graph,g.parent.node),key(g.id,n.id));add(key(g.id,n.id),key(g.parent.graph,g.parent.node));}}
 for(const e of doc.crossEdges)add(key(e.from.graph,e.from.node),key(e.to.graph,e.to.node));
 const start=key(graphId,nodeId),seen=new Set([start]),queue=[start];for(let i=0;i<queue.length;i++)for(const x of adj.get(queue[i])||[])if(!seen.has(x)){seen.add(x);queue.push(x);}
 return queue.slice(1).map(x=>{const [graph,node]=JSON.parse(x);return {graph,node};});
}
export function ecosystemExample(){
 const doc=upgrade(decisionExample()),root=doc.graphs[0];doc.project.vision='Sonsuz macera döngüsü (taslak örnek)';doc.project.pillars=['Anlaşılır kararlar','Tekrar oynanabilirlik','Dengeli gelişim'];doc.project.genre='Macera / RPG';
 const combat=root.nodes.find(n=>n.id==='combat'),sub=blank('Savaş sistemi');
 for(const [i,[id,type,title]] of [['hp','variable','Can'],['damage','formula','Hasar formülü'],['state','state','Savaş durumu'],['transition','transition','Savaş sonucu'],['asset','asset','Düşman varlığı'],['fsm','fsm','Savaş durum makinesi'],['resolved','state','Savaş tamamlandı'],['attack','variable','Saldırı gücü'],['defense','variable','Savunma gücü']].entries()){const n=node(type,id,title);n.inputs=[];n.outputs=[];sub.nodes.push(n);sub.layout.nodes[id]={x:50+(i%3)*260,y:50+Math.floor(i/3)*220};}
 const find=id=>sub.nodes.find(n=>n.id===id);find('hp').parameters={dataType:'integer',unit:'HP',initial:null,min:0,max:null,scope:'project'};find('damage').parameters={expression:{op:'max',args:[0,{op:'subtract',args:[{ref:'attack'},{ref:'defense'}]}]},unit:'HP',rounding:null};find('damage').refs=['attack','defense','hp'].map(node=>({graph:'combat-detail',node,relation:'uses'}));find('attack').parameters={dataType:'integer',unit:'ATK',initial:null,min:0,max:null,scope:'project'};find('defense').parameters={dataType:'integer',unit:'DEF',initial:null,min:0,max:null,scope:'project'};find('state').refs=[{graph:'combat-detail',node:'asset',relation:'uses'}];find('transition').refs=[{graph:'combat-detail',node:'state',relation:'from'},{graph:'combat-detail',node:'resolved',relation:'to'}];find('transition').parameters={trigger:'combatResolved',guard:null,effects:[]};find('fsm').refs=[{graph:'combat-detail',node:'state',relation:'initialState'},{graph:'combat-detail',node:'transition',relation:'transition'},{graph:'combat-detail',node:'resolved',relation:'terminalState'}];find('damage').outputs.push(port('damage','data','hp_delta','Hasar'));find('state').inputs.push(port('damage','data','hp_delta','Hasar'));sub.edges.push({id:'damage-state',kind:'data',from:{node:'damage',port:'damage'},to:{node:'state',port:'damage'},label:'Hasar canı etkiler'});
 combat.outputs.push(port('detail','data','combat_context','Savaş bağlamı'));find('fsm').inputs.push(port('context','data','combat_context','Bağlam'));doc.graphs.push(graphRecord(sub,'combat-detail','Savaş ayrıntıları',{graph:'root',node:'combat'}));doc.crossEdges.push({id:'combat-context',kind:'data',from:{graph:'root',node:'combat',port:'detail'},to:{graph:'combat-detail',node:'fsm',port:'context'},label:'Savaş sistemi bağlamı'});return doc;
}

export function replaceActiveGraph(doc,graphId,local){
 const next=copy(doc),g=next.graphs.find(x=>x.id===graphId);if(!g)throw Error('Grafik bulunamadı.');
 const previous=g.layout||{};g.nodes=copy(local.nodes);g.edges=copy(local.edges);g.layout={...previous,...copy(local.layout)};next.project=copy(local.project);return next;
}
export function availableCrossPorts(doc,side){
 const result=[];for(const g of doc.graphs)for(const n of g.nodes)for(const p of n[side==='from'?'outputs':'inputs']||[])result.push({graph:g.id,node:n.id,port:p.id,kind:p.kind,dataType:p.dataType,label:g.title+' / '+n.title+' / '+p.label});
 return result;
}
export function connectCross(doc,from,to,id,label=''){
 const next=copy(doc),a=availableCrossPorts(next,'from').find(p=>p.graph===from.graph&&p.node===from.node&&p.port===from.port),b=availableCrossPorts(next,'to').find(p=>p.graph===to.graph&&p.node===to.node&&p.port===to.port);
 if(!a||!b||a.graph===b.graph||a.kind!==b.kind||!(a.dataType===b.dataType||a.dataType==='any'||b.dataType==='any'))throw Error('Uyumsuz çapraz portlar.');
 const endpoint=p=>({graph:p.graph,node:p.node,port:p.port});next.crossEdges.push({id,kind:a.kind,from:endpoint(a),to:endpoint(b),label});
 const v=validateDocument(next);if(v.errors.length)throw Error(v.errors.join(' · '));return next;
}
