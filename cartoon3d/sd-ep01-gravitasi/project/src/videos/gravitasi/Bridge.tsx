// "The Bridge That Fell for a Song": our original 67 s short in the flat-characters-in-a-3D-toon-world style.
// One three.js world (world.ts) posed per frame from the story timeline (story.ts). Post chain (look-match pass):
//   InkPass (world ink lines, own pass) -> lens blur pre + main (thin-lens DOF per shot from dofAt) ->
//   [bloom (emissive only) + NEUTRAL tone mapping + colour grade] (one merged EffectPass), MSAA 4.
// Ink runs before the DOF so lines blur with what they belong to; bloom after the DOF so glows defocus with their
// source; the grade is display-referred, so it comes after tone mapping. Every pixel-sized parameter is specified at
// 1080x1920 and scaled with the output size, so stills at --scale 0.5 and the 1440x2560 final match.
// Place changes crossfade by stacking a second canvas for the fade frames; the hook ends on a 4-frame white flash.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, getInputProps, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { World, loadKit } from "./world";
import { InkPass, noInkFallback } from "./ink";
import { LensBlur, GrainEffect } from "./lensblur";
import { GradeEffect, GRADES, GRADE_STRENGTH, gradeFor } from "./grade";
import { Kit } from "./build";
import { TOTAL, FLASH_AT, SHOTS, layersAt, dofAt, FPS, LIFT_T } from "./story";

export const BRIDGE_FRAMES = TOTAL;

/** A/B switches for test stills only (Remotion inputProps `{ post: { ink: false, ... } }`); everything is on by default. */
type PostToggles = { ink: boolean; lens: boolean; pre: boolean; bloom: boolean; grade: boolean; grain: boolean };
const toggles = (): PostToggles => ({ ink: true, lens: true, pre: true, bloom: true, grade: true, grain: false, ...((getInputProps() as { post?: Partial<PostToggles> }).post ?? {}) });

/** Bloom for emissive sources only (depth.md 6.4). Its MIP chain always starts at 540x960 (half of 1080x1920),
 *  whatever the output size, so the glow keeps the same size relative to the frame (e-fold ~30 px at 1080p,
 *  ~1.5 % of the frame height) at 540, 1080 and 1440 widths. ADD blend: HDR-safe (SCREEN darkens values > 1). */
const makeBloom = () => {
  const b = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.5, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 });
  const mip = b.mipmapBlurPass;
  const setSize = mip.setSize.bind(mip);
  mip.setSize = (w: number, h: number) => setSize(Math.round((1920 * w) / Math.max(h, 1)), 1920);
  return b;
};

const fwd = new THREE.Vector3(), fpt = new THREE.Vector3();

const useKit = () => {
  const [kit, setKit] = useState<Kit | null>(null);
  const [handle] = useState(() => delayRender("bridge kit"));
  useEffect(() => { loadKit().then((k) => { setKit(k); continueRender(handle); }); }, [handle]);
  return kit;
};

const Inner: React.FC<{ id: number; kit: Kit }> = ({ id, kit }) => {
  const f = useCurrentFrame();
  const { camera, scene } = useThree();
  const world = useMemo(() => new World(kit), [kit]);
  const target = useMemo(() => new THREE.Vector3(), []);
  const on = useMemo(toggles, []);
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as THREE.PerspectiveCamera),
    lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }),
    bloom: makeBloom(),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    grade: new GradeEffect(GRADES.day, GRADE_STRENGTH.day),
    grain: new GrainEffect({ amount: 0.025, cellPx: 1.5 }), // film grain, OFF by default (inputProps post.grain): the reference measures no grain and it quadruples the file size
  }), [camera, scene]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  const post = useMemo(() => (
    <EffectComposer multisampling={4}>
      {on.ink ? <primitive object={fx.ink} dispose={null} /> : null}
      {on.lens && on.pre ? <primitive object={fx.lens.pre} dispose={null} /> : null}
      {on.lens ? <primitive object={fx.lens.main} dispose={null} /> : null}
      {on.bloom ? <primitive object={fx.bloom} dispose={null} /> : null}
      <primitive object={fx.tone} dispose={null} />
      {on.grade ? <primitive object={fx.grade} dispose={null} /> : null}
      {on.grain ? <primitive object={fx.grain} dispose={null} /> : null}
    </EffectComposer>
  ), [fx, on]);
  const cam = camera as THREE.PerspectiveCamera;
  target.copy(world.update(id, f, cam, scene));
  noInkFallback(world.root);
  // thin-lens focus: distance along the view axis to the shot's focus point (default: the camera's look target)
  const d = dofAt(f);
  cam.getWorldDirection(fwd);
  if (d.focus) fpt.set(...d.focus(f)); else fpt.copy(target);
  fx.lens.focus = Math.max(0.3, fpt.sub(cam.position).dot(fwd));
  fx.lens.cInf = d.cInf;
  gradeFor(fx.grade, SHOTS[id - 1].light);
  fx.grain.seed = f; // deterministic per frame
  return (
    <>
      <primitive object={world.root} dispose={null} />
      {post}
    </>
  );
};

/** test stills only: inputProps `{ post: { dpr: 0.5 } }` forces the WebGL buffer size (R3F clamps dpr to >= 1 by default) */
const dprOverride = () => (getInputProps() as { post?: { dpr?: number } }).post?.dpr;
const ShotView: React.FC<{ id: number; kit: Kit; alpha: number }> = ({ id, kit, alpha }) => (
  <AbsoluteFill style={{ opacity: alpha }}>
    <ThreeCanvas width={1080} height={1920} {...(dprOverride() ? { dpr: dprOverride() } : {})} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }}
      camera={{ fov: 40, near: 0.2, far: 1500 }}>
      <Inner id={id} kit={kit} />
    </ThreeCanvas>
  </AbsoluteFill>
);


/** Channel overlay (our content): HUD, hook title, VO-synced captions (exact v3 phrases/timings), watermark. */
const VO: [number, number, string[]][] = [
  [0.15,3.75,["GRAVITASI HILANG...","SEPULUH DETIK SAJA"]],
  [4.00,6.35,["DETIK PERTAMA","KAKI ARCILLA LEPAS DARI TANAH","BUKAN TERLEMPAR KE ANGKASA","HANYA KEHILANGAN PIJAKAN"]],
  [10.50,5.25,["SEMUA YANG TAK TERIKAT","IKUT MELAYANG","EMBER MARA, KUNCI BARA","AIR PELABUHAN"]],
  [15.90,4.02,["TUBUH KITA TETAP MEMBAWA","KECEPATAN BUMI","JADI TAK ADA YANG TERTINGGAL"]],
  [20.10,2.65,["DETIK KESEPULUH","GRAVITASI KEMBALI"]],
  [22.90,4.15,["DAN INILAH BAHAYANYA","SEMUA YANG MELAYANG","JATUH BERSAMAAN"]],
  [27.20,4.05,["MOBIL, AIR, DAN MANUSIA","MENGHANTAM TANAH","DI DETIK YANG SAMA"]],
  [31.40,4.18,["SEPULUH DETIK TANPA GRAVITASI","TAK MEMBUANG KITA","KE LUAR ANGKASA"]],
  [35.80,5.12,["YANG MENGHANCURKAN","JUSTRU PENDARATANNYA","JADI, SEANDAINYA","GRAVITASI HILANG?"]],
];
const captionAt=(t:number)=>{for(const [st,dur,ph] of VO){if(t>=st&&t<st+dur){const tot=ph.reduce((a,x)=>a+x.length,0);let acc=st;for(const x of ph){const seg=dur*x.length/tot;if(t<acc+seg)return x;acc+=seg;}return ph[ph.length-1];}}return null;};
const Overlay: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const hud = t < 0.6 ? "SIMULASI \u2022 DETIK 00:00" : t < 21.8 ? `SIMULASI \u2022 DETIK 00:${String(Math.floor((t-0.6)/21.2*10)).padStart(2,"0")}` : t < 31.4 ? "GRAVITASI KEMBALI" : "SIMULASI \u2022 SELESAI";
  const cap = captionAt(t);
  const pill: React.CSSProperties = { background: "rgba(10,18,28,0.72)", color: "#bfefff", borderRadius: 999, padding: "10px 26px", fontFamily: "Arial, sans-serif", fontWeight: 700, letterSpacing: 2 };
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: 54, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ ...pill, fontSize: 34 }}>{hud}</div>
      </div>
      {t < 2.2 && <div style={{ position: "absolute", top: 150, left: 40, right: 40, textAlign: "center", fontFamily: "Arial Black, Arial, sans-serif", fontWeight: 900, fontSize: 76, lineHeight: 1.08, color: "#ffffff", opacity: t<1.7?1:Math.max(0,(2.2-t)/0.5), textShadow: "0 4px 0 #241726, 0 8px 24px rgba(0,0,0,0.45)" }}>
        SEANDAINYA<br />GRAVITASI HILANG
      </div>}
      {cap && <div style={{ position: "absolute", bottom: 210, left: 30, right: 30, display: "flex", justifyContent: "center" }}>
        <div style={{ background: "rgba(8,10,14,0.82)", color: "#fff", borderRadius: 18, padding: "16px 34px", fontFamily: "Arial, sans-serif", fontWeight: 800, fontSize: cap.length>26?40:48, letterSpacing: 1, textAlign:"center" }}>{cap}</div>
      </div>}
      <div style={{ position: "absolute", bottom: 128, left: 0, right: 0, textAlign: "center", fontFamily: "Arial, sans-serif", fontWeight: 700, fontSize: 36, color: "rgba(255,255,255,0.52)", textShadow: "0 2px 6px rgba(0,0,0,0.6)" }}>Seandainya Dunia</div>
    </AbsoluteFill>
  );
};

export const BridgeShort: React.FC = () => {
  const f = useCurrentFrame();
  const kit = useKit();
  if (!kit) return null;
  const flash = f >= FLASH_AT && f < FLASH_AT + 4 ? [1, 0.75, 0.45, 0.2][f - FLASH_AT] : 0;
  return (
    <AbsoluteFill style={{ background: "#cfe3f2" }}>
      {layersAt(f).map((l, i) => <ShotView key={i ? "over" : "base"} id={l.id} kit={kit} alpha={l.alpha} />)}
      {flash > 0 && <AbsoluteFill style={{ background: "#ffffff", opacity: flash }} />}
      <Overlay />
    </AbsoluteFill>
  );
};
