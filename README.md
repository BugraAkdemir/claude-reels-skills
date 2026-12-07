# claude-reels-skills

Claude Code'a **3D kısa video** (Instagram Reels · TikTok · YouTube Shorts) ürettiren Türkçe skill paketi.
Önce **senin hesabını analiz eder**, sonra her videoyu senin kanalına göre üretir. Kod bilmen gerekmez; Claude'a
ne istediğini Türkçe söylemen yeter.

---

## ⚡ Hızlı başlangıç (3 adım)

**1. Kur** (bir kez):

```bash
# Video projenin klasöründe:
git clone https://github.com/BugraAkdemir/claude-reels-skills.git .claude/skills

# Birlikte çalıştığı eklentiler:
claude plugin marketplace add remotion-dev/claude-code-plugin && claude plugin install remotion@remotion
git clone https://github.com/kajisho5/ffmpeg-skill ~/.claude/skills/ffmpeg-skill
```

Sonra Claude Code'u kapatıp aç.

**2. Hesabını tanıt:** Claude'a yaz:

> hesabımı analiz et

Claude sana birkaç soru sorar ve videolarına bakar. Sonunda kanalına özel bir **`kanal-profili.md`** yazar: hangi
tür videolar, kaç saniye, günde kaç tane, hangi saatte.

**3. Video iste:**

> yeni video yap

Claude fikri ve senaryoyu sana gösterir. Onaylarsan seslendirir, 3D sahneleri kurar, kontrol eder, render alır ve
Instagram açıklamasını yazar.

---

## 💬 Ne dersen ne olur

| Şunu yaz | Ne olur |
|---|---|
| `hesabımı analiz et` | İstatistiklerin ve videoların incelenir, kanal profilin çıkar |
| `şu videom neden tutmadı?` | O videonun ilk kareleri, temposu ve dökümü incelenip karşılaştırılır |
| `bu videoyu analiz et: <link>` | Örnek aldığın bir videonun yapısı çıkarılır (hikâye kopyalanmaz) |
| `yeni video yap` / `bugün için 3 fikir` | Fikir kartları: video kime gönderilir, neden gönderilir |
| `senaryoyu onayla, üret` | Seslendirme → sahneler → kontrol kareleri → render |
| `oyunumu/uygulamamı tanıt ama reklam gibi olmasın` | Gerçek bir bilgi anlatan video + ürününden gerçek görüntü + tek cümle |
| `dün attığım videonun istatistiğine bak` | Profildeki performans tablosu güncellenir, yeni kural çıkarsa eklenir |

İstersen doğrudan komutla da çağırabilirsin: `/hesap-analizi`, `/reels-uretim`, `/reklamsiz-tanitim`.

---

## 📦 İçindekiler

| Skill | Ne yapar |
|---|---|
| [`hesap-analizi`](hesap-analizi/SKILL.md) | Neyin neden tuttuğunu bulur. Bakılanlar: ilk kare, hook, kesim temposu, paylaşım/erişim. Sonucu `kanal-profili.md` olarak yazar ve her yayından sonra günceller |
| [`reels-uretim`](reels-uretim/SKILL.md) | Fikirden render'a: "kime gönderilir" testi, hook, döngülü son, TTS, 3D karakter sahneleri, takip/paylaşım kartları, açıklama dosyası |
| [`reklamsiz-tanitim`](reklamsiz-tanitim/SKILL.md) | Kendi ürününü dersin örneği olarak **gösterir** ve **tek cümleyle** adını söyler. Satış cümlesi kurmaz |

---

## 🛠 Gerekenler

- **Remotion projesi** (Node.js 22+). Yoksa: `yeni bir remotion reels projesi kur` de.
- **ffmpeg** (sistem paketi).
- **Seslendirme anahtarı**, ör. ElevenLabs. Projede `.env` dosyasına `ELEVENLABS_API_KEY=…` olarak yazılır.
  Bu anahtar hiçbir yere gönderilmez.
- İsteğe bağlı:
  - `yt-dlp`: videolarını indirip analiz etmek için.
  - `whisper.cpp`: döküm için.
  - Playwright: ürününden ekran kaydı almak için.
  - Bir istatistik bağlantısı, ör. vidIQ.

Ayrıntılı liste: [CLAUDE.md](CLAUDE.md).

---

## ❓ Sık sorulanlar

**Benim verilerim bu repoya gider mi?**
Hayır. Kanal profilin, ürün bilgilerin, istatistiklerin ve API anahtarın kendi projende kalır. Bu repoda sadece
genel kurallar ve araçlar var.

**Günde kaç video atmalıyım? Hangi saatte?**
Sabit bir cevap yok. `hesap-analizi` bunu senin verinden çıkarır ve iki hafta sonra yeniden kontrol eder. Örnek
bir profil: [ornek-profil.md](hesap-analizi/references/ornek-profil.md).

**3D bilmem gerekiyor mu?**
Hayır. Karakterleri, kamerayı ve sahneleri Claude kurar. Sen kontrol karelerine bakıp beğenip beğenmediğini söylersin.

**Sesleri kim dinler?**
Sen. Claude sesi duyamaz; özellikle yabancı kelimelerin okunuşunu sana sorar.

**Ürünüm yok, `reklamsiz-tanitim` gerekli mi?**
Hayır. Sadece kendi oyununu, uygulamanı ya da siteni videoya koymak istersen kullanılır.

---

## 📁 Klasör yapısı

```
hesap-analizi/      SKILL.md · scripts/analyze-reel.sh · references/ (profil şablonu, örnek profil)
reels-uretim/       SKILL.md · references/bilesenler.md
reklamsiz-tanitim/  SKILL.md · scripts/record-web.cjs · assets/ProductClip.tsx · references/ (ürün profili şablonu, örnek)
CLAUDE.md           Claude için kurulum ve kurallar
```
