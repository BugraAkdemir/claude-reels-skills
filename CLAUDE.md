# Reels skill paketi: Claude için kurulum ve kullanım talimatı

Bu repo, dikey kısa video (Instagram Reels / TikTok / YouTube Shorts) üretmek için yazılmış Claude Code skill'lerini
taşır. **Herhangi bir içerik üreticisi** için çalışır. Kanala özel her şey (hesap adı, kategoriler, günlük video
sayısı, saatler, ses, istatistikler, ürünler) kullanıcının **kendi projesindeki** profil dosyalarında durur, bu
repoda değil.

## Skill'ler ve sıra

| Skill | Ne zaman | Çıktısı |
|---|---|---|
| `hesap-analizi` | **İlk iş.** Projede kanal profili yoksa ya da "hesabımı analiz et / neden izlenmiyor" denince. Ayrıca her yayından 24–48 saat sonra | `kanal-profili.md` (kategoriler, saatler, kurallar, performans tablosu) |
| `reels-uretim` | Her video: fikir kartı → senaryo → seslendirme → 3D sahneler → kontrol → render → açıklama | `vNN.mp4` + açıklama txt |
| `reklamsiz-tanitim` | Kullanıcının kendi ürünü (oyun, uygulama, site) videoya girecekse | Ürün sahnesi (`ProductClip`) + ürün profili |

Akış: `hesap-analizi` → (profil onayı) → `reels-uretim` [+ `reklamsiz-tanitim`] → yayın → `hesap-analizi` (güncelle).

**Kurulum:**
- Repoyu kullanıcının video projesinde `.claude/skills/` olarak klonla. Bütün projeler için `~/.claude/skills/` de olur.
- Her alt klasördeki `SKILL.md` otomatik yüklenir. Değişikliklerin görünmesi için Claude Code'u yeniden başlat.

## Kurulu olması gereken dış skill'ler / eklentiler

Bunlar başkasına ait. Bu repoya **kopyalanmaz**, sadece nasıl kurulacakları yazılır. Yeni bir makinede ya da
oturumda eksik olanı kullanıcıya söyle ve komutu öner.

| Ne | Neden | Kurulum |
|---|---|---|
| **Remotion** eklentisi (`remotion:*`: best-practices, create, captions, render, docs…) | Remotion 4 API'si, proje kurulumu, render, altyazı, 3D | `claude plugin marketplace add remotion-dev/claude-code-plugin` → `claude plugin install remotion@remotion` (kaynak: remotion.dev/docs/ai/claude-code-plugin) |
| **skill-creator** (Anthropic) | Bu repodaki skill'leri yazmak, test etmek, iyileştirmek | `claude plugin marketplace add anthropics/skills` → skill-creator'ı içeren eklentiyi kur. claude.ai hesabında açıksa senkronize gelir |
| **ffmpeg-skill** | Kesme, ses seviyesi, dışa aktarma, kontrol tabloları | `git clone https://github.com/kajisho5/ffmpeg-skill ~/.claude/skills/ffmpeg-skill` |

Kontrol: Claude Code'da `/` yazınca `remotion:remotion-best-practices`, `skill-creator` ve `ffmpeg-skill` görünmeli.

## Makinede olması gereken araçlar

| Araç | Neden | Not |
|---|---|---|
| Node.js 22+ | Remotion projesi, TTS betiği, kayıt betiği | Proje içinde `npm install` |
| ffmpeg / ffprobe | Tempo, kırpma, kontrol tabloları, analiz | Sistem paketi |
| GPU + uygun GL bayrağı | 3D render ve still | Linux'ta çoğunlukla `--gl=angle-egl` |
| TTS anahtarı (ör. ElevenLabs) | Seslendirme | Projede `.env` içinde. **Asla commit'leme, ekrana yazdırma** |
| yt-dlp | Kendi/referans videolarını indirip analiz etmek | `hesap-analizi` |
| whisper.cpp + model (isteğe bağlı) | Video dökümü | `WHISPER_CLI`, `WHISPER_MODEL` ortam değişkenleri |
| Playwright + Chromium | Web ürününden ekran kaydı | `reklamsiz-tanitim/scripts/record-web.cjs`; `PLAYWRIGHT=`, `CHROME=` |
| İstatistik MCP'si (isteğe bağlı) | Hesap istatistikleri | Ör. vidIQ (Instagram bağlantılı). Kredi harcayan çağrılardan önce kullanıcıya sor |

## Bu repoya ne GİRMEZ

- Kullanıcının kanal profili, ürün profilleri, video listesi, istatistikleri, planları, hesap kimlikleri, yerel yolları.
- API anahtarları, `.env`, render çıktıları, ses kayıtları, analiz klasörleri.
- Kullanıcının video projesinin kaynak kodu. Skill'ler bileşenleri **tarif eder** (`reels-uretim/references/bilesenler.md`);
  tek istisna, tekrar kullanılabilir şablon `reklamsiz-tanitim/assets/ProductClip.tsx`.
- Başkasına ait skill'ler (yukarıdaki tablo).
- skill-creator çalışma klasörleri (`*-workspace/`).

Bir skill'i düzenlerken kişisel bir örnek eklemek gerekirse anonimleştir: hesap adı, ürün adı, tarih ve kesin
rakamları çıkar. `hesap-analizi/references/ornek-profil.md` buna bir örnek.

## Yeni skill eklerken

1. `skill-creator` ile yaz. Klasör adı = `name` alanı.
2. Açıklama (description) Türkçe tetik kelimelerini içersin ve biraz "ısrarcı" olsun.
3. `SKILL.md` 500 satırın altında kalsın; büyük içerik `references/`, tekrar eden iş `scripts/` altına.
4. Bu dosyadaki tabloya ve `README.md`'ye ekle.
5. Commit'le ve push'la.
