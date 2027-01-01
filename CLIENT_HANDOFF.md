# Müşteri teslim kılavuzu

## Firma ve iletişim

1. `lib/site.ts` içindeki demo verilerini müşteri onaylı bilgilerle değiştirin. Yasal unvan, telefon, e-posta, iki adres satırı, konum etiketi, çalışma saatleri, kapalı gün, Instagram ve Google Maps bağlantılarını inceleyin. Harita görseli şematiktir. Yol tarifi için doğrudan işletme konumu kullanın.
2. WhatsApp alanına ülke koduyla yalnız rakamları girin. Telefon hedefi tel:+90 ile başlar. Görünen numarayı ayrı düzenleyin. Bir bağlantıyı açarak ürün adı, OEM ve bağlantıyı kontrol edin. Site mesajı kendiliğinden göndermez.
3. `components/brand-logo.tsx` tipografik logoyu içerir. Kurumsal metinleri, fotoğraf alt metinlerini, `app/icon.svg`, `public/favicon.ico` ve `public/apple-touch-icon.png` dosyalarını müşteriyle gözden geçirin.
4. İletişim ve arama motoru ayarlarını [dağıtım kılavuzuna](DEPLOYMENT.md) göre tamamlayın. Form denemelerinde gerçek kişisel veri kullanmayın. İzinli canlı testte alıcı posta kutusunu ve istenmeyen posta klasörünü doğrulayın.
5. `app/gizlilik/page.tsx` bir tanıtım açıklamasıdır. Müşterinin onaylı KVKK aydınlatma metni ve gizlilik politikasıyla değiştirin. Veri sorumlusu, amaçlar, hukuki sebep, saklama, başvuru yöntemi ve hizmet sağlayıcılarını kontrol ettirin.

## Katalog işlemleri

`lib/taxonomy.ts` içindeki categories ve brands listelerinde benzersiz kategori slug'ı ve tutarlı marka adı kullanın. Silmeden önce bağlı ürünleri güncelleyin. Navigasyon, kartlar ve filtreler bu listeleri kullanır.

- `lib/catalog.ts` içindeki catalog dizisinde mevcut bir kaydı örnek alın. Benzersiz kalıcı id ve küçük harfli, tireli slug kullanın. Eski bağlantıların bozulmaması için yayımlanan slug'ı koruyun.
- name, summary, brand, category, oem ve specs alanlarını üretici belgesine göre doldurun. İsteğe bağlı alanlar manufacturerRef, subcategory, tag, related (ürün kimlikleri) ve seo (title ve description) şeklindedir.
- fits içinde her araç için brand ve model belirtin. Yıl aralığı belgelenmişse from ve to değerlerini birlikte yazın. Sınırlar dahildir. Yılı bilinmeyen eşleşmeler yıl filtresinde gösterilmez. Genel uyumluluk notlarını notes dizisine girin. Model seçenekleri kendiliğinden üretilir.
- Görselleri lisans kontrolü sonrasında `public/images` içine WebP olarak ekleyin. Mevcut en boy oranını, kadrajı ve çözünürlüğü koruyun. image kart yoludur. gallery en az bir src ve alt çiftinden oluşur. Dosya değişince yeni ad kullanın.
- published görünürlüğü, featured öne çıkmayı, order sıralamayı belirler. Taslakları veya gizli ticari verileri istemciye aktarılan kaynak dosyalarına koymayın.
- Her güncellemeden sonra testleri ve derlemeyi tekrarlayın. Katalog statiktir, değişikliklerin yayına yansıması için yeniden dağıtım gerekir.

## Teslim sırasında doğrulanmamış içerik

12 ürünün OEM, teknik özellik ve araç eşleşmeleri ilk demodan alınmıştır. Sadece iki kayıtta üretim yılı aralığı vardır. Fiyat, stok veya yetkili satıcılık bilgisi eklenmemiştir. Sabit hat, WhatsApp, adres, e-posta, çalışma saatleri, sosyal medya, depo metinleri ve fotoğraflar müşteri onayı bekler. Ürün veya iletişim doğruluğu için demo kayıtlarını referans almayın.
