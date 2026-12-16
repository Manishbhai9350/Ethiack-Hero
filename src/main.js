import "./style.css";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GetThreeSize } from "./utils/three.utils";
import { initSceneEffects } from "./effect/scene.effects";
import { CreateCrtMaterial } from "./effect/crt/crt.material";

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

// --- Video Texture ---
const videoElem = document.createElement("video");
videoElem.src = "/hackian.mp4";
videoElem.muted = true;
videoElem.loop = true;
videoElem.playbackRate = 0.7;
videoElem.play().catch(() => {});

const mediaTexture = new THREE.VideoTexture(videoElem);
mediaTexture.minFilter = THREE.LinearFilter;
mediaTexture.magFilter = THREE.LinearFilter;

const { sceneWidth, sceneHeight } = GetThreeSize(camera);

const crtMat = CreateCrtMaterial({
  mediaTexture
})

const Plane = new THREE.Mesh(
  new THREE.PlaneGeometry(sceneWidth,sceneHeight),
  crtMat.material
)

scene.add(Plane)


const timer = new THREE.Timer();

// --- Render Loop ---
renderer.setAnimationLoop(() => {
  timer.update();
  controls.update();

  renderer.render(scene,camera)
});
