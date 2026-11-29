import {blank,node,port} from './model.mjs';
import {upgrade} from './ecosystem.mjs';
export function damExample(){
 const g=blank('Örnek: Baraj Kolonisi');
 const rows=[
 ['space','spatial','Baraj yerleşimi','Dolu hücreye inşa edilmez; üretim odaları bir koridorla bağlı olmalıdır.',{coordinateSystem:'grid',dimensions:[8,6],cellSize:1,placementRules:['empty-cell','connected-corridor']}],
 ['clock','timing','Üretim zamanı','Her turda önce giriş, sonra üretim, tüketim ve hasar hesaplanır.',{clock:'turn',unit:'turn',duration:1,offlinePolicy:'none'}],
 ['water','resource','Rezervuar suyu','Su 0–100 arasında tutulur; taşma durumunda hasar oluşur.',{unit:'water',initial:40,min:0,max:100}],
 ['power','resource','Enerji','Enerji 0–60 arasında tutulur. Her üretim turu stoktan beslenir.',{unit:'energy',initial:10,min:0,max:60}],
 ['turbine','recipe','Türbin','Su yeterliyse 4 su tüketerek 3 enerji üret; stok sınırında fazlalık kaybolur.',{inputs:[{ref:{graph:'root',node:'water'},amount:4}],outputs:[{ref:{graph:'root',node:'power'},amount:3}],duration:1}],
 ['health','variable','Yapısal dayanıklılık','Hasar ve onarım sonrasında 0–100 sınırını koru.',{dataType:'integer',unit:'hp',initial:100,min:0,max:100}],
 ['pressure','formula','Basınç hasarı','Su 80 değerini geçerse aradaki farkın onda biri kadar aşağı yuvarlanmış hasar ver.',{expression:{op:'floor',args:[{op:'divide',args:[{op:'max',args:[0,{op:'subtract',args:[{ref:'water'},80]}]},10]}]},unit:'hp',rounding:'floor'}],
 ['repair','recipe','Onarım','Enerji varsa 2 enerji tüket, 5 dayanıklılık onar.',{inputs:[{ref:{graph:'root',node:'power'},amount:2}],outputs:[{ref:{graph:'root',node:'health'},amount:5}],duration:1}],
 ['choice','decision','İş dağıtımı','Oyuncu her tur üretim veya onarım seçer.',{actor:'player',alternatives:['turbine','repair']}],
 ['loop','loop','Ana tur','Giriş → karar → üretim/onarım → basınç → yeni tur. Dayanıklılık sıfırda oturum biter.',{entry:'clock',exit:'health=0',reset:'new-game'}],
 ['test','acceptance','Kabul ölçütleri','',{ }]
 ];
 for(const [i,[id,type,title,rules,parameters]] of rows.entries()){const n=node(type,id,title);n.status='ready';n.rules=rules;n.parameters=parameters;n.rationale='Örnek tasarım kararı; oyun dengesi için test edilmelidir.';n.inputs=[];n.outputs=[];if(id==='test')n.criteria='Su ve enerji negatif olmaz; türbin maliyetini karşılayamıyorsa çalışmaz; 90 su seviyesinde 1 hasar oluşur; onarım 100 değerini aşmaz; dayanıklılık sıfırsa yeni tur başlamaz.';g.nodes.push(n);g.layout.nodes[id]={x:50+i%4*275,y:60+Math.floor(i/4)*235};}
 const links=[['space','choice','influence','Mevcut modüller'],['clock','loop','flow','Tur'],['loop','choice','flow','Karar'],['water','turbine','data','Su'],['choice','turbine','flow','Üretim'],['choice','repair','flow','Onarım'],['turbine','power','data','Enerji'],['power','repair','data','Maliyet'],['water','pressure','data','Su seviyesi'],['pressure','health','data','Hasar'],['repair','health','data','Onarım'],['health','loop','feedback','Devam/bitir'],['turbine','loop','feedback','Tur sonu'],['health','test','verification','Dayanıklılık sınırı'],['water','test','verification','Su sınırı'],['power','test','verification','Enerji sınırı']];
 for(const [i,[a,b,k,label]] of links.entries()){const p='out-'+i,q='in-'+i;g.nodes.find(n=>n.id===a).outputs.push(port(p,k,'any',label));g.nodes.find(n=>n.id===b).inputs.push(port(q,k,'any',label));g.edges.push({id:'e'+i,kind:k,from:{node:a,port:p},to:{node:b,port:q},label});}
 const doc=upgrade(g);Object.assign(doc.project,{vision:'Küçük bir baraj kolonisini üretim ve onarım kararlarıyla ayakta tut.',genre:'Tur tabanlı yönetim',audience:'Kaynak yönetimi ve üs inşası seven oyuncular',pillars:['Anlaşılır kaynak dengesi','Sonuçları görülebilen kararlar','Küçük ölçekli inşa']});doc.project.description='EFSS doğrulama örneği; tam oyun GDD’si veya kullanıcının onaylı oyun tasarımı değildir.';return doc;
}
