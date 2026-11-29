# EFSS.UI — Kullanım kılavuzu
ComfyUI estetiğinde, **çalıştırılmayan** semantik oyun tasarım grafiği. Oyun motoru, model yükleyici, Run veya UI'ya AI bağlantısı yoktur.

## Kullanım
Node.js 20+ ile:
```sh
npm start
```
http://localhost:8080 adresini aç. Harici paket kurulumu gerekmez; Node.js yerel HTTP sunucusu kullanılır. İlk açılışta ana grafik ve savaş alt grafiği olan örnek gelir. Sığdır düğmesi aktif grafiğin tamamını gösterir. Üst seçim ile grafikler arasında geç; Sistem/Alt sistem düğümünden alt grafik oluştur. Boş alana tıklayınca proje sözleşmesini ve grafikler arası bağlantıları JSON olarak düzenleyebilirsin. Düğümde referans ve etki alanı; bağlantıda koşul/etki JSON alanı vardır. Soldaki renk kodlu düğüm gruplarından düğüm ekle, portları sürükleyerek bağla, sağdan mantık ve parametreleri düzenle. Bir portun türünü değiştirmek/silmek için önce ona bağlı bağlantıları kaldır. JSON içe/dışa aktarım ve geçerli grafiğin yerel otomatik kaydı vardır. LiteGraph kaynak kodu MIT lisansıyla sabit upstream commit'ten vendor dizinine alınmıştır; editör çevrimdışı çalışır. Exo 2 ve Source Sans 3 yerel, OFL lisanslı yazı tipleridir; Adobe hesabı veya internet bağlantısı gerekmez.

Portları sağdaki Girişler/Çıkışlar bölümünde etiket, ID, ilişki ve veri tipi alanlarıyla düzenle; Portları uygula ile kaydet. İlişki anahtarları: flow, data, dependency, verification, influence, feedback, tradeoff. Aynı ilişki türündeki portlar görsel olarak bağlanabilir, veri tipi uyumluluğu denetimde kontrol edilir. Bir giriş tek bağlantı alır; birleşim için ayrı girişler ekle. Düğüm ve portlar semantik türlere göre denetlenir. Düğüm tiplerinin öneri parametreleri boş/null olarak başlar; değerleri tasarımcı belirler.

## Oyun deposuna entegrasyon
Dışa aktarılan dosyayı hedef oyunda `.efss/game-design.json` olarak sakla. `integration/AGENTS.md` içeriğini hedef projenin mevcut AGENTS.md dosyasına birleştir. AI, GitHub/MCP ile JSON'u okur; UI veya EFSS sunucusuna bağlanmaz. JSON tek semantik kaynak; layout yalnızca sunum içindir. `schema/game-design.schema.json` yapıyı, `src/model.mjs` çapraz ilişkileri doğrular. Eski CuvukGraph v1/v2 ve EFSS v1 dosyaları v2 tek belgeye dönüştürülür. v2, graphs/rootGraph/crossEdges içerir; tüm alt grafikler ve referanslar aynı JSON dosyasındadır. src/ecosystem.mjs hiyerarşi, çapraz port ve referansları doğrular. Formül/guard/FSM tanımları tasarım verisidir; simülatör veya formel doğruluk kanıtı yoktur. Etki alanı ilişkisel erişilebilirliktir; nicel nedensellik hesabı değildir. Alt grafik ve çapraz referansları olan düğümleri silmeden önce bağlantıları kaldır. Örnek taslak değerler içerir. Örnek parametreler oyun gereksinimi değildir.

## Tasarım anayasası
- Mekanik → dinamik → deneyim (MDA): kuralları, ortaya çıkan davranışı ve hedeflenen deneyimi ayrı düğümlerde ifade et.
- Oyun teorisi: ajan, strateji, bilgi, fayda, maliyet, risk, ödünleşim ve karar koşullarını açıkla; tek oyunculu sistemlerde de karar/fayda mantığını kullan. Denge iddiaları kanıtlanmadıkça hipotezdir.
- Psikoloji: özerklik, yetkinlik, ilişkililik, anlaşılır geri bildirim ve adil zorluk. Oyuncu davranışına dair varsayımları test edilebilir gerekçe ve kriterlere bağla.
- Sistem tasarımı: kaynak üretimi/tüketimi, olasılıklar, sınırlamalar, geri besleme, başarısızlık ve toparlanma, ilerleme. Döngüyü parçalamadan değişiklik yap; akış döngüsü normal, ön koşul döngüsü hatadır.
- Her kural için kaynak, gerekçe, parametre ve doğrulanabilir kabul koşulu yaz; belirsizleri taslak olarak işaretle.

## Tipografi ve kaynak
Türkçe UTF-8; Exo 2 başlıklarda ve düğüm başlıklarında, Source Sans 3 metinlerde ve portlarda, sistem monospace fontu JSON alanlarında. Her iki açık kaynak fontun OFL lisansı `vendor/fonts` altında bulunur; Adobe Kit ID alanı kaldırılmıştır. Segoe UI/Arial yedektir. Kullanılan açık kaynak bileşen: https://github.com/jagenjo/litegraph.js (MIT, upstream commit 0555a2f). ComfyUI görsel yaklaşımı ve CuvukVerse/tools/cuvukgraph v2 semantiği referans alınmıştır. ComfyUI kodu kopyalanmamıştır.

## Indie Studio kapsamı
Yedi referans mekanik ailesi için tür şablonları ve 15 yeni alan odaklı düğüm tipi eklendi. Şablonlar taslak başlangıç noktasıdır; örnek bağlantılar ve değerler tasarımcı tarafından uyarlanmalıdır. [Kapsam](studio-scope.md).

## Geliştirme öncesi denetim
`npm run validate -- game-design.json` yapıyı denetler; `--ready` ile açık tasarım kararlarını ve eksik kabul ölçütlerini de hata çıkış koduna dönüştürür. Bu isteğe bağlı CLI yardımcı aracıdır; editörde test veya hazırlık butonu yoktur. Taslak veya tamamlanmamış grafikleri dışa aktarabilirsin. Yalnızca bozuk yapısal bağlantılar engellenir. Çapraz grafik bağlantıları, boş alandaki port seçim formundan kurulabilir. Taslak belgeler yapısal olarak geçerliyse dışa aktarılabilir.

### Semantik denetim
Hazırlık kontrolü kaynak sınırları, sayısal olasılık tabloları, formül referansları/işlem argümanları ve FSM erişilebilirliği için temel kontrolleri içerir. Serbest metin ifadeler açıklama olarak saklanır; değerlendirilmez. Yapısal formüllerde `{op,args}`, yerel `{ref:"nodeId"}` veya nitelikli `{ref:{graph,node}}` kullan. `examples/dam.efss.json` küçük bir baraj yönetimi test örneğidir; gerçek oyunun tasarımı değildir. Hazırlık sonucu bir kontrol listesi, tam işlevsel doğruluk garantisi değil.

## Tarayıcı testi
Normal çalışma üçüncü taraf paket kurulumu gerektirmez. İsteğe bağlı tarayıcı testi: `npm install --no-save --package-lock=false playwright@1.65.1`, `npx playwright install chromium`, `npm run test:browser`. Test örneği açar, grafik değiştirir, yedi türü ve baraj örneğini yükler, JSON dışa/içe aktarımını ve düğüm eklemeyi denetler. GitHub Actions iş akışı push ve PR'da aynı testleri çalıştırır.

## Dark Aero
36 cam renk tonu altı aileye ayrılır. Her düğüm kendi türünün varsayılan tonunu alır; Özellikler > Düğüm rengi bölümünden istenen ton seçilebilir. Özel renk ID'si `layout.nodes[id].aeroColor` olarak saklanır, oyun semantiğini değiştirmez. Tema tamamen yerel CSS ve Canvas ile çalışır.

Düğüm görünümünde ayrıca altı gradyen (Aero Glass, Aurora, Liquid Ocean, Crystal Prism, Midnight Nebula, Silk), isteğe bağlı ikinci renk ve beş efekt seçimi bulunur. `aeroGradient`, `aeroSecondary` ve `aeroEffect` alanları sadece düğümün layout verisinde saklanır. Eski dosyalar varsayılan görünümle açılır. Efektler statiktir; oyun mantığı veya çalışma motoru değildir.
