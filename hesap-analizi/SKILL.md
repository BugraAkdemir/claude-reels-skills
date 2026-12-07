---
name: hesap-analizi
description: Bir Instagram Reels / TikTok / YouTube Shorts hesabını analiz edip kanal profilini (kategoriler, günlük video sayısı, yayın saatleri, hook/tempo/süre kuralları, paylaşım hedefi) çıkaran skill. Kullanıcı "hesabımı analiz et", "neden izlenmiyor", "hangi videom neden tuttu", "kanal stratejisi", "kaç video atmalıyım", "hangi saatte atmalıyım", "istatistiklere bak", "performans analizi", "rakip/referans videoyu analiz et" dediğinde; ya da `reels-uretim` veya `reklamsiz-tanitim` çalışacak ama projede henüz kanal profili yoksa MUTLAKA bu skill'i kullan. Yayından 24–48 saat sonra performansı güncellemek için de kullan.
---

# Hesap analizi → kanal profili

Video üretmeden önce **bu kullanıcının** hesabını anla. Bir kanalda tutan şey (kategori, süre, ton, saat, günlük
video sayısı) başka kanalda tutmaz. Bu skill'in çıktısı projenin kökündeki **`kanal-profili.md`** dosyasıdır
(ya da projenin `CLAUDE.md`'sindeki bir "Kanal profili" bölümü). `reels-uretim` ve `reklamsiz-tanitim` kurallarını
oradan okur.

Profil kişiseldir (hesap adı, istatistikler, planlar). **Paylaşılan bir skill reposuna asla yazılmaz**, sadece
kullanıcının kendi projesinde durur.

## 1. Kısa görüşme (en fazla 5 soru, tek seferde)

Zaten biliniyorsa sorma; konuşmadan ve projeden çıkar.

1. Hesap / platform / dil? (ör. Instagram `@hesap`, Türkçe)
2. Kanal ne anlatıyor, kime? Hedefin ne: takipçi mi, bir ürün mü (oyun, uygulama, kurs), marka mı?
3. Gerçekçi üretim kapasitesi: günde/haftada kaç video? (Kalite düşüyorsa sayı azaltılır.)
4. Kendi ürünün var mı? Varsa adı, sitesi, nereden görüntü alınır? (→ `reklamsiz-tanitim` ürün profili)
5. Seslendirme: kendi sesin mi, TTS mi (ElevenLabs ses kimliği), hangi ton?

## 2. Veri topla

Önce istatistikleri, sonra videoların kendisini topla.

**İstatistik**, kullanılabilen ilk yoldan:
- Bir istatistik MCP'si bağlıysa onu kullan. Örneğin vidIQ'nun Instagram araçları: önce ücretsiz olanlar (hesap
  sahibinin Reels listesi). Kredi harcayan araçları çağırmadan önce kullanıcıya sor.
- Yoksa kullanıcıdan Insights ekran görüntüsü veya CSV iste.

Video başına şunlar lazım:
- izlenme, erişim
- paylaşım, kaydetme, beğeni, yorum
- ortalama izlenme yüzdesi, ilk saniyelerde kaydırma (atlama) oranı
- takipçi / takipçi olmayan oranı
- süre, yayın saati

**Videolar:** Kullanıcının kendi videolarını `yt-dlp` ile `analiz/` klasörüne indir. Bu klasör git dışında kalır.
Sonra her biri için bu skill'in betiğini çalıştır:

```bash
bash <skill-klasörü>/scripts/analyze-reel.sh analiz/<video>.mp4      # → analiz/out/<video>/
# Döküm için isteğe bağlı: WHISPER_CLI=… WHISPER_MODEL=… WHISPER_LANG=tr
```

`hook.jpg`, `body.jpg` ve `cuts.txt` dosyalarını **aç ve bak**. Sayılar tek başına neden tuttuğunu söylemez.

**Referans hesaplar:** Kullanıcı örnek gösterdiği bir videoyu da aynı betikle analiz et. Amaç yapıyı öğrenmek:
konuşma hızı (kelime/sn), kesim sıklığı, hikâye iskeleti. Hikâyeyi kopyalama.

## 3. Hesapla ve karşılaştır

Her video için şu oranları hesapla:
- paylaşım/erişim
- kaydetme/erişim
- beğeni/erişim
- izlenme yüzdesi
- atlama oranı

En iyi ve en kötü videoları yan yana koy, şu sorularla karşılaştır:
- **İlk kare:** yakın yüz ya da hareket mi, durağan slayt mı?
- **İlk cümle:** kendi başına anlaşılıyor mu, yoksa ortadan mı başlıyor ("Peki…", seri parçası)?
- **Tempo:** ilk kesim ne zaman, en uzun kesimsiz bölüm kaç sn?
- **Süre ve döngü:** son kare başa bağlanıyor mu?
- **Konu:** gündem mi, kalıcı bilgi mi, mizah mı, hikâye mi?
- **Kime atılır:** izleyici bunu kime gönderir? Cevap yoksa paylaşım da yoktur.

**Bilinen örüntüler** (bir kanalın verisinde görüldü; bu hesapta doğrula, körü körüne uygulama):
- Platform her videoyu önce birkaç binlik bir test kitlesine gösterir. Sonraki dalgayı çoğunlukla
  **paylaşım/erişim** açar. Bir kanalda ~%5 paylaşım/erişim alan video ~15 kat izlendi; %0,5'in altında kalanlar
  test kitlesinde durdu. Başlangıç hedefi: **≥ %1**.
- İzlenme ve atlama oranları videolar arasında benzerse sorun hook değildir, "göndermeye değer mi" sorusudur.
- Ortada sesli "takip et" denen ya da duran bir sahne, kapanış gibi algılanıp kaydırmaya yol açtı. Takip çağrısını
  sessiz bir kartla ver.
- Devam/seri videoları, ilk videoyu görmeyenler anlamadığı için battı.
- Gündem konusu aynı gün sıcak; ertesi gün erişim hızla düşer.
- Saf bilgi slaytı en zayıf tür oldu; karakterli, ifadeli, hareketli sahne daha iyi tuttu.
- Son cümlesi yarım bir bağlaçla ("Çünkü…") başa bağlanan döngülü videolar daha çok tekrar izlendi.

## 4. Kanal profilini yaz

`references/kanal-profili-sablonu.md` dosyasını kopyala ve doldur. Bölümleri:
- kimlik
- hedef
- kategoriler tablosu (tür · örnek · süre · hedef kitle · yayın saati)
- günlük video sayısı ve aralık
- ses ayarları
- görsel dil
- performans tablosu ve bu hesaba özel kurallar
- ürünler
- yasak ve reddedilen fikirler

Kategori ve saatleri **hipotez** olarak yaz ve bir yeniden değerlendirme tarihi koy (ör. 14 gün sonra). Örnek bir
doldurulmuş profil `references/ornek-profil.md`'de: üç kategorili, günde üç videoluk bir kanal. Şablon yerine onu
kopyalama, bu kullanıcının verisinden çıkar.

Kullanıcıya profili özetle göster ve onay al: kategoriler, günlük sayı, saatler, en önemli 3 kural.

## 5. Yayından sonra (sürekli)

Her video yayından 24–48 saat sonra yeniden analiz edilir:
1. İstatistiği çek.
2. Performans tablosuna bir satır ekle.
3. "Ne öğretti" sütununu doldur.

Bir kural iki-üç videoda tekrar ederse profile kural olarak yaz. Tutmayan kuralı sil.
