# Vercel dağıtımı

## Olay takibi ve geri dönüş

Sunucu günlüklerinde `service=adakan` alanına göre filtreleyin. `server_error` beklenmeyen sunucu hatası, `contact_capacity` okuma veya gönderim sınırı, `mail_configuration` eksik e-posta ayarı, `mail_limit` sağlayıcı kotası, `mail_failure` başarısız gönderim veya teslimat anlamına gelir. Her kod için süreç başına dakikada en fazla bir kayıt yazılır. Bu kayıtları talep sayısı olarak yorumlamayın. Harici alarm bağlı değildir.

Form sınırları sunucu örneği başına 64 etkin okuma, 32 eşzamanlı gönderim ve kaynak başına dakikada 5 denemedir. Dağıtık sayaç yoktur. Demo ve önizleme ortamlarında gerçek gönderimi açmayın. Üretim sorunu halinde ilgili commit'i ve son başarılı sürümü kaydedin. Gerekirse Vercel üzerinden önceki doğrulanmış sürüme dönün. Ana sayfa, ürün detayı, iletişim formu modu ve robots.txt değerlerini kontrol edin. GitHub'da sorunlu değişikliği geri alan ayrı bir commit hazırlayın. Teslimatı belirsiz talepleri sağlayıcıdan doğrulamadan yeniden göndermeyin.

[Proje paneli](https://vercel.com/adakansoftwares-projects/yedekparcademobyadakansoftware) · [Demo](https://yedekparcademobyadakansoftware.vercel.app)

GitHub deposu adakansoftware/yedekparcademobyadakansoftware, üretim dalı main. Proje kökünde Next.js ön ayarı, Node 24, pnpm 11.25.0 ve kilit dosyasını kullanın. Derleme komutu `pnpm build`. Vercel Git entegrasyonu bağlıyken her push sonrasında Deployments ekranında commit ve Ready durumunu doğrulayın. Otomatik dağıtım başlamazsa Git entegrasyonunu ve commit yazarının proje erişimini kontrol edin. Geri dönüş için önceki doğrulanmış dağıtımı seçin.

## Demo ayarları

| Değişken | Değer |
|---|---|
| NEXT_PUBLIC_SITE_URL | https://yedekparcademobyadakansoftware.vercel.app |
| NEXT_PUBLIC_ENVIRONMENT | demo |
| NEXT_PUBLIC_VERIFIED | false |
| NEXT_PUBLIC_INDEXING | false |
| CONTACT_ENABLED | false |

NEXT_PUBLIC alanları derlemeye girer. Değişiklikten sonra yeniden derleyin. Önizlemelerde gerçek gönderimi ve indekslemeyi kapalı tutun. Yerel çalışma için .env.example dosyasını .env.local olarak kopyalayın. Gerçek anahtarları Git'e eklemeyin.

## Müşteri ortamı

HTTPS adresi, firma, katalog ve yasal metinler onaylandıktan sonra NEXT_PUBLIC_ENVIRONMENT=production ve NEXT_PUBLIC_VERIFIED=true kullanın. Arama motorlarına açmak için ayrıca NEXT_PUBLIC_INDEXING=true gerekir. Filtreli sayfaların noindex kaldığını kontrol edin.

Gerçek gönderim gerekiyorsa yalnızca müşterinin Production ortamında CONTACT_ENABLED=true ayarlayın. RESEND_API_KEY, CONTACT_FROM ve CONTACT_TO değerlerini sunucu ortamına girin. Gönderen doğrulanmış bir adrese ait olmalıdır. Gönderimden sonra sağlayıcı teslimatı doğrulamadıysa sonuç beklemede kalır. Durumu Resend panelinden izleyin.

Yalnızca Vercel ortamında x-vercel-forwarded-for adresi kullanılır. Yerelde ortak sayaç vardır. Dakikada beş istek sınırı her sunucu örneğinde ayrı uygulanır. Dağıtık koruma gerekiyorsa Vercel Firewall politikalarını ayrıca değerlendirin.

Görseller tarayıcıda bir saat, CDN üzerinde bir gün önbelleklenir. Görseli değiştirirken yeni dosya adı kullanın. İletişim API yanıtları saklanmaz. Yayın sonrasında ana sayfa, görseller, ürün arama, geçersiz ürün, robots.txt ve WhatsApp adresini denetleyin.

[Vercel istek başlıkları](https://vercel.com/docs/headers/request-headers) · [Önbellek başlıkları](https://vercel.com/docs/caching/cache-control-headers)
