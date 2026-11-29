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
export const PROFILE_LINKS={
  "shelter": [
    [
      "rooms",
      "assign",
      "influence",
      "Yerleşim kapasitesi"
    ],
    [
      "workers",
      "assign",
      "data",
      "Personel özellikleri"
    ],
    [
      "assign",
      "produce",
      "flow",
      "İş ataması"
    ],
    [
      "produce",
      "stock",
      "data",
      "Üretilen kaynak"
    ],
    [
      "stock",
      "upgrade",
      "data",
      "Geliştirme maliyeti"
    ],
    [
      "upgrade",
      "rooms",
      "feedback",
      "Yeni oda kapasitesi"
    ],
    [
      "incident",
      "stock",
      "influence",
      "Tüketim ve kayıp"
    ],
    [
      "assign",
      "rooms",
      "flow",
      "Yer değiştir"
    ]
  ],
  "craft": [
    [
      "calendar",
      "npc",
      "influence",
      "Çalışma saatleri"
    ],
    [
      "npc",
      "quest",
      "flow",
      "Görev erişimi"
    ],
    [
      "quest",
      "gather",
      "flow",
      "Hedef kaynak"
    ],
    [
      "gather",
      "inventory",
      "data",
      "Toplanan eşya"
    ],
    [
      "inventory",
      "recipe",
      "data",
      "Malzeme"
    ],
    [
      "recipe",
      "unlock",
      "flow",
      "Üretim deneyimi"
    ],
    [
      "unlock",
      "gather",
      "feedback",
      "Yeni araçlar"
    ],
    [
      "recipe",
      "quest",
      "feedback",
      "Görev teslimi"
    ]
  ],
  "explore-business": [
    [
      "day",
      "explore",
      "flow",
      "Keşif evresi"
    ],
    [
      "explore",
      "catch",
      "flow",
      "Karşılaşma"
    ],
    [
      "catch",
      "stock",
      "data",
      "Toplanan içerik"
    ],
    [
      "stock",
      "cook",
      "data",
      "Malzemeler"
    ],
    [
      "cook",
      "sell",
      "data",
      "Ürün"
    ],
    [
      "sell",
      "upgrade",
      "data",
      "Gelir"
    ],
    [
      "upgrade",
      "explore",
      "feedback",
      "Yeni keşif kapasitesi"
    ],
    [
      "day",
      "sell",
      "flow",
      "İşletme evresi"
    ],
    [
      "sell",
      "day",
      "feedback",
      "Gün sonu"
    ]
  ],
  "autobattler": [
    [
      "match",
      "shop",
      "flow",
      "Hazırlık turu"
    ],
    [
      "shop",
      "board",
      "data",
      "Satın alınan birim"
    ],
    [
      "board",
      "team",
      "data",
      "Dizilim"
    ],
    [
      "team",
      "combat",
      "data",
      "Sinerji ve birimler"
    ],
    [
      "combat",
      "reward",
      "flow",
      "Tur sonucu"
    ],
    [
      "reward",
      "match",
      "feedback",
      "Yeni tur / maç sonu"
    ],
    [
      "reward",
      "shop",
      "data",
      "Tur ekonomisi"
    ],
    [
      "network",
      "match",
      "influence",
      "Maç otoritesi"
    ]
  ],
  "extraction": [
    [
      "prepare",
      "raid",
      "flow",
      "Sefer başlat"
    ],
    [
      "raid",
      "map",
      "flow",
      "Keşif"
    ],
    [
      "map",
      "enemy",
      "influence",
      "Konum ve algı"
    ],
    [
      "map",
      "loot",
      "flow",
      "Ganimet ara"
    ],
    [
      "enemy",
      "extract",
      "influence",
      "Çatışma riski"
    ],
    [
      "loot",
      "extract",
      "data",
      "Taşınan ganimet"
    ],
    [
      "extract",
      "save",
      "flow",
      "Başarılı tahliye"
    ],
    [
      "extract",
      "prepare",
      "flow",
      "Başarısızlık / kayıp"
    ],
    [
      "save",
      "base",
      "data",
      "Kalıcı kaynak"
    ],
    [
      "base",
      "prepare",
      "feedback",
      "Geliştirilmiş teçhizat"
    ]
  ],
  "roguelike": [
    [
      "encounter",
      "choice",
      "flow",
      "Olay seçimi"
    ],
    [
      "choice",
      "combat",
      "flow",
      "Çatışma"
    ],
    [
      "choice",
      "loot",
      "flow",
      "Çatışmasız ödül"
    ],
    [
      "combat",
      "loot",
      "flow",
      "Savaş sonucu"
    ],
    [
      "loot",
      "ability",
      "data",
      "Yetenek kazanımı"
    ],
    [
      "ability",
      "growth",
      "influence",
      "Karakter gücü"
    ],
    [
      "growth",
      "encounter",
      "feedback",
      "Yeni adım"
    ],
    [
      "growth",
      "save",
      "data",
      "Kalıcı kazanım"
    ],
    [
      "save",
      "encounter",
      "influence",
      "Yeni koşu başlangıcı"
    ]
  ],
  "tactical": [
    [
      "lobby",
      "hero",
      "flow",
      "Kahraman seçimi"
    ],
    [
      "hero",
      "team",
      "data",
      "Rol ve özellik"
    ],
    [
      "team",
      "map",
      "flow",
      "Arena başlangıcı"
    ],
    [
      "map",
      "combat",
      "data",
      "Konum ve görüş"
    ],
    [
      "ability",
      "combat",
      "influence",
      "Yetenek etkisi"
    ],
    [
      "combat",
      "reward",
      "flow",
      "Maç sonucu"
    ],
    [
      "reward",
      "lobby",
      "feedback",
      "Yeni maç"
    ],
    [
      "network",
      "lobby",
      "influence",
      "Eşleştirme ve otorite"
    ],
    [
      "network",
      "combat",
      "influence",
      "Durum senkronizasyonu"
    ],
    [
      "hero",
      "ability",
      "data",
      "Kahraman yetenekleri"
    ]
  ]
};
export function profileExample(id){
 const p=PROFILES.find(x=>x.id===id);if(!p)throw Error('Bilinmeyen şablon.');
 const g=blank(p.title);g.project.description=p.reference+' türünden esinlenen özgün, taslak mekanik şablonu; referans oyunun birebir GDD dosyası değildir.';
 for(const [i,[key,type,title]] of p.systems.entries()){const n=node(type,key,title);n.inputs=[];n.outputs=[];n.description='Tasarımcı tarafından doldurulacak sistem.';g.nodes.push(n);g.layout.nodes[key]={x:50+i%4*280,y:60+Math.floor(i/4)*220};}
 for(const [i,[a,b,kind,label]] of PROFILE_LINKS[id].entries()){const p='out-'+i,q='in-'+i;const source=g.nodes.find(n=>n.id===a),target=g.nodes.find(n=>n.id===b);source.outputs.push(port(p,kind,'any',label));target.inputs.push(port(q,kind,'any',label));g.edges.push({id:'e'+i,kind,from:{node:a,port:p},to:{node:b,port:q},label});}
 return upgrade(g);
}
