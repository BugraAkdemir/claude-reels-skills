---
name: reels-uretim
description: Remotion 4 + Three.js ile dikey kısa video (Instagram Reels / TikTok / YouTube Shorts, 1080×1920) üretim akışı — fikir kartı (paylaşım testi), senaryo, TTS seslendirme (ElevenLabs), kelime zamanına bağlı 3D karakter sahneleri, HUD/altyazı/filigran, takip ve paylaşım kartları, döngülü son, kontrol kareleri, render, analiz ve açıklama dosyası. Kullanıcı "video yap", "reels üret", "yeni video", "senaryo yaz", "hook bul", "render al", "açıklama yaz", "takip kartı", "paylaşım kartı", "videoyu döngülü yap" dediğinde ya da bir Remotion reels projesinde video üzerinde çalışırken MUTLAKA bu skill'i kullan. Kanal profili yoksa önce `hesap-analizi`ni çalıştır; kendi ürününü tanıtan videolarda bunun üstüne `reklamsiz-tanitim`i uygula.
---

# Reels üretimi

Bu skill **nasıl** üretileceğini öğretir. **Ne** üretileceğini (kategoriler, süre, ton, saat, hesap adı, ses ayarları)
kullanıcının **kanal profili** belirler.

## 0. Önce profil

Projede bir kanal profili ara:
- `kanal-profili.md` dosyası,
- ya da projenin `CLAUDE.md`'sindeki kategori, ses ve kural bölümleri.

- **Profil varsa:** onu oku ve kuralları ondan al. Aşağıdakilerle çelişirse profil kazanır, çünkü o bu hesabın verisinden çıktı.
- **Profil yoksa:** önce `hesap-analizi` skill'ini çalıştır. Kullanıcı analiz istemiyorsa en azından şunları sor:
  hesap adı (filigran için), dil, video türü, süre, ses.

## 1. Fikir kartı: paylaşım testi

Platformlar her videoyu önce küçük bir test kitlesine gösterir. Sonraki dalgayı çoğunlukla **paylaşım/erişim**
açar. Başlangıç hedefi ≥ %1; profilde başka bir hedef varsa o geçerli. Hook tek başına yetmez: izleyici videoyu
**belli birine göndermek** istemeli.

| Fikir | Kime atılır | Neden atılır |
|---|---|---|
| … | belli bir kişi tipi (kiracı, anne, stajyer, iş arkadaşı…) | "tam sen", ortak dert, "dikkat et sana geliyor" |

- "Kime" ve "Neden" boşsa fikir yoktur. "Herkes" cevap değildir.
- Kime atılır = paylaşım kartındaki `to` metni (≤ 40 karakter).
- Gündem varsa aynı gün çık; ertesi gün söner.
- Devam/seri videosu yapma: her video tek başına anlaşılmalı.

## 2. Senaryo

- **Hook:** ilk cümle kendi başına anlaşılır (merak, çelişki, gündem kelimesi). "Peki…", "Bir de…" gibi ortadan
  başlayan cümle yok.
  - İlk kare büyük ve ifadeli bir karakter yüzü ya da hareket olsun.
  - İlk 3 sn'de ~0,5 sn'de bir görsel değişim olsun.
- **Tempo:** en geç ~5 sn'de bir yeni olay, espri ya da sahne. Her seslendirme satırı = bir sahne.
- **Süre:** profildeki kategori süresi. Yoksa 25–35 sn ideal; tempo tutuyorsa 45 sn; hikâye 45–60 sn.
- **Döngülü son:** son cümle yarım bir bağlaçla biter ("Çünkü…", "Ve…"). Başa sarınca ilk cümleyle tek cümle gibi
  okunur, böylece izleyici cümleyi tamamlamak için tekrar izler. Kamera bu kelimede ilk kareye dalar; son ~0,45 sn
  ilk karenin aynısıdır.
- **Kaydetme için:** en az bir "çoğu kişi bunu yanlış biliyor / altında ne var" bilgisi ekle.
- **Yorum için:** soru sonda sesli sorulur. Ciddi hikâye formatında sorulmaz, döngüyü bozar.
- **Gönder cümlesi:** sesli kapanış, espri gibi söylenen bir "gönder" cümlesidir ("Bunu … arkadaşına gönder,
  hazırlıklı olsun."). Sadece "paylaş!" demek işe yaramaz.
- **"Takip et" ortada sesli söylenmez.** Ortadaki takip sahnesi videonun bittiği hissini verip kaydırmaya yol açar.
  Takip kartı sessiz çıkar. Sıradaki videoyu vaat etme.
- **Rakam ve olgular** kaynakla ya da hesapla doğrulanır. Varsayım varsa ekranda küçük bir notla yazılır. Uydurma
  hikâye "gerçek olay" diye sunulmaz.

Tür örnekleri (profilde varsa onu kullan):
- **Mizah:** deadpan, belgesel gibi ciddi bir anlatıcı ve giderek saçmalaşan adımlar.
  - Yerel, herkesin tanıdığı detaylar mizahı taşır.
  - Görsel şakalar seslendirmede açıklanmaz.
  - Gerçek kişiler hedef alınmaz.
- **Hikâye / psikoloji:** yapı şu sırayla ilerler:
  1. Çatışma cümlesi ("Bir X, Y istiyordu. Ama Z yaparsa…").
  2. 3–4 vuruş.
  3. Ters köşe.
  4. 2–3 cümlelik ders.
  5. Son cümle başa bağlanır.

  Ton ciddi. Müzik genelde platformda eklenir, render'da yer almaz.
- **Bilgi:** "çoğu kişi yanlış biliyor" ile açılır. Rakamlar kaynaklı verilir, sonda sesli soru gelir.

Senaryoyu saniye saniye kurguyla kullanıcıya metin olarak sun, onay al, sonra üret.

## 3. Proje yapısı

```
src/shared/   theme, FontGate, timeline (createTimeline), Captions (+CutFlash), Watermark,
              FollowCard, ShareCard, three/{common, Character}
src/vNN/      script.json, voiceover.json, timeline.ts, VideoNN.tsx, Overlay.tsx (HUD), scenes/, three/
scripts/      voiceover.ts (TTS → mp3 + kelime zamanları), analyze-reel.sh
```

- Bu bileşenler projede yoksa `references/bilesenler.md`'deki tariflere göre kur. Remotion API'si için
  `remotion:*` skill'lerine bak.
- Yeni video `src/Root.tsx` içinde `VNN-<Ad>` kimliğiyle kaydedilir.
- En yakın bitmiş videoyu şablon olarak kopyala; yapı aynı kalsın.
- Dosyalar 500 satırın altında kalsın.

## 4. Seslendirme (TTS)

- **Anahtar:** API anahtarı `.env` içinde durur. Git'e girmez, ekrana yazdırılmaz.
- **`script.json`:** her sahne için `id` + `tts` alanları.
  - Kısaltmalar okunuşa göre yazılır (`di-en-es'e`); altyazıda doğrusu `display` eşlemesiyle gösterilir.
  - Eşlemede uzun anahtar kısadan önce gelir ("yirmi bir" > "yirmi"), yoksa kısa olan önce eşleşir.
- **Ses ayarları** profilden gelir: ses kimliği, model, speed, tempo. Ciddi hikâyede stability yüksek, style düşük olur.
- **Üretim:** `node scripts/voiceover.ts vNN` → `public/vNN/*.mp3` + `src/vNN/voiceover.json` (kelime zamanları),
  hedef −14 LUFS.
  - Ham kayıtları önbellekte tut; metni değişmeyen sahne tekrar ücretlendirilmesin.
  - Süre uzunsa önce tempoyu artır (ffmpeg atempo, perde korunur, ek ücret yok).
- **Dinleme:** Claude sesi duyamaz. Kullanıcıya dinlemesini söyle, özellikle yabancı kelimelerin okunuşunu.

## 5. Sahneler ve ekran düzeni

- Animasyonlar kelime zamanına bağlanır (`wAbs(sahne, "kelime")`), sabit saniyeye değil. Bir cümleyi değiştirince
  o kelimeye bağlı her şeyi `grep` ile bul ve düzelt; silinen kelimeyi arayan kod çöker.
- Profil aksini söylemiyorsa **3D sahne + 3D karakter** kullan (pozlar, yürüme, göz kırpma).
  - Işıma için Glow sprite, ızgara zemin, sis.
  - Kalabalık için instanced basit figürler.
- **Kesimler:** sert kesme + kısa renk flaşı (CutFlash) + whoosh.
  - Kamera listesi `shotAt(t)` ile yönetilir.
  - Kamera bir kalabalığın ya da nesnenin içine düşmesin; kontrol karelerinde bak.
- **Yazı:** ekranda en fazla 2 satır, dev ve kontrastlı. Küçük slayt yazısı kullanma.
- **Yerleşim (1080×1920; platform arayüzü için boşluklar):**
  - y≈150: HUD pili (videonun ana metriği), altında adım etiketi `n/N AD`.
  - y≈236 sol üst: filigran (platform ikonu + profildeki hesap adı, %55 opaklık), her videoda.
  - y≈1330: kelime kelime altyazı, büyük harf, konuşulan kelime renkli.
  - Boş bırak: üst 0–140 px, 1550 px'in altı, sağ kenar x>940 (y 1100–1750).
- **Takip kartı** (her videoda 1 kez): profil satırı + "Takip et" butonu, el basar, "Takipte ✓" olur.
  - Videonun ~%45–65'inde, hikâye akarken.
  - Hook'a, en büyük şakanın üstüne ve döngülü sona konmaz.
- **Paylaşım kartı** (her videoda 1 kez): "Bunu gönder: `to`" satırı, el "Gönder"e basar, kâğıt uçak uçar.
  - En büyük şakanın / ifşanın hemen arkasına, videonun ~%75–90'ına.
  - Takip kartından ≥ 5 sn uzakta; son 1,5 sn'ye konmaz.
- Kartlar y 1110–1280 kutusunu kullanır. O sırada aynı kutuda başka yazı olmasın.

## 6. Kontrol → render → analiz

1. `npx tsc --noEmit` ve `npx eslint src` çalıştır.
2. Bundle'ı bir kez al ve kareleri çıkar:
   - `npx remotion bundle src/index.ts --out-dir out/_calisma/bundle-vNN`
   - Sahne başına birkaç kare: `npx remotion still <bundle> <ID> <png> --frame=N --scale=0.4` (en fazla 3 paralel).
   - Kareleri ffmpeg `tile` ile tabloya dök ve **bak**: yazı çakışması, HUD/altyazı/filigran çarpışması, pozlar, kamera.
3. Render: `npx remotion render <bundle> VNN-Ad out/vNN-ad.mp4 --crf=18 --concurrency=3`.
   - 3D için GPU bayrağı gerekebilir (ör. Linux'ta `--gl=angle-egl`).
   - RAM azsa concurrency'yi düşür.
   - Birden çok videoyu her biri için ayrı, açık komutla render et. zsh'de `for c in "A b"; do set -- $c`
     kelimelere bölünmez; böyle bir döngü kompozisyon adını bozdu ve "composition not found" verdi.
4. `hesap-analizi/scripts/analyze-reel.sh out/vNN-ad.mp4` ile kontrol et:
   - `hook.jpg`'deki 6 kare birbirinden farklı olmalı.
   - En uzun kesimsiz bölüm ≤ 5 sn olmalı. Değilse ilgili kelimeye bir kesim ekle.
5. Yayından 24–48 saat sonra `hesap-analizi` ile istatistiği çek ve profildeki tabloya yaz.

## 7. Açıklama dosyası (her video)

`out/aciklamalar/vNN-<ad>.txt` (profilde başka yol varsa o):
1. İlk satır: hook, ≤ 90 karakter (akışta görünen kısım).
2. Açıklama: 3–6 kısa satır, maddeler, ölçülü emoji.
3. Yorum sorusu + `Takip et: @<hesap>`.
4. Hashtag'ler: platform sınırı. Instagram'da en fazla 5; konuya özel 3 + geniş kitle 2. Gerekirse altına "Yedek etiketler".
5. Kapak yazısı: 2–4 kelime.
