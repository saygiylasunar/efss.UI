import {blank,node,port} from './model.mjs';
import {upgrade} from './ecosystem.mjs';
export const PROFILES=[
  {
    "id": "shelter",
    "title": "Üs ve koloni yönetimi",
    "reference": "Fallout Shelter",
    "systems": [
      [
        "rooms",
        "spatial",
        "Oda yerleşimi"
      ],
      [
        "workers",
        "entity",
        "Personel"
      ],
      [
        "assign",
        "decision",
        "İş dağıtımı"
      ],
      [
        "produce",
        "recipe",
        "Kaynak üretimi"
      ],
      [
        "stock",
        "resource",
        "Kaynak stoku"
      ],
      [
        "incident",
        "event",
        "Olay"
      ],
      [
        "upgrade",
        "progression",
        "Üs gelişimi"
      ]
    ]
  },
  {
    "id": "craft",
    "title": "Üretim ve yaşam simülasyonu",
    "reference": "Graveyard Keeper",
    "systems": [
      [
        "calendar",
        "timing",
        "Takvim"
      ],
      [
        "npc",
        "agentBehavior",
        "NPC rutini"
      ],
      [
        "quest",
        "quest",
        "Görev ve diyalog"
      ],
      [
        "gather",
        "mechanic",
        "Toplama"
      ],
      [
        "inventory",
        "inventory",
        "Envanter"
      ],
      [
        "recipe",
        "recipe",
        "Üretim"
      ],
      [
        "unlock",
        "progression",
        "Teknoloji açma"
      ]
    ]
  },
  {
    "id": "explore-business",
    "title": "Keşif ve işletme",
    "reference": "Dave the Diver",
    "systems": [
      [
        "day",
        "timing",
        "Gün döngüsü"
      ],
      [
        "explore",
        "spatial",
        "Keşif alanı"
      ],
      [
        "catch",
        "mechanic",
        "Toplama"
      ],
      [
        "stock",
        "inventory",
        "Stok"
      ],
      [
        "cook",
        "recipe",
        "Hazırlama"
      ],
      [
        "sell",
        "market",
        "Satış"
      ],
      [
        "upgrade",
        "progression",
        "İşletme geliştirme"
      ]
    ]
  },
  {
    "id": "autobattler",
    "title": "Turlu otomatik savaş",
    "reference": "Teamfight Tactics",
    "systems": [
      [
        "match",
        "match",
        "Tur ve maç"
      ],
      [
        "shop",
        "market",
        "Birim mağazası"
      ],
      [
        "board",
        "spatial",
        "Tahta yerleşimi"
      ],
      [
        "team",
        "team",
        "Takım sinerjisi"
      ],
      [
        "combat",
        "combat",
        "Otomatik savaş"
      ],
      [
        "reward",
        "reward",
        "Tur sonucu"
      ],
      [
        "network",
        "network",
        "PvP sözleşmesi"
      ]
    ]
  },
  {
    "id": "extraction",
    "title": "Ganimet ve tahliye",
    "reference": "Escape from Duckov",
    "systems": [
      [
        "prepare",
        "inventory",
        "Teçhizat hazırlığı"
      ],
      [
        "raid",
        "match",
        "Sefer"
      ],
      [
        "map",
        "spatial",
        "Keşif haritası"
      ],
      [
        "enemy",
        "agentBehavior",
        "Düşman davranışı"
      ],
      [
        "loot",
        "loot",
        "Ganimet"
      ],
      [
        "extract",
        "condition",
        "Tahliye / kayıp"
      ],
      [
        "base",
        "recipe",
        "Üs üretimi"
      ],
      [
        "save",
        "persistence",
        "Kalıcı depo"
      ]
    ]
  },
  {
    "id": "roguelike",
    "title": "Rastlantısal macera RPG",
    "reference": "Capybara Go",
    "systems": [
      [
        "encounter",
        "event",
        "Karşılaşma"
      ],
      [
        "choice",
        "decision",
        "Seçim"
      ],
      [
        "combat",
        "combat",
        "Otomatik savaş"
      ],
      [
        "loot",
        "loot",
        "Ödül seçimi"
      ],
      [
        "ability",
        "ability",
        "Yetenek"
      ],
      [
        "growth",
        "progression",
        "Gelişim"
      ],
      [
        "save",
        "persistence",
        "Kalıcı ilerleme"
      ]
    ]
  },
  {
    "id": "tactical",
    "title": "Gerçek zamanlı takım çatışması",
    "reference": "Bullet Echo",
    "systems": [
      [
        "lobby",
        "match",
        "Maç"
      ],
      [
        "hero",
        "entity",
        "Kahraman"
      ],
      [
        "team",
        "team",
        "Takım"
      ],
      [
        "map",
        "spatial",
        "Görüş ve hareket"
      ],
      [
        "combat",
        "combat",
        "Çatışma"
      ],
      [
        "ability",
        "ability",
        "Yetenek"
      ],
      [
        "network",
        "network",
        "Ağ sözleşmesi"
      ],
      [
        "reward",
        "reward",
        "Maç sonucu"
      ]
    ]
  }
];
export function profileExample(id){
 const p=PROFILES.find(x=>x.id===id);if(!p)throw Error('Bilinmeyen şablon.');
 const g=blank(p.title);g.project.description=p.reference+' türünden esinlenen özgün, taslak mekanik şablonu; referans oyunun birebir GDD dosyası değildir.';
 for(const [i,[key,type,title]] of p.systems.entries()){const n=node(type,key,title);n.inputs=[];n.outputs=[];n.description='Tasarımcı tarafından doldurulacak sistem.';g.nodes.push(n);g.layout.nodes[key]={x:50+i%4*280,y:60+Math.floor(i/4)*220};}
 return upgrade(g);
}
