# Ortak bileşen tarifleri

Projede bu bileşenler yoksa bu tariflere göre yaz. Remotion API ayrıntıları için `remotion:remotion-best-practices`
skill'ine bak. Hepsi 1080×1920 ve 30 fps varsayar. Kural: animasyon zamanları saniyeyle değil, kelime zamanıyla verilir.

## timeline (`createTimeline(voiceover, holds)`)
- Girdi:
  - `voiceover.json`: sahne → `{ duration, words: [{text, start, end}] }`.
  - `HOLDS`: sahne → satırdan sonra eklenecek saniye.
- Çıktı:
  - `SCENE_IDS`, `sceneStart` (kare), `sceneFrames(id)`, `TOTAL_FRAMES`.
  - `sceneSec(id, local)`.
  - `wAbs(id, "kelime", n)`: n'inci eşleşen kelimenin mutlak saniyesi. Eşleşme büyük/küçük harf duyarsız, dile göre
    yapılır (`tr-TR`), sondaki noktalama yok sayılır.
  - `wordEnd`, `sceneAt(t)`.
  - `captionPages`: altyazı sayfaları.
- Sahne arası küçük bir boşluk (GAP) ve sonda bir kuyruk (TAIL) bırakır.

## Captions + CutFlash
- **Altyazı:** y≈1330, büyük harf. 2–4 kelimelik sayfalar halinde gösterilir; konuşulan kelime vurgu rengindedir.
  `display` eşlemesi uygulanmış metni gösterir.
- **CutFlash:** verilen kesim zamanlarında 2–3 karelik renkli flaş.

## Watermark
- Sol üst, y≈236. Platform ikonu + `@hesap` (profilden), %55 opaklık, göze batmaz.

## FollowCard (`at`, `accent`) + `followCardSfx(at)`
- y 1110–1280 kutusunda platform tarzı bir profil satırı belirir: avatar, hesap adı, "Takip et".
- Bir el imleci butona basar; buton "Takipte ✓" olur, kalp ve ışıltı çıkar.
- 2,8 sn sürer ve sessizdir: anlatım kesilmez. Ses efektleri ayrı bir listeye eklenir.

## ShareCard (`at`, `to`, `accent`) + `shareCardSfx(at)`
- Aynı kutuda DM tarzı bir satır: gönder ikonu, "Bunu gönder:" + `to`.
- El "Gönder"e basar, kâğıt uçak uçar, "Gönderildi ✓" görünür. 3 sn sürer.

## three/Character
- Basit, sevimli, büyük kafalı figür. Varyantlar (ör. yazılımcı, robot, kapüşonlu, patron).
- `Pose`: eklem açıları. Ayrıca `mixPose`, `idle`, `walk()`, `blink`.
- Hazır pozlar: POINT, SHRUG, CHEER, HANDS_ON_HEAD. İfade kaşla ve ağızla verilir.

## three/common
- `Glow` (ışıma sprite'ı), `Label` (canvas dokulu yazı), `useCanvasTexture`, `CameraRig` (pozisyon + hedef + fov).

## Sahne iskeleti (`VideoNN.tsx`)
```
<AbsoluteFill>
  <FontGate>
    <Story/>                       // ThreeCanvas: kamera shotAt(t), sahneler
    <Vignette/> <CutFlash/>
    <Hud/> <Headlines/> <SourceNote/>
    {/* ürün sahnesi varsa buraya: reklamsiz-tanitim/assets/ProductClip.tsx */}
    <FollowCard/> <ShareCard/>
    <Captions/> <Watermark/>
  </FontGate>
  {sahne sesleri} {SFX}
</AbsoluteFill>
```
- Döngü kuyruğu: `LOOP_AT = TOTAL_FRAMES/FPS − 0.45`. Bu andan sonra 3D sahne `t = 0` ile çizilir, böylece son kare
  ilk kareyle aynı olur.
