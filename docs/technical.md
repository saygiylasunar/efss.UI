# EFSS.UI — Geliştirici referansı

## Veri biçimi

- Tek belge: `efss.game-design`, sürüm 2.
- `rootGraph`, `graphs`, `crossEdges` ve düğüm referansları sistemler arasındaki ilişkileri tanımlar.
- Düğüm ve port kimlikleri sabit referanslardır. `layout` yalnızca yerleşim ve görünüm verisidir.
- Girdi başına bir bağlantı; ilişki türü ve veri tipi uyumu zorunludur.
- Akış ve geri besleme döngüleri desteklenir; ön koşul döngüleri geçersizdir.
- Eski EFSS v1 ve CuvukGraph v1/v2 belgeleri aktarım sırasında v2 biçimine dönüştürülür.
- Formüller, durum geçişleri ve koşullar tasarım verisidir. Metin ifadeleri çalıştırılmaz.
- Etki alanı ilişkisel erişilebilirliği gösterir; nicel nedensellik ölçümü değildir.

## Projeye aktarım

Dışa aktarılan belgeyi `.efss/game-design.json` olarak saklayın. [AGENTS.md](../integration/AGENTS.md) sözleşmesini mevcut proje talimatlarına birleştirin.

## Yardımcı komutlar

```sh
npm start
npm test
npm run validate -- game-design.json
npm run validate -- game-design.json --ready
```

Yapısal geçerlilik ve geliştirmeye hazırlık birbirinden ayrıdır. Hazırlık denetimi, oyun dengesi veya eksiksiz uygulama garantisi vermez.

İsteğe bağlı tarayıcı kontrolü:

```sh
npm install --no-save --package-lock=false playwright@1.65.1
npx playwright install chromium
npm run test:browser
```

[JSON şeması](../schema/game-design.schema.json) · [Örnek dosyalar](../examples) · [Kullanım kılavuzu](usage.md)

<sub>Bağımlılık ve lisans bilgileri: [LiteGraph](../vendor/litegraph), [yerel fontlar](../vendor/fonts).</sub>
