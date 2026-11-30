# Kullanım kılavuzu

EFSS.UI, oyun fikirlerini birbirine bağlanan kutularla düzenleyen bir tasarım aracıdır. Bir oyun motoru değildir. Oluşturulan tasarım, geliştirme sırasında bir rehber olarak kullanılır.

## 1. Kurulum ve açılış

1. [Node.js](https://nodejs.org/) sitesinden LTS sürümünü indirip kurun (20 veya üzeri).
2. [EFSS.UI ana sayfasında](https://github.com/saygiylasunar/efss.UI) **Code → Download ZIP** seçeneğiyle projeyi indirin.
3. ZIP dosyasını bir klasöre çıkartın.
4. Çıkartılan klasörü açın. Windows'ta Dosya Gezgini'nin adres çubuğuna `cmd` yazıp Enter'a basın.
5. Açılan komut penceresine aşağıdaki komutu yazın:

   ```sh
   npm start
   ```

6. Tarayıcınızda [localhost:8080](http://localhost:8080) adresini açın.

Komut penceresi açık kaldığı sürece editör kullanılabilir. İlk indirme sonrasında internet bağlantısı veya ek paket kurulumu gerekmez. Kullanımı bitirdiğinizde komut penceresinde Ctrl+C tuşlarına basabilirsiniz.

## 2. Çalışma alanı

| Alan | İşlev |
|---|---|
| Sol panel | Tasarıma eklenebilecek düğümler |
| Orta alan | Düğümlerin yerleştirildiği ve bağlandığı grafik |
| Sağ panel | Seçilen düğümün özellikleri ve bağlantıları |
| Üst araç çubuğu | Yeni tasarım oluşturma, dosya açma ve dışa aktarma |
| Grafik araç çubuğu | Alt grafikler, örnekler ve oyun türü şablonları |

## 3. İlk oyun tasarımı

Örneğin, bir oyuncunun maceraya çıkıp ödül kazanarak güçlendiği bir oyun tasarlamak için:

1. **Yeni** seçeneğiyle boş bir tasarım açın.
2. Sol panelden Mekanik, Olay, Ödül ve İlerleme düğümlerini ekleyin.
3. Düğümlerin başlıklarını sırasıyla Macera, Karşılaşma, Ödül ve Gelişim olarak düzenleyin.
4. Çıkış noktalarını diğer düğümlerin uygun giriş noktalarına sürükleyin.
5. Her düğümü seçerek kurallarını ve açıklamalarını yazın.

```text
Macera → Karşılaşma → Ödül → Gelişim
   ↑                             │
   └─────────────────────────────┘
```

Bu döngü, oyuncunun ilerledikten sonra yeni bir maceraya başlamasını ifade eder. Kutuların kendisi oyunu çalıştırmaz.

## 4. Düğümler ve bağlantılar

Düğüm, bir oyun öğesini temsil eder: karakter, kaynak, kural, olay, karar veya sistem. Bağlantı, iki öğe arasındaki ilişkiyi gösterir.

| Bağlantı | Anlamı |
|---|---|
| Akış | Bir aşamadan diğerine geçiş |
| Veri | Bir bilginin veya değerin aktarılması |
| Ön koşul | Bir işlemin gerçekleşmesi için gereken koşul |
| Doğrulama | Bir kuralın karşılanması gereken ölçüt |
| Etki | Bir öğenin diğerini etkilemesi |
| Geri besleme | Sonucun sonraki işlemleri etkilemesi |
| Ödünleşim | Bir kazanım karşılığında üstlenilen bedel |

Sağ panelde düğümün adı, açıklaması, kuralları ve tasarım gerekçesi düzenlenebilir. Gerekirse **Girişler** ve **Çıkışlar** bölümlerinden yeni bağlantı noktaları oluşturulabilir. Değişiklikler **Portları uygula** seçeneğiyle kaydedilir.

Bir giriş noktası tek bağlantı alır. Birden fazla bağlantı gerektiğinde yeni giriş noktaları eklenir. Bağlı bir port silinmeden veya türü değiştirilmeden önce mevcut bağlantısı kaldırılır.

Sistem veya Alt sistem düğümünden ayrı bir alt grafik oluşturulabilir. Böylece ekonomi, savaş veya ilerleme gibi büyük sistemler kendi çalışma alanlarında düzenlenebilir.

## 5. Görünüm

Bir düğüm seçildiğinde **Düğüm görünümü** bölümünden 36 renk, ikinci renk, 6 gradyen ve 5 yüzey efekti arasından seçim yapılabilir. Bu tercihler oyunun kurallarını değiştirmez.

Fare tekerleğiyle yakınlaşılabilir, boş çalışma alanı sürüklenebilir ve **Sığdır** seçeneğiyle grafiğin tamamı görüntülenebilir. Seçili düğüm Delete tuşuyla silinebilir.

## 6. Kaydetme ve yeniden açma

- **JSON dışa aktar:** Tasarımı `game-design.json` dosyası olarak indirir.
- **İçe aktar:** Daha önce kaydedilmiş bir JSON dosyasını açar.
- **Otomatik kayıt:** Geçerli çalışma tarayıcıda yerel olarak saklanır. Kalıcı yedek için dosyayı dışa aktarın.

Tasarımların tamamlanmış olması gerekmez. Bağlantıları yapısal olarak geçerli olan taslaklar da kaydedilebilir. Yeni tasarım veya şablon açmadan önce mevcut çalışmanın bir kopyasını dışa aktarmak önerilir.

## 7. Yapay zekâ ile oyun geliştirme

JSON, oyunun kurallarını ve ilişkilerini saklayan bir tasarım dosyasıdır. Yapay zekânın EFSS.UI ekranına erişmesine gerek yoktur.

Dışa aktarılan dosyayı yapay zekâya yükleyin veya oyun projenizin içinde `.efss/game-design.json` adıyla saklayın. Proje deposu üzerinden çalışan bir yapay zekâ için [tasarım sözleşmesini](../integration/AGENTS.md) mevcut AGENTS.md dosyasına ekleyebilirsiniz.

Örnek istek:

> Bu oyun tasarımını oku. Mevcut proje kodunu incele ve tasarımda belirlenen kurallara göre geliştir. Belirsiz kararları belirt; eksik değerleri kendiliğinden kesinleştirme.

## İleri kullanım

Formüller, durum makineleri, parametreler ve grafikler arası ilişkiler gerektiğinde JSON alanlarıyla düzenlenebilir. [Dosya biçimi](../schema/game-design.schema.json) ve [geliştirici referansı](technical.md) ayrıntılı bilgi içerir.

---

Geliştiren: **Ersen Filiz**

<sub>Altyapı: [LiteGraph.js](https://github.com/jagenjo/litegraph.js) (MIT). Görsel referans: ComfyUI. Yazı tipleri: Exo 2, Source Sans 3 ([OFL](../vendor/fonts/README.md)).</sub>
