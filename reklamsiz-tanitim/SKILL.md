---
name: reklamsiz-tanitim
description: Kendi ürününü (oyun, uygulama, web sitesi, SaaS, kurs) kısa videoda REKLAM GİBİ OLMADAN tanıtma akışı — gerçek, kaynaklı bir bilgi/hikâye öğreten Reels/Shorts + üründen kaydedilmiş gerçek görüntü (ProductClip sahnesi: telefon/laptop çerçevesi) + anlatıcının tek bağlantı cümlesi. Kullanıcı "ürünümü/oyunumu/uygulamamı tanıtan video", "reklam gibi olmasın", "çaktırmadan tanıt", "videoya ürünü göm", "oyuna gönderme yap", "ön kayıt topla", "indirme getirsin ama reklam olmasın" dediğinde ya da var olan bir videoya ürün sahnesi eklemek istediğinde MUTLAKA bu skill'i kullan. Video üretimi için `reels-uretim`, kanal profili için `hesap-analizi` ile birlikte çalışır.
---

# Reklamsız ürün tanıtımı

İzleyici reklam izlemez, bir şey **öğrenmek** ya da bir hikâye dinlemek için izler. Ürün, o dersin **canlı örneği**
olarak girer: "Bu kural benim ürünümde de var, bak."

## Ana fikir: "reklam değil" ≠ "görünmez"

İki uç da başarısız oldu:

- **Görünmez ürün:** Ürün sadece köşede küçük bir URL ve açıklamada bir not olarak kaldı. İzleyici videonun bir
  ürünle ilgisi olduğunu hiç anlamadı. Ürün sahibi de "ürüne hiçbir gönderme yok" diye haklı olarak itiraz etti.
- **Reklam:** Konusu ürün olan, özellik sayan ve "indir/oyna" diyen videolar reklam gibi durdu.

Doğrusu ikisinin ortası:

| Yap | Yapma |
|---|---|
| Gerçek, kaynaklı bir bilgi/hikâye anlat; ürün dersin örneği olsun | Videonun konusu ürün olsun / özellik listesi |
| Anlatıcı **tek cümle** söylesin: "Kendi yaptığım … X'te de …" | "İndir", "satın al", "ön kayıt ol" diye sesli çağrı |
| Üründen **gerçek kayıt** göster (telefon/laptop çerçevesinde) | Uydurma ekran, mockup, stok görüntü |
| Üründe **gerçekten olan** şeyi söyle (koddan/dokümandan doğrula) | Olmayan özellik ya da sayı iddia etmek |
| Ürünün kendi görselini (kart, logo, ikon) göster | Sadece köşede URL bırakmak |
| CTA'yı ekrandaki küçük alt yazıya ve açıklamaya bırak | CTA'yı seslendirmeye koymak |

## 0. Ürün profili

Her ürün için kullanıcının projesinde bir ürün profili olmalı. Şablonu `references/urun-profili-sablonu.md`.
Yoksa ürünün README'sinden, kodundan ve sitesinden doldur, kullanıcıya onaylat. İçinde şunlar olur:

- **Doğrulanmış gerçekler** ve hangi dosyadan alındıkları.
- **Ekran CTA metni**, ör. "site.com · ön kayıt açık".
- **Görüntü kaynağı:** hazır demo videoları, web kaydı ya da mobil ekran kaydı.
- **Görseller:** kart, logo.
- **Söylenmeyecekler.**

Profil kişisel bilgi içerebilir (yerel yollar, plan). Paylaşılan bir skill reposuna konmaz.

## 1. Konu: ürünün gerçekten modellediği bir mekanizma

Önce üründe ne olduğunu bul. Sonra o mekanizmayı anlatan **gerçek** bir olay, deney ya da bilgi seç. Ürün, o
bilginin örneği olacak:

- Müzayede içeren bir oyun → dolar müzayedesi deneyi (batık maliyet, teklif tırmanması).
- Tarihî kahramanlı bir strateji oyunu → o kahramanın gerçek savaşı (dar geçit, kuşatma, geri çekilme tuzağı).
- Hafızası olan bir asistan uygulaması → insan hafızası araştırması (unutma eğrisi, aralıklı tekrar).
- Bütçe uygulaması → harcama psikolojisi (zihinsel muhasebe); odak uygulaması → dikkat araştırması.

Fikir kartını yine `reels-uretim`'deki gibi yaz: kime atılır / neden atılır. Ürünü değil, **bilgiyi** kime
göndereceğini düşün.

## 2. Senaryo: tek bir ürün sahnesi

Videoyu kanal profilindeki kategoriye göre normal yaz. Sonra **döngü cümlesinden hemen önce** tek bir sahne ekle
(`"id": "sNNb-urun"`).

- Bu sahnede tek cümle olur, 4–6 sn sürer. Cümle "Kendi yaptığım/oyunum X'te …" diye başlar ve dersi üründe görünen
  şeye bağlar.
- **Neden döngüden önce:** döngü kancası ("Ve…", "Çünkü…") son cümlede kalmalı, yoksa video başa sarınca bozulur.
  Ayrıca ürün sahnesi dersten sonra, izleyicinin en ilgili olduğu anda gelir.
- **İyi cümle örnekleri** (yapıyı göster, metni kopyalama):
  - "Kendi oyunumda da aynısı oldu. Değeri iki yüz doksan olan kahraman, üç yüz yetmiş altıya gitti."
    Bu, kayıttaki gerçek bir an.
  - "Kendi oyunumda bu kahramanın yeteneklerinin adı bile bunu söyler: Sparta Duvarı ve Son Direniş."
    Bu, koddaki gerçek bir yetenek adı.
  - "Kendi oyunumda bu komutanla oynayabilirsin. Ama karşındaki geri çekiliyorsa, bir kez daha düşün."
    Bu, dersi oyuncuya bağlıyor.
- **Sayılar:** okunuşa göre yazılır, `display` eşlemesiyle düzeltilir.
- **Süre:** ürün sahnesi ~5 sn ekler. Kategori sınırını aşarsa sırayla son sahneyi kısalt, sonra duraklamaları
  (HOLDS) düşür. Dersi ve ifşayı kesme.
- Ürün sahnesine sesli "takip et" ya da "gönder" konmaz.

## 3. Üründen gerçek görüntü

En iyiden en zahmetliye:

1. **Hazır demo videoları:** README, `docs/` ya da sitedeki gerçek kayıtlar. ffprobe ile süre ve oranı bul, kontrol
   tablosu çıkar, en iyi 5–7 sn'yi seç.
2. **Web uygulaması / tarayıcı oyunu:** `scripts/record-web.cjs` ile kayıt al. Bu betik bir senaryo JSON'u okur:
   tıklanacak butonlar, kapatılacak ipuçları, kayıt sırasında basılacak tuşlar. Ayrıntı dosyanın başında.

   ```bash
   PLAYWRIGHT=<proje>/node_modules/playwright node scripts/record-web.cjs "http://localhost:5173/play" ./kayit senaryo.json
   ```

   Uygulamanın geliştirme sunucusunu aç. Test/geliştirme parametreleri varsa kullan: istenen içeriği yükleyen,
   WebGL'e zorlayan vb.
3. **Mobil uygulama:** cihazdan ekran kaydı (`adb shell screenrecord` ya da telefonun kendi kaydı). Kullanıcıdan iste.

Kayıt betiği `<segment>-sheet.jpg` üretir. **Mutlaka aç ve bak.** Seçeceğin bölüm şunları göstermeli:
- Hareket olmalı: çatışma, efekt, değişen sayı ya da yanıt veren asistan.
- Ortayı kapatan ipucu kutusu olmamalı.
- Siyah kare olmamalı.

Seçtiğin bölümü kırp:

```bash
ffmpeg -ss <bas> -t 7 -i kayit/x.mp4 -an -c:v libx264 -crf 17 -pix_fmt yuv420p public/<urun>/<ad>.mp4
```

Karşılaşılan tuzaklar:
- **Kanvas siyah ya da tek kare:** headless tarayıcı GPU'suz çiziyor. Betikteki GPU bayraklarını kullan; uygulamanın
  WebGL parametresi varsa ekle.
- **"Telefonu yan çevir" ekranı tıklamayı engelliyor:** dikey görünüm kullanılmış. Yatay oyunlarda viewport
  `[844, 390]` olsun.
- **Test parametreleri çalışmıyor:** bazı parametreler sadece belli modlarda çalışır (ör. maç dışı antrenman).
  Kodda nerede okunduğuna bak.
- **İpucu ve onboarding kutuları:** `dismiss` listesine ekle, yine de sheet'e bak.

## 4. Videoya yerleştir: `ProductClip`

`assets/ProductClip.tsx` dosyasını projeye `src/shared/ProductClip.tsx` olarak kopyala (projede zaten varsa onu
kullan). Bileşen sahne başlarken şunları yapar:
- Telefon dikeyden yataya döner (`device="phone"`) ya da laptop ekranı açılır (`device="laptop"`).
- Arkayı karartır.
- Ürün adını, tek satırlık alt başlığı, ürün görselini ve CTA metnini gösterir.

```tsx
<ProductClip
  at={sceneSec("s10b-urun")}
  dur={sceneSec("s11-dongu") - sceneSec("s10b-urun")}
  clip="urun/klip.mp4" aspect={1688 / 780} device="phone"
  title="ÜRÜN ADI" sub="Kahraman · Yetenek" footer="site.com · ön kayıt açık"
  image="urun/kart.webp"
/>
```

- **Katman sırası:** HUD, başlıklar ve kaynak notlarından **sonra**, takip/paylaşım kartlarından **önce** çiz.
  Böylece arkadaki sayaçlar ve dev yazılar karartılır. Karartılmazsa arkadaki sayaç ürünün rakamlarıyla karışır, dev
  başlık cihazın üstüne biner.
- **Kamera listesi:** yeni sahne için bir giriş ekle ve önceki sahnenin bitişini yeni sahneye bağla. Switch/default
  kullanan kamera kodunda `default` son sahneyi varsayar; eklenmezse yanlış kelime aranır ve render çöker. Arkada
  sakin, geniş bir çekim yeterli.
- **Paylaşım kartı:** y 1110–1280 kutusu ürün sahnesiyle çakışmasın. Çakışıyorsa kartı sesli "gönder" cümlesine ya
  da ifşanın başına al.

## 5. Kontrol ve teslim

1. Kontrol kareleri: ürün sahnesinden +0.1, +0.4, +1.5 ve +3.5 sn'de birer kare, bir de önceki sahneden bir kare
   çıkar. Şunlara bak: başlık/görsel çakışması, karartılmış HUD, kart çakışması.
2. `reels-uretim`'deki gibi render ve analiz yap. Cihazın dönüşü kesim olarak sayılmaz; ürün sahnesinde 5–8 sn'lik
   "kesimsiz" bölüm normaldir.
3. Açıklama dosyasına bir satır ekle, ör. "🎮 Videodaki görüntü kendi yaptığım X'ten: … · site.com (link bioda)".
   Ürün etiketini **yedek** etiketlere koy; ana etiket sınırını bozma.
4. Kullanıcıya ürün adının seslendirmede nasıl okunduğunu dinlemesini söyle. Kötüyse sadece o sahnenin `tts`'ini
   değiştir; diğer sahneler önbellekten gelir.
5. Açtığın geliştirme sunucusunu kapat.

## Örnek

`references/ornek-uc-video.md`: bir strateji oyunu için aynı gün yapılan üç video (müzayede deneyi, dar geçit
savaşı, kuşatma). Nasıl başlandı, ne yanlış gitti, nasıl düzeltildi.
