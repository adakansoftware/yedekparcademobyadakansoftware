# Adakan Yedek Parça

Türkçe kurumsal site ve teklif kataloğu. Next.js App Router, React 19, TypeScript ve Tailwind CSS kullanır. Sipariş veya ödeme almaz.

## Kurulum

Node.js 24 ve pnpm 11.25.0 ile çalıştırın. Proje kökünde `.env.example` dosyasını `.env.local` olarak kopyalayın. Demo için anahtar gerekmez. İlk derleme Next Font ile Barlow Condensed ve Inter dosyalarını indirir.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Yerel adres http://localhost:3000. Üretim denemesi için geliştirme sunucusunu durdurun, `pnpm build` ardından `pnpm start` çalıştırın.

## Yapı

- `app` sayfaları, metadata yollarını ve iletişim POST işlemini içerir. Ürün detayları derlemede üretilir.
- `components` sunucu bileşenleri ile menü, galeri, arama, form ve kaydırıcı gibi etkileşimli bileşenleri içerir.
- `lib/site.ts` firma bilgilerini, `lib/catalog.ts` sunucu kataloğunu, `lib/taxonomy.ts` ortak kategori ve markaları, `lib/search.ts` eşleştirmeyi ve mesajları yönetir. `lib/contact.ts` ortak doğrulama, `lib/mail.ts` yalnızca sunucuda e-posta gönderimi içindir.
- `/urunler?arac=Volkswagen&model=Golf+VII&yil=2016&parca=fren+balatasi` örnek aramadır. Tekrarlanan kategori veya marka aynı grup içinde alternatif, farklı gruplar birlikte zorunludur. Sıra ve sayfa URL'de saklanır.

## Kontroller

```sh
pnpm typecheck
pnpm lint
pnpm test
pnpm audit
pnpm build
pnpm start -H 127.0.0.1 -p 3141
```

3141 meşgulse sunucuyu farklı portta çalıştırıp test terminalinde TEST_PORT değişkenini aynı porta ayarlayın. Görsel karşılaştırma için TEST_URL tam adresi alır.

Ayrı terminalde kurulu Chrome ile `pnpm test:e2e` çalıştırın. Testler demo yapılandırması bekler. Axe bulguları `.qa/axe.json` dosyasına yazılır. Testin başarılı olması kontrast sorunlarının giderildiği anlamına gelmez.

Lighthouse ölçümünü tekrar etmek için Chrome kurulu bilgisayarda üretim sunucusu açıkken `pnpm dlx lighthouse@13.9.1 http://127.0.0.1:3141/ --chrome-flags="--headless --disable-gpu" --output=json --output-path=.qa/lh.json` çalıştırın.

Görsel test için onaylı sürümü ayrı bir klasörde 3142 portunda çalıştırın. PowerShell'de güncel proje kökünde aşağıdaki adımları uygulayın. Referansları yalnızca tasarım onayıyla değiştirin.

```powershell
$env:TEST_URL="http://127.0.0.1:3142"
node --conditions=react-server --import tsx tests/visual.mjs reference
Remove-Item Env:TEST_URL
pnpm test:visual
```

Görüntüler yereldir, Git'e eklenmez. Karşılaştırma piksel farkı olduğunda hata verir. Aynı Chrome sürümünü ve işletim sistemini kullanın. Animasyonlar test sırasında durdurulur.

[Dağıtım](DEPLOYMENT.md) · [Müşteri teslimi](CLIENT_HANDOFF.md) · [Kontrol listesi](DELIVERY_CHECKLIST.md)

## GitHub kontrolleri

Quality iş akışı main dalına gönderimlerde ve bu dala açılan PR’larda kilitli kurulum, bağımlılık taraması, tip kontrolü, lint, birim testleri, üretim derlemesi ve Chrome testlerini çalıştırır. Yüksek veya kritik güvenlik bulguları denetimi durdurur. Tasarım onayı bekleyen kontrast bulguları uyarı olarak kaydedilir. Diğer axe ihlalleri testi durdurur. Her çalıştırmada bellek kontrolü ve mobil WebKit ile Chrome emülasyonu yapılır. Haftalık ve elle başlatılan çalıştırmalarda 95a5771 sürümü ile güncel sürüm aynı Chrome ortamında 132 görüntü üzerinden karşılaştırılır. Referans commit yalnızca onaylanan tasarım değişikliklerinde güncellenir. İş akışı yayın yapmaz ve Vercel dağıtımını otomatik olarak engellemez.
