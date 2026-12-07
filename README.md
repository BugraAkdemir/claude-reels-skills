# claude-reels-skills

Claude Code ile **3D kısa video** (Instagram Reels, TikTok, YouTube Shorts) üretmek için Türkçe skill paketi.
Remotion 4 + Three.js, TTS seslendirme, kelime zamanına bağlı animasyon.

Skill'ler kanalına özel değildir: önce **senin hesabını analiz eder**, kanal profilini (kategoriler, günde kaç video,
hangi saatler, hangi kurallar) senin verinden çıkarır, sonra her videoyu o profile göre üretir.

| Skill | Ne yapar |
|---|---|
| [`hesap-analizi`](hesap-analizi/SKILL.md) | Hesabının istatistiklerini ve videolarını analiz eder (ilk kare, hook, kesim temposu, döküm, paylaşım/erişim), neyin neden tuttuğunu bulur ve `kanal-profili.md` yazar. Her yayından sonra profili günceller |
| [`reels-uretim`](reels-uretim/SKILL.md) | Fikirden render'a üretim: "kime gönderilir" testi, hook, döngülü son, TTS, 3D sahneler, takip/paylaşım kartları, kontrol kareleri, render, açıklama dosyası |
| [`reklamsiz-tanitim`](reklamsiz-tanitim/SKILL.md) | Kendi ürününü (oyun, uygulama, site) reklam gibi olmadan tanıtır: gerçek bir bilgi öğretir, ürünü o dersin örneği olarak **gösterir** (üründen gerçek kayıt, telefon/laptop çerçevesi) ve **tek cümleyle adını söyler** |

## Kurulum

```bash
# Video projenin içine (ya da tüm projeler için ~/.claude/skills):
git clone https://github.com/BugraAkdemir/claude-reels-skills.git <video-projen>/.claude/skills
```

Claude Code'u yeniden başlat. Sonra şunu söyle: **"hesabımı analiz et"**. Profil çıkınca: **"yeni video yap"**.

Birlikte çalıştığı dış eklentiler (bu repoya dahil değil):

```bash
claude plugin marketplace add remotion-dev/claude-code-plugin && claude plugin install remotion@remotion
claude plugin marketplace add anthropics/skills            # skill-creator
git clone https://github.com/kajisho5/ffmpeg-skill ~/.claude/skills/ffmpeg-skill
```

Gereken araçlar (ffmpeg, Node, TTS anahtarı, GPU bayrakları, yt-dlp, Playwright): [CLAUDE.md](CLAUDE.md).

## İçerik

```
hesap-analizi/      SKILL.md · scripts/analyze-reel.sh · references/{kanal-profili-sablonu, ornek-profil}.md
reels-uretim/       SKILL.md · references/bilesenler.md
reklamsiz-tanitim/  SKILL.md · scripts/record-web.cjs · assets/ProductClip.tsx · references/{urun-profili-sablonu, ornek-uc-video}.md
```

Kişisel veriler (kanal profili, ürün profilleri, istatistikler, API anahtarları) senin projende kalır; bu repoya girmez.
