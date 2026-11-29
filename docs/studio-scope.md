# EFSS Indie Studio kapsamı

Referanslar: Fallout Shelter, Graveyard Keeper, Dave the Diver, Teamfight Tactics, Escape from Duckov, Capybara Go, Bullet Echo. Hedef bu oyunların mekanik ailelerini ifade etmek; birebir kopyalarını veya AAA/MMO altyapısını üretmek değildir.

| Mekanik ailesi | Düğüm sözleşmesi |
|---|---|
| Yerleşim, görüş, hareket | spatial |
| Takvim, üretim zamanı, cooldown, çevrimdışı ilerleme | timing |
| Envanter, ekipman, ganimet | inventory, entity, loot |
| Üretim, yemek, teknoloji | recipe, progression |
| NPC, görev, diyalog | agentBehavior, quest |
| Hasar, otomatik savaş, yetenek | combat, ability |
| Maç, tur, sefer, takım sinerjisi | match, team |
| Kalıcılık, reset, tahliye kaybı | persistence, inventory |
| PvP, otorite, eşleştirme, kopma | network |
| Ticaret ve kaynak ekonomisi | market, resource, balance |

Şablonlar başlangıç düğümleri ve örnek akış/geri besleme ilişkileri sağlar. Bunlar taslak tasarım önerileridir; bağlantılar ve parametreler özgün oyun gereksinimine göre düzenlenmelidir. null değer bilinmeyen/kararlaştırılmamış tasarım kararıdır. Oyun türlerinin tüm ayrıntıları modellenmiş veya uygulanmış değildir. Oyun motoru, network runtime, simülasyon, sprite veya varlık ikilileri eklenmez. Dosya referansları kullanılabilir; tek JSON bütün semantik tasarımı taşır.

TFT/Bullet Echo türlerinde çok oyunculu kurallar, sunucu otoritesi, durum senkronizasyonu, eşleştirme, bağlantı kopması ve güvenlik için uygulama sözleşmesi tanımlanır; EFSS bunları çalıştırmaz.

Kabul: her tür şablonu v2 JSON olarak doğrulanır, açılır ve tüm alt grafiklerle export edilebilir. Gerçek oyun üretim yeterliliği için bir özgün dikey dilim tasarlanıp kodlanarak test edilmelidir.
