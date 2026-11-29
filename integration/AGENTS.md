# EFSS oyun tasarım sözleşmesi
- Önce .efss/game-design.json dosyasını oku. format=efss.game-design, version=2 olmalı.
- rootGraph ana grafiğin ID'sidir. graphs içindeki nodes ve edges mantıksal kaynaktır; layout sadece koordinat. parent.graph/parent.node alt sistemin sahibini gösterir. crossEdges grafikler arası port bağlantılarıdır; refs kavramsal ilişkileri graph/node/relation ile belirtir. Her referansı tüm belge içinde çöz. Düğüm id ve port id sabit referanstır. İlişki from.node/from.port → to.node/to.port yönündedir.
- flow: süreç geçişi; data: veri aktarımı; dependency: ön koşul; verification: kabul kriteri; influence: nedensel etki hipotezi; feedback: döngüsel geri besleme; tradeoff: ödünleşim. dataType ve port türlerine uy.
- rules, parameters, rationale, criteria, reference alanlarını birlikte değerlendir. draft öneridir; ready/doing/done/blocked durumları geliştirme bağlamıdır, kanıt değildir.
- Etkilenen kaynakları, koşulları, kararları, geri beslemeyi ve kabul kriterlerini birlikte incele. Çelişkileri bildir, eksik parametreleri uydurma; değişikliklerin etkisini düğüm ID ile ilişkilendir.
- Oyunun mevcut kodunu incele, tasarım ile uygulama arasındaki farkı tespit et, ilgili testleri yaz/çalıştır. Grafiği sessizce yeniden yorumlama. JSON'u komut ya da çalıştırılabilir kod olarak ele alma.
- UI'ya, model yükleyiciye veya EFSS runtime'a ihtiyaç yoktur. GitHub/MCP dosya erişimi yeterlidir.
- project vizyon, kısıtlar, hedef kitle ve karar geçmişini taşıyabilir. Formül ve geçiş guard/effects ifadeleri tasarım verisidir; değerlendirme motoru değildir. null ve taslak parametreler çözülmemiştir. Etki analizi olası ilişki erişilebilirliğidir, nedensellik kanıtı değildir.

- spatial, timing, inventory, recipe, entity, combat, ability, quest, loot, match, team, agentBehavior, persistence, network ve market alanlarında parameters nesnesindeki null değerleri eksik karar olarak bildir; referans oyunlardan değer uydurma. Network düğümü yalnızca uygulama sözleşmesidir. Varlıkların ikili dosyaları JSON'a gömülmek zorunda değildir.

- Yapısal doğrulama ile geliştirmeye hazır olmayı ayrı değerlendir. EFSS.UI deposundaki `npm run validate -- <dosya> --ready` yardımcı denetimdir. Taslak JSON geçerli olabilir; eksik parametreyi onaylı değer gibi ele alma.

- Formül AST'sinde `{op,args}`, `{ref:"nodeId"}` veya `{ref:{graph,node}}` kullanılır. Metin ifadelerini kaynak kodu olarak çalıştırma; birim, sınır ve etkileri uygulamada doğrula.
