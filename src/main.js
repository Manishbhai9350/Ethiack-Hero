import "./style.css";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { CreateCrtMaterial } from "./effect/crt/crt.material";
import { GetThreeSize } from "./utils/three.utils";
import { createPaletteTexture } from "./utils/color";
import { EFFECTS_PARAMS } from "./config/effect.config";

// --- Canvas & Renderer ---
const canvas = document.querySelector("canvas");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// --- Scene ---
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);
scene.fog = new THREE.FogExp2(0x1a1a2e, 0.035);

// --- Camera ---
const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
camera.position.set(0, 0, 6);

// --- Controls ---
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.target.set(0, 0, 0);

// --- Grid ---
// const grid = new THREE.GridHelper(20, 20, 0x444466, 0x2a2a4a);
// grid.material.transparent = true;
// grid.material.opacity = 0.6;
// scene.add(grid);

// // --- Axes ---
// const axes = new THREE.AxesHelper(3);
// axes.material.transparent = true;
// axes.material.opacity = 0.7;
// scene.add(axes);

const VideoELem = document.createElement("video");
VideoELem.src = "/hackian.mp4";
VideoELem.muted = true;
VideoELem.play();
VideoELem.loop = true;
VideoELem.playbackRate = 0.7;

const mediaTexture = new THREE.VideoTexture(VideoELem);
mediaTexture.minFilter = THREE.LinearFilter;
mediaTexture.magFilter = THREE.LinearFilter;

const { sceneWidth, sceneHeight } = GetThreeSize(camera);

const P = EFFECTS_PARAMS.hackian;

const Palette = createPaletteTexture([
  [P.color1, P.color2, P.color3, P.color4, P.color5, P.color6, P.color7],
  [P.color1b, P.color2b, P.color3b, P.color4b, P.color5b, P.color6b, P.color7b],
  [P.color1c, P.color2c, P.color3c, P.color4c, P.color5c, P.color6c, P.color7c],
]);

Palette.flipY = false;

const crtMat = CreateCrtMaterial({
  mediaTexture,
  pallete: Palette,
});

const FullScreenQuad = new THREE.Mesh(
  new THREE.PlaneGeometry(sceneWidth, sceneHeight),
  crtMat.material,
);

scene.add(FullScreenQuad);

// --- Resize ---
function resize() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false); // false = don't touch canvas CSS
}

window.addEventListener("resize", resize);
resize();

const timer = new THREE.Timer();

let CurrentTime = timer.getElapsed();

// --- Render Loop ---
renderer.setAnimationLoop((r) => {
  timer.update();
  const NewTime = timer.getElapsed();
  const DT = NewTime - CurrentTime;
  CurrentTime = NewTime;

  crtMat.Update(DT);

  renderer.render(scene, camera);
});
