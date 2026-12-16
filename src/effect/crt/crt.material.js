import * as THREE from "three";

import vertexShader from "./shaders/vertex.glsl";
import fragmentShader from "./shaders/fragment.glsl";
import { EFFECTS_PARAMS } from "../scene.effects";

export function CreateCrtMaterial({ mediaTexture }) {
  const aspect = window.innerWidth / window.innerHeight;
  const hackian = EFFECTS_PARAMS.hackian;

  const uniforms = {
    tDiffuse: { value: mediaTexture ?? null },
    resolution: {
      value: new THREE.Vector2(window.innerWidth, window.innerHeight),
    },
    time: { value: 0 },
    iMouse: { value: new THREE.Vector2(0.5, 0.5) },

    uRadius: hackian.uRadius,
    uFalloff: hackian.uFalloff,
    uUseWhite: hackian.uUseWhite,
    uMouseOpacity: hackian.uMouseOpacity,
    mouseSecondOffset: hackian.mouseSecondOffset,

    mouseFollowerEnabled: { value: false || Boolean(hackian.mouseFollowerEnabled) },
    mosaicEnabled: { value: false || Boolean(hackian.mosaicEnabled) },
    thermalEnabled: { value: false || Boolean(hackian.thermalEnabled) },
    gradientEnabled: { value: false || Boolean(hackian.gradientEnabled) },
    crtEnabled: { value: false || Boolean(hackian.crtEnabled) },

    mosaicRes: hackian.mosaicRes,
    mosaicBlend: hackian.mosaicBlend,

    color1: hackian.color1,
    color2: hackian.color2,
    color3: hackian.color3,
    color4: hackian.color4,
    color5: hackian.color5,
    color6: hackian.color6,
    color7: hackian.color7,

    color1b: hackian.color1b,
    color2b: hackian.color2b,
    color3b: hackian.color3b,
    color4b: hackian.color4b,
    color5b: hackian.color5b,
    color6b: hackian.color6b,
    color7b: hackian.color7b,

    color1c: hackian.color1c,
    color2c: hackian.color2c,
    color3c: hackian.color3c,
    color4c: hackian.color4c,
    color5c: hackian.color5c,
    color6c: hackian.color6c,
    color7c: hackian.color7c,

    blend1: hackian.blend1,
    blend2: hackian.blend2,

    gradientColor: hackian.gradientColor,
    gradientFalloff: hackian.gradientFalloff,

    scanlineSize: hackian.scanlineSize,
    crtScanlineIntensity: hackian.crtScanlineIntensity,
    backlight: hackian.backlight,

    // Extra helpers if your shader uses them
    uAspect: { value: aspect }
  };

  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
  });

  const update = (dt) => {
    uniforms.time.value += dt;
  };

  return {
    update,
    material,
  };
}
