// Şablon: projeye src/shared/ProductClip.tsx olarak kopyala. `./theme` içinden HEAD (başlık) ve MONO (sayı/kod)
// font ailelerini bekler; yoksa kendi font sabitlerini ver.
import {
  AbsoluteFill,
  Img,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { HEAD, MONO } from "./theme";

/**
 * Ürünün gerçek görüntüsü, anlatıcı ürünün adını söylerken (reklamsiz-tanitim skill'i).
 * - device "phone": telefon dikeyden yataya döner (yatay oynanan oyunlar/uygulamalar).
 * - device "laptop": ekran açılır (masaüstü uygulamalar, web siteleri).
 * Arkayı karartır; HUD/başlıklardan sonra, takip/paylaşım kartlarından önce çiz.
 * Yerleşim y 340–1100 arasında kalır: HUD, altyazı (y≈1330) ve kart kutusu (y 1110–1280) boş.
 */
export const ProductClip: React.FC<{
  at: number; // başlangıç (sn)
  dur: number; // süre (sn)
  clip: string; // public/ altında sessiz mp4
  aspect: number; // klibin en/boy oranı (ör. 1688/780 ≈ 2.16, 16/9 ≈ 1.78)
  title: string; // ör. "ÜRÜN ADI"
  sub?: string; // tek satır, ör. "Kahraman · Yetenek"
  footer: string; // ör. "site.com · ön kayıt açık"
  image?: string; // isteğe bağlı kart/logo (public/ altında)
  device?: "phone" | "laptop";
  accent?: string;
}> = ({ at, dur, ...rest }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.round(at * fps)} durationInFrames={Math.round(dur * fps)} layout="none">
      <Clip dur={dur} {...rest} />
    </Sequence>
  );
};

const W = 1000;
const TOP = 560;

const Clip: React.FC<{
  dur: number;
  clip: string;
  aspect: number;
  title: string;
  sub?: string;
  footer: string;
  image?: string;
  device?: "phone" | "laptop";
  accent?: string;
}> = ({ dur, clip, aspect, title, sub, footer, image, device = "phone", accent = "#f5b942" }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const out = interpolate(t, [dur - 0.18, dur], [1, 0], clamp);
  const scrim = interpolate(t, [0, 0.2], [0, 0.78], clamp);
  const enter = spring({ frame: f, fps, config: { damping: 15, mass: 0.7 } });
  const titleIn = spring({ frame: f - 4, fps, config: { damping: 13 } });
  const imgIn = spring({ frame: f - 11, fps, config: { damping: 11 } });
  const footIn = interpolate(t, [0.5, 0.8], [0, 1], clamp);

  const bezel = device === "phone" ? 18 : 14;
  const sw = W - bezel * 2;
  const sh = Math.round(sw / aspect);
  const h = sh + bezel * 2 + (device === "laptop" ? 10 : 0);
  // phone: rotate −90° → 0°; laptop: lid opens (scaleY 0 → 1)
  const deviceTf =
    device === "phone"
      ? `rotate(${interpolate(enter, [0, 1], [-90, 0])}deg) scale(${interpolate(enter, [0, 1], [0.5, 1])})`
      : `perspective(1400px) rotateX(${interpolate(enter, [0, 1], [-80, 0])}deg)`;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: out }}>
      <AbsoluteFill style={{ background: `rgba(6,5,4,${scrim})` }} />
      <div style={{ position: "absolute", top: 352, width: "100%", textAlign: "center",
        transform: `translateY(${(1 - titleIn) * 40}px)`, opacity: titleIn }}>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 92, letterSpacing: 10, color: accent,
          textShadow: `0 0 30px ${accent}66, 0 4px 14px rgba(0,0,0,0.8)` }}>{title}</div>
        {sub ? (
          <div style={{ marginTop: 6, fontFamily: MONO, fontWeight: 600, fontSize: 34, color: "#fff",
            textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>{sub}</div>
        ) : null}
      </div>

      <div style={{ position: "absolute", left: (1080 - W) / 2, top: TOP, width: W, height: h,
        transformOrigin: device === "laptop" ? "50% 100%" : "50% 50%", transform: deviceTf }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: device === "phone" ? 56 : 22,
          background: "#0b0b0d", border: "3px solid #3a3530", overflow: "hidden",
          boxShadow: `0 30px 80px rgba(0,0,0,0.8), 0 0 60px ${accent}33` }}>
          <div style={{ position: "absolute", left: bezel, top: bezel, width: sw, height: sh,
            borderRadius: device === "phone" ? 40 : 8, overflow: "hidden", background: "#000" }}>
            <OffthreadVideo src={staticFile(clip)} muted style={{ width: sw, height: sh, objectFit: "cover" }} />
          </div>
        </div>
        {device === "laptop" ? (
          <div style={{ position: "absolute", left: -40, right: -40, top: h, height: 26, borderRadius: "0 0 26px 26px",
            background: "linear-gradient(#2a2724, #121110)" }} />
        ) : null}
      </div>

      {image ? (
        <Img src={staticFile(image)} style={{ position: "absolute", left: 26, top: TOP - 22, width: 190,
          borderRadius: 16, border: `4px solid ${accent}`, boxShadow: "0 14px 40px rgba(0,0,0,0.75)",
          transform: `rotate(${-8 + (1 - imgIn) * -20}deg) scale(${imgIn})`, opacity: Math.min(1, imgIn * 1.5) }} />
      ) : null}

      <div style={{ position: "absolute", top: TOP + h + (device === "laptop" ? 52 : 26), width: "100%",
        textAlign: "center", fontFamily: HEAD, fontWeight: 600, fontSize: 38, color: "#fff", opacity: footIn,
        textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>{footer}</div>
    </AbsoluteFill>
  );
};
