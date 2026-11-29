
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const finite=v=>typeof v==='number'&&Number.isFinite(v);
const ops={add:[2,Infinity],subtract:[2,2],multiply:[2,Infinity],divide:[2,2],min:[2,Infinity],max:[2,Infinity],clamp:[3,3],pow:[2,2],floor:[1,1],ceil:[1,1],round:[1,1],abs:[1,1],lt:[2,2],lte:[2,2],gt:[2,2],gte:[2,2],eq:[2,2],neq:[2,2],and:[2,Infinity],or:[2,Infinity],not:[1,1],if:[3,3]};
export function semanticIssues(doc){
 const issues=[],lookup=(g,n)=>doc.graphs.find(x=>x.id===g)?.nodes.find(x=>x.id===n);
 const add=(g,n,field,message)=>issues.push({graph:g,node:n,field,message});
 function expression(x,g,n,field,depth=0){
  if(depth>40){add(g,n,field,'İfade çok derin.');return;}
  if(x===null||typeof x==='string'||typeof x==='boolean'||finite(x))return; // human-readable strings remain design descriptions, not executable
  if(!object(x)){add(g,n,field,'İfade nesnesi geçersiz.');return;}
  if(Object.hasOwn(x,'ref')){const ref=x.ref,target=typeof ref==='string'?lookup(g,ref):object(ref)?lookup(ref.graph,ref.node):null;if(!target||!['variable','resource','formula','state'].includes(target.type))add(g,n,field,'Formül referansı çözülemedi.');return;}
  const range=ops[x.op];if(!range||!Array.isArray(x.args)||x.args.length<range[0]||x.args.length>range[1]){add(g,n,field,'İşlem veya argüman sayısı geçersiz.');return;}
  if(x.op==='divide'&&x.args[1]===0)add(g,n,field,'Sıfıra bölme.');
  for(const a of x.args)expression(a,g,n,field,depth+1);
 }
 for(const g of doc.graphs)for(const n of g.nodes){
  const p=n.parameters,report=(field,message)=>add(g.id,n.id,field,message);
  if(['variable','resource'].includes(n.type)){
   for(const k of ['initial','min','max'])if(p[k]!==null&&p[k]!==undefined&&!finite(p[k])&&n.type==='resource')report('parameters.'+k,'Kaynak değeri sayısal olmalı.');
   if(finite(p.min)&&finite(p.max)&&p.min>p.max)report('parameters.min','Alt sınır üst sınırdan büyük.');
   if(finite(p.initial)&&((finite(p.min)&&p.initial<p.min)||(finite(p.max)&&p.initial>p.max)))report('parameters.initial','Başlangıç değeri sınırların dışında.');
  }
  if(n.type==='formula'&&p.expression!==undefined)expression(p.expression,g.id,n.id,'parameters.expression');
  if(['condition','invariant'].includes(n.type)&&p.predicate!==undefined)expression(p.predicate,g.id,n.id,'parameters.predicate');
  if(n.type==='transition'&&p.guard!==undefined)expression(p.guard,g.id,n.id,'parameters.guard');
  if(n.type==='loot'&&Array.isArray(p.entries)&&p.entries.length){
   const probs=p.entries.filter(e=>object(e)&&Object.hasOwn(e,'probability'));const weights=p.entries.filter(e=>object(e)&&Object.hasOwn(e,'weight'));
   if(probs.some(e=>!finite(e.probability)||e.probability<0||e.probability>1))report('parameters.entries','Olasılıklar 0–1 aralığında olmalı.');
   if(weights.some(e=>!finite(e.weight)||e.weight<0))report('parameters.entries','Ağırlıklar negatif olamaz.');
   if(p.selection==='weighted'&&weights.length===p.entries.length&&weights.every(e=>e.weight===0))report('parameters.entries','Toplam ağırlık sıfır.');
   if(p.selection==='exclusive'&&probs.length===p.entries.length&&probs.every(e=>finite(e.probability))&&Math.abs(probs.reduce((s,e)=>s+e.probability,0)-1)>1e-8)report('parameters.entries','Birbirini dışlayan olasılıkların toplamı 1 olmalı.');
  }
  if(n.type==='fsm'){
   const refs=n.refs||[],k=r=>JSON.stringify([r.graph,r.node]),start=refs.find(r=>r.relation==='initialState'),ts=refs.filter(r=>r.relation==='transition'),term=refs.filter(r=>r.relation==='terminalState');if(!start||!ts.length)continue;
   const adj=new Map(),states=new Set([k(start),...term.map(k),...refs.filter(r=>r.relation==='state').map(k)]);
   for(const r of ts){const t=lookup(r.graph,r.node);if(t?.type!=='transition')continue;const a=(t.refs||[]).find(x=>x.relation==='from'),b=(t.refs||[]).find(x=>x.relation==='to');if(!a||!b)continue;states.add(k(a));states.add(k(b));if(!adj.has(k(a)))adj.set(k(a),[]);adj.get(k(a)).push(k(b));}
   const seen=new Set([k(start)]),q=[k(start)];for(let i=0;i<q.length;i++)for(const x of adj.get(q[i])||[])if(!seen.has(x)){seen.add(x);q.push(x);}for(const s of states)if(!seen.has(s))report('refs','Başlangıçtan erişilemeyen durum: '+s);
  }
 }
 return issues;
}
