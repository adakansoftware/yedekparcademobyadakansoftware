# Yayın ve teslim kontrolü

## Yerelde tamamlanan kontroller

- [x] WebKit (iPhone 13) ve Chrome (Pixel 5) emülasyonunda 19 sayfanın dikey ve yatay genişlikleri, dokunarak menü açma, Escape ile kapatma, çevrimdışı demo bildirimi ve forma dönüş kontrol edildi. Chrome kurulu olmalı. `pnpm exec playwright install webkit` ardından yerel üretim sürümü 127.0.0.1:3141 üzerinde demo modunda çalışırken `pnpm test:mobile` komutunu kullanın. Bu kontrol fiziksel cihaz ve gerçek e-posta teslimatı testlerini kapsamaz.

- [x] Başlangıç sürümü ca6140f. Çalışmaya başlarken Git çalışma ağacı temizdi. İlk sürümde derleme tip hatalarını yok sayıyor, araç formu seçimi iletmiyor, katalog filtreleri yerel durumda tutuluyor ve iletişim formu yalnız demo ekranı açıyordu.
- [x] pnpm typecheck, pnpm lint, 31 otomatik test, Next.js üretim derlemesi. pnpm audit bilinen açık bildirmedi. pnpm peers check uyumsuzluk bildirmedi.
- [x] 058ade3 sürümündeki güncel footer ile karşılaştırma yapıldı. 132 görüntüde değişiklik yok. İlk tasarıma göre imza ve arka plan yazısı değişiklikleri korunuyor. İlk tasarımın alt 280 pikseli dışında daha önce bulunan beş görüntü farkının nedeni kesinleşmedi.
- [x] Chrome ile JavaScript kapalıyken içerik görünürlüğü, arama yönlendirmesi ve form kilidi kontrol edildi. Klavye odağında slayt duraklatma, filtreleri koruma, sayfa başlıkları, açıklamalar ve sosyal paylaşım görselleri de tarayıcı testine dahil edildi.
- [x] Chrome ile 19 sayfa, 37 farklı iç bağlantı, geçersiz ürün için HTTP 404, sekiz kategori, ürün markaları, galeri, menü, dokunmatik kaydırma olayı, filtreler, geçmiş ve form demo durumları. Her ürünün tanımlı araç kayıtları ve kategori/marka çiftleri birim testlerinde kontrol edildi.
- [x] 320, 360, 375, 390, 414, 430, 768, 820, 1024, 1280, 1440 ve 1920 px ile 844 × 390 yatay görünümde belge genişliği kontrol edildi. Yatay taşma saptanmadı.
- [x] 360, 390, 768, 1024, 1440 ve 1920 px genişlikte 18 orijinal sayfa, 404, ikinci slayt, açık menü ve ürün galerisi karşılaştırıldı. Chrome, 900 px görünüm yüksekliği, azaltılmış hareket, tam sayfa ve sabit rasterleştirme ayarları kullanıldı. 132 görüntüde piksel farkı sıfır. Referanslar .qa/reference, sonuçlar .qa/after dizininde. Bu test animasyonların zamanlamasını ölçmez.
- [x] Lighthouse 13.9.1 mobil ana sayfa ölçümü. Performans 99, erişilebilirlik 97, en iyi uygulamalar 100, demo SEO 69. FCP 0,95 sn, LCP 1,96 sn, CLS 0,00024 ve TBT 17 ms. Ayrı bir yerel derlemede example.org ile indeksleme açıldığında SEO 100. Filtreler noindex, ürünler kanonik ve site haritası 18 URL. Test alan adına yayın yapılmadı. Tek laboratuvar ölçümü saha garantisi vermez.

## Güvenlik ve veri akışı

Gerçek gönderim için CONTACT_ENABLED=true, doğrulanmış HTTPS adresi ve üretim derlemesi birlikte gereklidir. Ham katalog server-only ile korunur. Ürünler Git geçmişinde kalacağı için bu koruma gizli verilerin repoya eklenmesine izin vermez.

Formun sunucuda ve tarayıcıda ortak Zod şeması vardır. JSON boyutu 16 KiB ile sınırlıdır. Origin, istek türü, gizli tuzak alan ve tekrar anahtarı doğrulanır. Kullanıcı bilgileri uygulama loglarına yazılmaz. Resend anahtarına yalnızca sunucu erişir. Sayfa ve görsel başlıkları next.config.mjs içinde yer alır. Tarayıcı testleri üretim sayfalarının başlıklarını ve geçersiz API isteklerinin yanıtlarını doğrular. Üretim CSP başlığı çerçevelemeyi ve nesne eklentilerini engeller. Next.js satır içi kodu için unsafe-inline izni devam eder. Sunucu örneği başına hız sınırı dağıtık saldırılara karşı tek başına yeterli değildir.

## Ölçümü tekrarlama

Üretim derlemesinden sonra `pnpm test:memory` ayrı bir yerel süreçte dört rotaya toplam 1.100 istek yapar. Her 100 istekte çöp toplama sonrası bellek değerleri bayt cinsinden yazılır. İlk ve son örnekte JavaScript belleği 37,0 ve 35,5 MiB, toplam süreç belleği 172,6 ve 224,1 MiB ölçüldü. Bu kısa yük testi uzun dönemli sızıntıyı dışlamaz. Isınma sonrası ilk ve son üç ölçümün medyanları karşılaştırılır. Test sınırları JavaScript belleği için 16 MiB artış, süreç belleği için 128 MiB artış ve yerel HTTP p95 için 1.500 ms olarak seçildi. Bu eşikler yerel gerileme kontrolü içindir.

Görsel testin varsayılanı ilk tasarımın `.qa/reference` dizinidir. Footer değişikliklerinden sonraki kayıtlar mevcutsa PowerShell'de `$env:VISUAL_BASELINE='review-latest'` ile `pnpm test:visual` çalıştırın. Sonrasında `Remove-Item Env:VISUAL_BASELINE` ile varsayılana dönün. Referanslar Git'e dahil değildir. Eksik referansları sınanan sürümden üretmeyin.

## Yayından önce açık maddeler

- [ ] Axe 15 sayfada renk kontrastı buldu. Özellikle açık zemindeki küçük kırmızı etiketler ve ürün detaylarındaki kırmızı bağlantılar için .qa/axe.json hedeflerini inceleyin. Kırmızıyı koyulaştırma veya yazı ağırlığını değiştirme tasarım onayı gerektirir. Renk ve yazı sistemi korunmuştur. WCAG AA uygunluğu henüz doğrulanmadı.
- [ ] Gerçek iOS Safari ve Android Chrome, ekran okuyucu, sanal klavye, güvenli alan ve ağ kesintisi kontrollerini tamamlayın. Gerçek ziyaretçi INP verisi yoktur. Tüm olası filtre kombinasyonları, cihazlar ve harici hedefler tek tek denenmedi.
- [ ] İletişim bilgileri, ürün uyumluluğu, marka izinleri, yasal metinler ve katalog görselleri için müşteri onayını alın. Demo adreslerine gerçek talep göndermeyin.
- [ ] Doğrulanmış gönderici, alıcı ve Resend anahtarını girin. İzinli teslimat, hata ve yeniden deneme testi yapın. Canlı sağlayıcı bu çalışmada kullanılmadı. Gönderim sonrası durum değişiklikleri otomatik izlenmez.
- [ ] Üretim alan adı, Vercel ortamları ve GitHub bağlantısını kontrol edin. Önizlemeleri noindex tutun. Canlıya geçiş öncesi erişim, önbellek ve kötüye kullanım sınırlarını sınayın. Sonrasında arama motoru ve saha metriklerini izleyin.
