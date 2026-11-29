
import {validateDocument} from './ecosystem.mjs';
import {semanticIssues} from './semantics.mjs';
const present=v=>v!==undefined&&v!==null&&(typeof v!=='string'||v.trim()!=='')&&(!Array.isArray(v)||v.length>0);
const essential={
 vision:['pillars'],player:['objective'],variable:['dataType','initial'],formula:['expression'],condition:['predicate'],decision:['alternatives'],resource:['unit','initial','min'],reward:['amount','eligibility'],progression:['curve'],timing:['clock','unit'],spatial:['coordinateSystem','placementRules'],inventory:['capacity','transferRules'],recipe:['inputs','outputs','duration'],entity:['category','attributes'],combat:['mode','damage','deathPolicy'],ability:['effects'],quest:['objectives'],loot:['entries','selection'],match:['phases','winCondition','lossCondition'],team:['size','roles'],agentBehavior:['priorities'],persistence:['savedFields','resetPolicy'],network:['authority','replication','disconnectPolicy'],market:['currency','pricing'],transition:['trigger'],metric:['definition','measurement'],invariant:['predicate'],test:['given','when','then'],technical:['component','interfaces']
};
export function readiness(doc){
 const structural=validateDocument(doc);const missing=[];if(structural.errors.length)return {ready:false,structural,missing};
 const add=(graph,node,field,message)=>missing.push({graph,node,field,message});
 for(const k of ['vision','genre','audience','pillars'])if(!present(doc.project[k]))add(null,null,'project.'+k,'Proje kararı eksik: '+k);
 const nodes=doc.graphs.flatMap(g=>g.nodes.map(n=>({g,n})));
 if(!nodes.some(({n})=>n.type==='acceptance'||n.type==='test'))add(null,null,'acceptance','En az bir test veya kabul kriteri gerekli.');
 if(!nodes.some(({n})=>n.type==='loop'||n.type==='session')&&!doc.graphs.some(g=>g.edges.some(e=>e.kind==='feedback'))&&!doc.crossEdges.some(e=>e.kind==='feedback'))add(null,null,'loop','Ana oyun döngüsü tanımlanmalı.');
 for(const {g,n} of nodes){
  if(n.type==='note')continue;
  if(['draft','blocked'].includes(n.status))add(g.id,n.id,'status','Düğüm henüz geliştirmeye hazır değil.');
  if(!present(n.rules)&&!['acceptance','test','asset','note','variable','formula','vision','technical','fsm'].includes(n.type))add(g.id,n.id,'rules','Davranış kuralı eksik.');
  if(n.type==='acceptance'&&!present(n.criteria))add(g.id,n.id,'criteria','Kabul ölçütü eksik.');
  for(const k of essential[n.type]||[])if(!present(n.parameters[k]))add(g.id,n.id,'parameters.'+k,'Gerekli parametre eksik: '+k);
  if(n.type==='fsm'){
   const refs=n.refs||[],targets=refs.map(r=>({r,n:doc.graphs.find(g=>g.id===r.graph)?.nodes.find(n=>n.id===r.node)}));
   if(targets.filter(x=>x.r.relation==='initialState'&&x.n?.type==='state').length!==1)add(g.id,n.id,'refs.initialState','Tek bir başlangıç durumu gerekli.');
   const transitions=targets.filter(x=>x.r.relation==='transition'&&x.n?.type==='transition');
   if(!transitions.length)add(g.id,n.id,'refs.transition','Durum geçişi gerekli.');
   for(const {r,n:t} of transitions)for(const relation of ['from','to'])if((t.refs||[]).filter(q=>q.relation===relation&&doc.graphs.find(g=>g.id===q.graph)?.nodes.some(n=>n.id===q.node&&n.type==='state')).length!==1)add(r.graph,r.node,'refs.'+relation,'Geçişin '+relation+' durum referansı eksik.');
  }
 }
 missing.push(...semanticIssues(doc));
 return {ready:missing.length===0&&structural.warnings.length===0,structural,missing};
}
