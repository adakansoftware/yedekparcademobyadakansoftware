# GitHub ve Cloudflare Workers

## Yerel doğrulama

Node 24, pnpm 11.25.0 ve kilit dosyasını kullanın. Windows'ta OpenNext kopyalama sırasında symlink izni isteyebildiği için pnpm yapılandırmasında `nodeLinker: hoisted` seçildi. CI için Linux önerilir.

```sh
pnpm install --frozen-lockfile
pnpm cf:build
pnpm exec wrangler deploy --dry-run --outdir .wrangler/dry
```

Bu Windows ortamında workerd başlangıçta yığın taşması verdi. WSL kurulu olmadığından çalışma sınaması Linux ortamında tekrarlanmalıdır. Önizleme başladıktan sonra konsolda gösterilen yerel adres üzerinden ana sayfa, ürün detayı, geçersiz ürün, iletişim, robots.txt ve görsel isteklerinin yanıtlarını kontrol edin. Yanıt kodları sırasıyla 200, 200, 404, 200, 200 ve 200 olmalıdır.

Yerel Worker önizlemesi için `pnpm preview` kullanın. `wrangler.jsonc` giriş dosyasını, ASSETS ve WORKER_SELF_REFERENCE bağlarını belirtir. Worker adını değiştirirseniz iki yerde güncelleyin. R2 ve veritabanı gerekmez. Hazır WebP dosyaları aynen sunulur. Ücretli görsel dönüşümü kullanılmaz. `public/_headers` statik dosya önbelleğini belirler.

## Değişkenler

Derleme ortamına aşağıdakileri tanımlayın. NEXT_PUBLIC değerleri ziyaretçiye açıktır ve değiştirilince yeniden derleme gerekir.

| Ad | Değer |
|---|---|
| NEXT_PUBLIC_SITE_URL | Sonunda yol olmayan HTTPS adresi. Yerel varsayılan http://localhost:3000 |
| NEXT_PUBLIC_ENVIRONMENT | demo, preview veya production |
| NEXT_PUBLIC_VERIFIED | Şirket ve katalog içeriği onaylanınca true |
| NEXT_PUBLIC_INDEXING | Sadece canlı ve doğrulanmış sürümde true |

Önizlemelerde ayrı derleme ve false bayrakları kullanın. Canlı derlemeyi önizleme alanına kopyalamayın. Filtreli URL'ler noindex ve /urunler kanoniği alır. Doğrulama öncesi JSON-LD yayınlanmaz. Canlıda site haritası, robots, kanonikler ve ürün şemasını denetleyin.

Gönderim varsayılan olarak kapalıdır. Yalnızca HTTPS, NEXT_PUBLIC_VERIFIED=true ve NEXT_PUBLIC_ENVIRONMENT=production ile derlenen sürümde çalışma zamanı değişkeni CONTACT_ENABLED=true olarak ayarlanırsa etkinleşir. Demo ve önizlemede CONTACT_ENABLED=false bırakın.

Çalışma zamanı için Worker Secrets alanına RESEND_API_KEY, CONTACT_FROM ve CONTACT_TO ekleyin. Gönderen Resend'de doğrulanmış alan adına ait düz bir e-posta adresi olmalıdır. Yerelde Next.js için .env.local, Wrangler için .dev.vars kullanın. Anahtarları depoya veya build loglarına yazmayın. TRUST_CF_IP yalnızca Cloudflare'ın istemci IP başlığını güvenilir biçimde sağladığı Worker'da true olmalıdır.

Form aynı origin üzerinden JSON kabul eder. Bellek sınırı dakikada beş istektir. Yerelde ortak, güvenilir Cloudflare katmanında IP başınadır. Sayaç izolatlar arasında paylaşılmaz. Yoğun kullanımda uç katmanda ek sınır uygulayın. Başarılı durum yalnızca sağlayıcı teslimatı doğruladığında gösterilir. Kuyruğa alınan talep için teslimat bekleniyor bilgisi verilir. Kesin teslimat takibini Resend panelinden yapın.

## Otomatik dağıtım

Yayın yetkisi alındıktan sonra Workers Builds üzerinden yalnızca ilgili GitHub deposunu bağlayın. Hedef adı wrangler.jsonc ile eşleştirin. Kök dizin proje kökü, üretim dalı main olmalıdır. Derleme komutu `pnpm typecheck && pnpm lint && pnpm test && pnpm cf:build`, dağıtım komutu `pnpm exec opennextjs-cloudflare deploy` olmalıdır. Önizleme dallarına canlı sırlarını aktarmayın. Bağlantıyı etkinleştirmek otomatik yayın başlatabilir. Yerelden `pnpm deploy` da gerçek yayın yapar. Geri dönüş için önceki doğrulanmış Worker sürümünü seçin ve değişkenleri tekrar kontrol edin.

[Cloudflare Next.js](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/) · [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) · [OpenNext](https://opennext.js.org/cloudflare/get-started)
