import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

//##################################################
// utils & config
//##################################################

const defaultColor = new THREE.Vector3(0.0, 0.0, 0.0);
const totalSteps = 7;

function generateGradientColor(colorA, colorB, index, opc) {
  const r = Math.round(
    colorA[0] + ((colorB[0] - colorA[0]) * index) / (totalSteps - 1),
  );
  const g = Math.round(
    colorA[1] + ((colorB[1] - colorA[1]) * index) / (totalSteps - 1),
  );
  const b = Math.round(
    colorA[2] + ((colorB[2] - colorA[2]) * index) / (totalSteps - 1),
  );
  return [r * opc, g * opc, b * opc];
}

export function colorToVector3(r, g, b) {
  if (typeof r === "string") {
    const color = new THREE.Color(r);
    return new THREE.Vector3(color.r, color.g, color.b);
  } else if (typeof r === "number") {
    return new THREE.Vector3(r / 255, g / 255, b / 255);
  } else {
    throw new Error("Invalid arguments passed to colorToVector3()");
  }
}

export const EFFECTS_PARAMS = {
  hackian: {
    mouseFollowerEnabled: false,
    mosaicEnabled: true,
    thermalEnabled: true,
    gradientEnabled: true,
    crtEnabled: true,

    uMouseOpacity: { value: 1.0 },
    uRadius: { value: 0.05 },
    uFalloff: { value: 0.07 },
    uUseWhite: { value: 0 },
    mouseSecondOffset: { value: new THREE.Vector2(0, 0) },

    mosaicRes: { value: 20.0 },
    mosaicBlend: { value: 1.0 },

    color1: {
      value: colorToVector3(
        ...generateGradientColor([94, 255, 136], [255, 255, 255], 0,1),
      ),
    },
    color2: {
      value: colorToVector3(
        ...generateGradientColor([94, 255, 136], [255, 255, 255], 1,1),
      ),
    },
    color3: {
      value: colorToVector3(
        ...generateGradientColor([94, 255, 136], [255, 255, 255], 2,.3),
      ),
    },
    color4: {
      value: colorToVector3(
        ...generateGradientColor([94, 255, 136], [255, 255, 255], 3,1),
      ),
    },
    color5: {
      value: colorToVector3(
        ...generateGradientColor([94, 255, 136], [255, 255, 255], 4,1),
      ),
    },
    color6: {
      value: colorToVector3(
        ...generateGradientColor([94, 255, 136], [255, 255, 255], 5,1),
      ),
    },
    color7: {
      value: colorToVector3(
        ...generateGradientColor([94, 255, 136], [255, 255, 255], 6,1),
      ),
    },
    color1b: { value: defaultColor },
    color2b: { value: defaultColor },
    color3b: { value: defaultColor },
    color4b: { value: defaultColor },
    color5b: { value: defaultColor },
    color6b: { value: defaultColor },
    color7b: { value: defaultColor },
    color1c: { value: defaultColor },
    color2c: { value: defaultColor },
    color3c: { value: defaultColor },
    color4c: { value: defaultColor },
    color5c: { value: defaultColor },
    color6c: { value: defaultColor },
    color7c: { value: defaultColor },
    blend1: { value: 0.0 },
    blend2: { value: 0.0 },

    gradientColor: { value: colorToVector3(94, 255, 136) },
    gradientFalloff: { value: 0.75 },

    scanlineSize: { value: 0.4 },
    crtScanlineIntensity: { value: 1.0 },
    backlight: { value: 1.0 },
  },
  infoHubHeader: {
    mouseFollowerEnabled: false,
    mosaicEnabled: true,
    thermalEnabled: true,
    gradientEnabled: true,
    crtEnabled: true,

    uMouseOpacity: { value: 1.0 },
    uRadius: { value: 0.1 },
    uFalloff: { value: 0.12 },
    uUseWhite: { value: 0.0 },
    mouseSecondOffset: { value: new THREE.Vector2(0, 0) },

    mosaicRes: { value: 16.0 },
    mosaicBlend: { value: 1.0 },

    color1: {
      value: colorToVector3(
        ...generateGradientColor([6, 18, 23], [31, 116, 71], 0),
      ),
    },
    color2: {
      value: colorToVector3(
        ...generateGradientColor([6, 18, 23], [31, 116, 71], 1),
      ),
    },
    color3: {
      value: colorToVector3(
        ...generateGradientColor([6, 18, 23], [31, 116, 71], 2),
      ),
    },
    color4: {
      value: colorToVector3(
        ...generateGradientColor([6, 18, 23], [31, 116, 71], 3),
      ),
    },
    color5: {
      value: colorToVector3(
        ...generateGradientColor([6, 18, 23], [31, 116, 71], 4),
      ),
    },
    color6: {
      value: colorToVector3(
        ...generateGradientColor([6, 18, 23], [31, 116, 71], 5),
      ),
    },
    color7: {
      value: colorToVector3(
        ...generateGradientColor([6, 18, 23], [31, 116, 71], 6),
      ),
    },
    color1b: { value: defaultColor },
    color2b: { value: defaultColor },
    color3b: { value: defaultColor },
    color4b: { value: defaultColor },
    color5b: { value: defaultColor },
    color6b: { value: defaultColor },
    color7b: { value: defaultColor },
    color1c: { value: defaultColor },
    color2c: { value: defaultColor },
    color3c: { value: defaultColor },
    color4c: { value: defaultColor },
    color5c: { value: defaultColor },
    color6c: { value: defaultColor },
    color7c: { value: defaultColor },
    blend1: { value: 0.0 },
    blend2: { value: 0.0 },

    gradientColor: { value: defaultColor },
    gradientFalloff: { value: 0.0 },

    scanlineSize: { value: 0.4 },
    crtScanlineIntensity: { value: 1.5 },
    backlight: { value: 1.0 },
  },
  values: {
    mouseFollowerEnabled: true,
    mosaicEnabled: true,
    thermalEnabled: true,
    gradientEnabled: false,
    crtEnabled: true,

    uMouseOpacity: { value: 1.0 },
    uRadius: { value: 0.07 },
    uFalloff: { value: 0.04 },
    uUseWhite: { value: 0 },
    mouseSecondOffset: { value: new THREE.Vector2(0, 0) },

    mosaicRes: { value: 20.0 },
    mosaicBlend: { value: 1.0 },

    color1: {
      value: colorToVector3(
        ...generateGradientColor([94, 255, 136], [255, 255, 255], 0),
      ),
    },
    color2: {
      value: colorToVector3(
        ...generateGradientColor([94, 255, 136], [255, 255, 255], 1),
      ),
    },
    color3: {
      value: colorToVector3(
        ...generateGradientColor([94, 255, 136], [255, 255, 255], 2),
      ),
    },
    color4: {
      value: colorToVector3(
        ...generateGradientColor([94, 255, 136], [255, 255, 255], 3),
      ),
    },
    color5: {
      value: colorToVector3(
        ...generateGradientColor([94, 255, 136], [255, 255, 255], 4),
      ),
    },
    color6: {
      value: colorToVector3(
        ...generateGradientColor([94, 255, 136], [255, 255, 255], 5),
      ),
    },
    color7: {
      value: colorToVector3(
        ...generateGradientColor([94, 255, 136], [255, 255, 255], 6),
      ),
    },
    color1b: { value: defaultColor },
    color2b: { value: defaultColor },
    color3b: { value: defaultColor },
    color4b: { value: defaultColor },
    color5b: { value: defaultColor },
    color6b: { value: defaultColor },
    color7b: { value: defaultColor },
    color1c: { value: defaultColor },
    color2c: { value: defaultColor },
    color3c: { value: defaultColor },
    color4c: { value: defaultColor },
    color5c: { value: defaultColor },
    color6c: { value: defaultColor },
    color7c: { value: defaultColor },
    blend1: { value: 0.0 },
    blend2: { value: 0.0 },

    gradientColor: { value: defaultColor },
    gradientFalloff: { value: 0.75 },

    scanlineSize: { value: 0.4 },
    crtScanlineIntensity: { value: 1.0 },
    backlight: { value: 1.0 },
  },
  darkBackground: {
    mouseFollowerEnabled: true,
    mosaicEnabled: true,
    thermalEnabled: true,
    gradientEnabled: false,
    crtEnabled: true,

    uMouseOpacity: { value: 1.0 },
    uRadius: { value: 0.06 },
    uFalloff: { value: 0.05 },
    uUseWhite: { value: 1 },
    mouseSecondOffset: { value: new THREE.Vector2(0, 0) },

    mosaicRes: { value: 20.0 },
    mosaicBlend: { value: 1.0 },

    color1: {
      value: colorToVector3(
        ...generateGradientColor([6, 18, 23], [81, 219, 119], 0),
      ),
    },
    color2: {
      value: colorToVector3(
        ...generateGradientColor([6, 18, 23], [81, 219, 119], 1),
      ),
    },
    color3: {
      value: colorToVector3(
        ...generateGradientColor([6, 18, 23], [81, 219, 119], 2),
      ),
    },
    color4: {
      value: colorToVector3(
        ...generateGradientColor([6, 18, 23], [81, 219, 119], 3),
      ),
    },
    color5: {
      value: colorToVector3(
        ...generateGradientColor([6, 18, 23], [81, 219, 119], 4),
      ),
    },
    color6: {
      value: colorToVector3(
        ...generateGradientColor([6, 18, 23], [81, 219, 119], 5),
      ),
    },
    color7: {
      value: colorToVector3(
        ...generateGradientColor([6, 18, 23], [81, 219, 119], 6),
      ),
    },
    color1b: { value: defaultColor },
    color2b: { value: defaultColor },
    color3b: { value: defaultColor },
    color4b: { value: defaultColor },
    color5b: { value: defaultColor },
    color6b: { value: defaultColor },
    color7b: { value: defaultColor },
    color1c: { value: defaultColor },
    color2c: { value: defaultColor },
    color3c: { value: defaultColor },
    color4c: { value: defaultColor },
    color5c: { value: defaultColor },
    color6c: { value: defaultColor },
    color7c: { value: defaultColor },
    blend1: { value: 0.0 },
    blend2: { value: 0.0 },

    gradientColor: { value: defaultColor },
    gradientFalloff: { value: 0.0 },

    scanlineSize: { value: 0.4 },
    crtScanlineIntensity: { value: 1.0 },
    backlight: { value: 0.75 },
  },
  articleCard: {
    mouseFollowerEnabled: true,
    mosaicEnabled: true,
    thermalEnabled: true,
    gradientEnabled: false,
    crtEnabled: true,

    uMouseOpacity: { value: 0.0 },
    uRadius: { value: 0.5 },
    uFalloff: { value: 0.9 },
    uUseWhite: { value: 1 },
    mouseSecondOffset: { value: new THREE.Vector2(0, 0) },

    mosaicRes: { value: 5.0 },
    mosaicBlend: { value: 1.0 },

    color1: {
      value: colorToVector3(
        ...generateGradientColor([17, 37, 41], [94, 255, 136], 0),
      ),
    },
    color2: {
      value: colorToVector3(
        ...generateGradientColor([17, 37, 41], [94, 255, 136], 1),
      ),
    },
    color3: {
      value: colorToVector3(
        ...generateGradientColor([17, 37, 41], [94, 255, 136], 2),
      ),
    },
    color4: {
      value: colorToVector3(
        ...generateGradientColor([17, 37, 41], [94, 255, 136], 3),
      ),
    },
    color5: {
      value: colorToVector3(
        ...generateGradientColor([17, 37, 41], [94, 255, 136], 4),
      ),
    },
    color6: {
      value: colorToVector3(
        ...generateGradientColor([17, 37, 41], [94, 255, 136], 5),
      ),
    },
    color7: {
      value: colorToVector3(
        ...generateGradientColor([17, 37, 41], [94, 255, 136], 6),
      ),
    },
    color1b: { value: defaultColor },
    color2b: { value: defaultColor },
    color3b: { value: defaultColor },
    color4b: { value: defaultColor },
    color5b: { value: defaultColor },
    color6b: { value: defaultColor },
    color7b: { value: defaultColor },
    color1c: { value: defaultColor },
    color2c: { value: defaultColor },
    color3c: { value: defaultColor },
    color4c: { value: defaultColor },
    color5c: { value: defaultColor },
    color6c: { value: defaultColor },
    color7c: { value: defaultColor },
    blend1: { value: 0.0 },
    blend2: { value: 0.0 },

    gradientColor: { value: defaultColor },
    gradientFalloff: { value: 0.0 },

    scanlineSize: { value: 0.4 },
    crtScanlineIntensity: { value: 1.0 },
    backlight: { value: 0.85 },
  },
  articleCardLight: {
    mouseFollowerEnabled: true,
    mosaicEnabled: true,
    thermalEnabled: true,
    gradientEnabled: false,
    crtEnabled: true,

    uMouseOpacity: { value: 0.5 },
    uRadius: { value: 0.5 },
    uFalloff: { value: 0.9 },
    uUseWhite: { value: 1 },
    mouseSecondOffset: { value: new THREE.Vector2(0, 0) },

    mosaicRes: { value: 5.0 },
    mosaicBlend: { value: 1.0 },

    color1: {
      value: colorToVector3(
        ...generateGradientColor([205, 228, 231], [163, 192, 200], 0),
      ),
    },
    color2: {
      value: colorToVector3(
        ...generateGradientColor([205, 228, 231], [163, 192, 200], 1),
      ),
    },
    color3: {
      value: colorToVector3(
        ...generateGradientColor([205, 228, 231], [163, 192, 200], 2),
      ),
    },
    color4: {
      value: colorToVector3(
        ...generateGradientColor([205, 228, 231], [163, 192, 200], 3),
      ),
    },
    color5: {
      value: colorToVector3(
        ...generateGradientColor([205, 228, 231], [163, 192, 200], 4),
      ),
    },
    color6: {
      value: colorToVector3(
        ...generateGradientColor([205, 228, 231], [163, 192, 200], 5),
      ),
    },
    color7: {
      value: colorToVector3(
        ...generateGradientColor([205, 228, 231], [163, 192, 200], 6),
      ),
    },
    color1b: { value: defaultColor },
    color2b: { value: defaultColor },
    color3b: { value: defaultColor },
    color4b: { value: defaultColor },
    color5b: { value: defaultColor },
    color6b: { value: defaultColor },
    color7b: { value: defaultColor },
    color1c: { value: defaultColor },
    color2c: { value: defaultColor },
    color3c: { value: defaultColor },
    color4c: { value: defaultColor },
    color5c: { value: defaultColor },
    color6c: { value: defaultColor },
    color7c: { value: defaultColor },
    blend1: { value: 0.0 },
    blend2: { value: 0.0 },

    gradientColor: { value: defaultColor },
    gradientFalloff: { value: 0.0 },

    scanlineSize: { value: 0.4 },
    crtScanlineIntensity: { value: 0.0 },
    backlight: { value: 1.0 },
  },
  preFooter: {},
  preFooterBars2: {},
  footer: {},
  error: {},
  spiral: {
    mouseFollowerEnabled: false,
    mosaicEnabled: true,
    thermalEnabled: true,
    gradientEnabled: true,
    crtEnabled: true,

    uMouseOpacity: { value: 1.0 },
    uRadius: { value: 0.1 },
    uFalloff: { value: 0.12 },
    uUseWhite: { value: 0.0 },
    mouseSecondOffset: { value: new THREE.Vector2(0, 0) },

    mosaicRes: { value: 36.0 },
    mosaicBlend: { value: 1.0 },

    color1: { value: colorToVector3("#0D191C") },
    color2: { value: colorToVector3("#19243C") },
    color3: { value: colorToVector3("#2d2c4a") },
    color4: { value: colorToVector3("#226468") },
    color5: { value: colorToVector3("#67426a") },
    color6: { value: colorToVector3("#957098") },
    color7: { value: colorToVector3("#628f88") },
    color1b: { value: defaultColor },
    color2b: { value: defaultColor },
    color3b: { value: defaultColor },
    color4b: { value: defaultColor },
    color5b: { value: defaultColor },
    color6b: { value: defaultColor },
    color7b: { value: defaultColor },
    color1c: { value: defaultColor },
    color2c: { value: defaultColor },
    color3c: { value: defaultColor },
    color4c: { value: defaultColor },
    color5c: { value: defaultColor },
    color6c: { value: defaultColor },
    color7c: { value: defaultColor },
    blend1: { value: 0.0 },
    blend2: { value: 0.0 },

    gradientColor: { value: defaultColor },
    gradientFalloff: { value: 0.0 },

    scanlineSize: { value: 0.4 },
    crtScanlineIntensity: { value: 1.5 },
    backlight: { value: 0.6 },
  },
  spiralTriggered: {
    mouseFollowerEnabled: false,
    mosaicEnabled: true,
    thermalEnabled: true,
    gradientEnabled: true,
    crtEnabled: true,

    uMouseOpacity: { value: 1.0 },
    uRadius: { value: 0.1 },
    uFalloff: { value: 0.12 },
    uUseWhite: { value: 0.0 },
    mouseSecondOffset: { value: new THREE.Vector2(0, 0) },

    mosaicRes: { value: 20.0 },
    mosaicBlend: { value: 1.0 },

    color1: { value: colorToVector3("#0D191C") },
    color2: { value: colorToVector3("#19243C") },
    color3: { value: colorToVector3("#2d2c4a") },
    color4: { value: colorToVector3("#226468") },
    color5: { value: colorToVector3("#67426a") },
    color6: { value: colorToVector3("#957098") },
    color7: { value: colorToVector3("#628f88") },
    color1b: { value: defaultColor },
    color2b: { value: defaultColor },
    color3b: { value: defaultColor },
    color4b: { value: defaultColor },
    color5b: { value: defaultColor },
    color6b: { value: defaultColor },
    color7b: { value: defaultColor },
    color1c: { value: defaultColor },
    color2c: { value: defaultColor },
    color3c: { value: defaultColor },
    color4c: { value: defaultColor },
    color5c: { value: defaultColor },
    color6c: { value: defaultColor },
    color7c: { value: defaultColor },
    blend1: { value: 0.0 },
    blend2: { value: 0.0 },

    gradientColor: { value: defaultColor },
    gradientFalloff: { value: 0.0 },

    scanlineSize: { value: 0.4 },
    crtScanlineIntensity: { value: 1.5 },
    backlight: { value: 0.5 },
  },
  see: {
    mouseFollowerEnabled: true,
    mosaicEnabled: true,
    thermalEnabled: true,
    gradientEnabled: false,
    crtEnabled: true,

    uMouseOpacity: { value: 1.0 },
    uRadius: { value: 0.1 },
    uFalloff: { value: 0.2 },
    uUseWhite: { value: 1.0 },
    mouseSecondOffset: { value: new THREE.Vector2(0, 0) },

    mosaicRes: { value: 16.0 },
    mosaicBlend: { value: 1.0 },

    color1: { value: colorToVector3(34, 12, 27) },
    color2: { value: colorToVector3(56, 17, 40) },
    color3: { value: colorToVector3(79, 22, 53) },
    color4: { value: colorToVector3(156, 43, 35) },
    color5: { value: colorToVector3(146, 170, 183) },
    color6: { value: colorToVector3(195, 195, 148) },
    color7: { value: colorToVector3(189, 196, 191) },
    blend1: { value: 0.0 },
    blend2: { value: 0.0 },

    gradientColor: { value: defaultColor },
    gradientFalloff: { value: 0.0 },

    scanlineSize: { value: 0.4 },
    crtScanlineIntensity: { value: 1.5 },
    backlight: { value: 0.7 },
  },
  test: {
    mouseFollowerEnabled: true,
    mosaicEnabled: true,
    thermalEnabled: true,
    gradientEnabled: false,
    crtEnabled: true,

    uMouseOpacity: { value: 1.0 },
    uRadius: { value: 0.1 },
    uFalloff: { value: 0.2 },
    uUseWhite: { value: 1.0 },
    mouseSecondOffset: { value: new THREE.Vector2(0, 0) },

    mosaicRes: { value: 16.0 },
    mosaicBlend: { value: 1.0 },

    color1: { value: colorToVector3(16, 10, 22) },
    color2: { value: colorToVector3(28, 17, 38) },
    color3: { value: colorToVector3(47, 29, 64) },
    color4: { value: colorToVector3(205, 140, 219) },
    color5: { value: colorToVector3(250, 228, 255) },
    color6: { value: colorToVector3(255, 142, 0) },
    color7: { value: colorToVector3(255, 22, 0) },
    blend1: { value: 0.0 },
    blend2: { value: 0.0 },

    gradientColor: { value: defaultColor },
    gradientFalloff: { value: 0.0 },

    scanlineSize: { value: 0.4 },
    crtScanlineIntensity: { value: 1.5 },
    backlight: { value: 0.7 },
  },
  act: {
    mouseFollowerEnabled: true,
    mosaicEnabled: true,
    thermalEnabled: true,
    gradientEnabled: false,
    crtEnabled: true,

    uMouseOpacity: { value: 1.0 },
    uRadius: { value: 0.08 },
    uFalloff: { value: 0.18 },
    uUseWhite: { value: 1.0 },
    mouseSecondOffset: { value: new THREE.Vector2(0, 0) },

    mosaicRes: { value: 16.0 },
    mosaicBlend: { value: 1.0 },

    color1: { value: colorToVector3(9, 33, 38) },
    color2: { value: colorToVector3(31, 74, 83) },
    color3: { value: colorToVector3(94, 255, 241) },
    color4: { value: colorToVector3(94, 255, 186) },
    color5: { value: colorToVector3(94, 255, 179) },
    color6: { value: colorToVector3(94, 255, 136) },
    color7: { value: colorToVector3(255, 255, 255) },
    blend1: { value: 0.0 },
    blend2: { value: 0.0 },

    gradientColor: { value: defaultColor },
    gradientFalloff: { value: 0.0 },

    scanlineSize: { value: 0.4 },
    crtScanlineIntensity: { value: 1.5 },
    backlight: { value: 0.7 },
  },
  bars: {},
  waveBars: {},
  keyFeatures: {
    mouseFollowerEnabled: false,
    mosaicEnabled: false,
    thermalEnabled: true,
    gradientEnabled: false,
    crtEnabled: true,

    uMouseOpacity: { value: 1.0 },
    uRadius: { value: 0.05 },
    uFalloff: { value: 0.07 },
    uUseWhite: { value: 0 },
    mouseSecondOffset: { value: new THREE.Vector2(0, 0) },

    mosaicRes: { value: 20.0 },
    mosaicBlend: { value: 1.0 },

    color1: { value: defaultColor },
    color2: { value: defaultColor },
    color3: { value: defaultColor },
    color4: { value: defaultColor },
    color5: { value: defaultColor },
    color6: { value: defaultColor },
    color7: { value: colorToVector3(94, 255, 136) },
    color1b: { value: defaultColor },
    color2b: { value: defaultColor },
    color3b: { value: defaultColor },
    color4b: { value: defaultColor },
    color5b: { value: defaultColor },
    color6b: { value: defaultColor },
    color7b: { value: defaultColor },
    color1c: { value: defaultColor },
    color2c: { value: defaultColor },
    color3c: { value: defaultColor },
    color4c: { value: defaultColor },
    color5c: { value: defaultColor },
    color6c: { value: defaultColor },
    color7c: { value: defaultColor },
    blend1: { value: 0.0 },
    blend2: { value: 0.0 },

    gradientColor: { value: colorToVector3(94, 255, 136) },
    gradientFalloff: { value: 0.75 },

    scanlineSize: { value: 0.4 },
    crtScanlineIntensity: { value: 1.0 },
    backlight: { value: 1.0 },
  },
  bitmap: {
    mouseFollowerEnabled: true,
    mosaicEnabled: true,
    thermalEnabled: true,
    gradientEnabled: false,
    crtEnabled: true,

    uMouseOpacity: { value: 0.5 },
    uRadius: { value: 0.05 },
    uFalloff: { value: 0.1 },
    uUseWhite: { value: 1 },
    mouseSecondOffset: { value: new THREE.Vector2(0, 0) },

    mosaicRes: { value: 48.0 },
    mosaicBlend: { value: 0.25 },

    color1: { value: colorToVector3(6, 18, 23) },
    color2: { value: colorToVector3(27, 47, 51) },
    color3: { value: colorToVector3(58, 96, 99) },
    color4: { value: colorToVector3(152, 254, 184) },
    color5: { value: colorToVector3(250, 228, 255) },
    color6: { value: colorToVector3(94, 255, 136) },
    color7: { value: colorToVector3(94, 255, 136) },
    color1b: { value: defaultColor },
    color2b: { value: defaultColor },
    color3b: { value: defaultColor },
    color4b: { value: defaultColor },
    color5b: { value: defaultColor },
    color6b: { value: defaultColor },
    color7b: { value: defaultColor },
    color1c: { value: defaultColor },
    color2c: { value: defaultColor },
    color3c: { value: defaultColor },
    color4c: { value: defaultColor },
    color5c: { value: defaultColor },
    color6c: { value: defaultColor },
    color7c: { value: defaultColor },
    blend1: { value: 0.0 },
    blend2: { value: 0.0 },

    gradientColor: { value: defaultColor },
    gradientFalloff: { value: 0.0 },

    scanlineSize: { value: 0.4 },
    crtScanlineIntensity: { value: 1.5 },
    backlight: { value: 0.55 },
  },
  useCaseCta: {},
  solutionCta: {},
  solution: {},
  scan: {},
  featuredCards: {},
};

//##################################################
// shaders
//##################################################

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Needle Inspector wala shader (Plane Material ke liye)
const PLANE_FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;
  uniform float time;
  uniform float uAspect;
  uniform vec2 uMouse;
  uniform sampler2D uImageTexture;
  uniform float uImageAspect;
  varying vec2 vUv;

  vec3 sampleImage(vec2 uv) {
    return texture2D(uImageTexture, uv).rgb;
  }

  vec4 getInputColor(vec2 uv) {
    float scale;
    if (uImageAspect > uAspect) {
      scale = uAspect / uImageAspect;
      uv.x = uv.x * scale + (1.0 - scale) * 0.5;
    } else {
      scale = uImageAspect / uAspect;
      uv.y = uv.y * scale + (1.0 - scale) * 0.5;
    }
    vec3 color = sampleImage(uv);
    if (length(color) < 0.01) {
      float grid = step(0.95, max(
        sin(uv.x * 40.0 * uAspect),
        sin(uv.y * 40.0)
      ));
      color = vec3(0.1 + grid * 0.1);
    }
    return vec4(color, 1.0);
  }

  uniform vec2 resolution;
  uniform vec2 iMouse;
  uniform float uRadius;
  uniform float uFalloff;
  uniform float uUseWhite;
  uniform float uMouseOpacity;
  uniform vec2 mouseSecondOffset;

  uniform bool mouseFollowerEnabled;
  uniform bool mosaicEnabled;
  uniform bool thermalEnabled;
  uniform bool gradientEnabled;
  uniform bool crtEnabled;

  uniform float mosaicRes;
  uniform float mosaicBlend;

  uniform vec3 color1, color2, color3, color4, color5, color6, color7;
  uniform vec3 color1b, color2b, color3b, color4b, color5b, color6b, color7b;
  uniform vec3 color1c, color2c, color3c, color4c, color5c, color6c, color7c;
  uniform float blend1, blend2;

  uniform vec3 gradientColor;
  uniform float gradientFalloff;

  uniform float scanlineSize;
  uniform float crtScanlineIntensity;
  uniform float backlight;

  const float highFreqWobbleFreq = 50.0;
  const float highFreqWobbleAmp = 0.05;
  const float highFreqWobbleSpeed = 3.0;

  const float mediumFreqWobbleFreq = 8.0;
  const float mediumFreqWobbleAmp = 0.5;
  const float mediumFreqWobbleSpeed = 1.5;

  const float originalDistortionAmount = 0.025;
  const float wobbleDistortionAmount = 0.004;

  const vec3 grayscale_weights = vec3(0.299, 0.587, 0.114);

  vec2 invResolution;
  float aspectRatio;
  vec2 mouseNormalized;

  vec3 getMosaicColor(float brightness) {
    vec3 color0 = vec3(0.1);
    vec3 color1 = vec3(0.2);
    vec3 color2 = vec3(0.4);
    vec3 color3 = vec3(0.6);
    vec3 color4 = vec3(0.8);
    vec3 color5 = vec3(1.0);

    float t0 = step(0.1, brightness);
    float t1 = step(0.25, brightness);
    float t2 = step(0.45, brightness);
    float t3 = step(0.65, brightness);
    float t4 = step(0.85, brightness);

    vec3 result = mix(color0, color1, t0);
    result = mix(result, color2, t1);
    result = mix(result, color3, t2);
    result = mix(result, color4, t3);
    result = mix(result, color5, t4);

    return result;
  }

  vec3 thermalVision(float heat, vec3 c1, vec3 c2, vec3 c3, vec3 c4, vec3 c5, vec3 c6, vec3 c7) {
    heat = clamp(heat, 0.0, 1.0);

    if (mosaicBlend >= 0.99) {
      vec3 color = c1;
      color = mix(color, c2, step(0.15, heat));
      color = mix(color, c3, step(0.3, heat));
      color = mix(color, c4, step(0.5, heat));
      color = mix(color, c5, step(0.7, heat));
      color = mix(color, c6, step(0.875, heat));
      color = mix(color, c7, step(0.975, heat));
      return color;
    } else {
      vec3 color = c1;
      color = mix(color, c2, smoothstep(0.1, 0.2, heat));
      color = mix(color, c3, smoothstep(0.2, 0.4, heat));
      color = mix(color, c4, smoothstep(0.4, 0.6, heat));
      color = mix(color, c5, smoothstep(0.6, 0.8, heat));
      color = mix(color, c6, smoothstep(0.8, 0.95, heat));
      color = mix(color, c7, smoothstep(0.95, 1.0, heat));
      return color;
    }
  }

  void precompute() {
    invResolution = 1.0 / max(resolution, vec2(1.0));
    aspectRatio = resolution.x * invResolution.y;
    mouseNormalized = (iMouse - 0.5) * vec2(aspectRatio, 1.0);
  }

  vec4 applyMouseFollower(vec2 uv, vec4 baseColor) {
    vec2 centered = (uv - 0.5) * vec2(aspectRatio, 1.0);
    vec2 diff = centered - mouseNormalized;
    float dist = length(diff);

    float falloffRange = uRadius + uFalloff;

    if (dist > falloffRange) {
      vec2 diff2 = centered - (mouseNormalized + mouseSecondOffset);
      float dist2 = length(diff2);

      if (dist2 > falloffRange) return baseColor;

      float mask2 = (1.0 - smoothstep(uRadius - uFalloff, falloffRange, dist2)) * (uMouseOpacity * 0.5);
      vec3 targetColor = mix(baseColor.rgb, (uUseWhite == 1.0 ? vec3(1.0) : vec3(0.0)), mask2);
      return vec4(targetColor, max(baseColor.a, mask2));
    }

    float mask = (1.0 - smoothstep(uRadius - uFalloff, falloffRange, dist)) * uMouseOpacity;

    vec2 diff2 = centered - (mouseNormalized + mouseSecondOffset);
    float dist2 = length(diff2);
    float mask2 = (dist2 <= falloffRange) ? (1.0 - smoothstep(uRadius - uFalloff, falloffRange, dist2)) * (uMouseOpacity * 0.5) : 0.0;

    float combinedMask = clamp(mask + mask2, 0.0, 1.0);

    vec3 targetColor = mix(baseColor.rgb, (uUseWhite == 1.0 ? vec3(1.0) : vec3(0.0)), combinedMask);
    return vec4(targetColor, max(baseColor.a, combinedMask));
  }

  vec4 applyMosaic(vec2 uv, vec4 baseColor) {
    if (mosaicRes <= 0.0 || mosaicBlend <= 0.001)
      return baseColor;

    vec2 gridScale = vec2(mosaicRes * aspectRatio, mosaicRes);
    vec2 sampleUv = (floor(uv * gridScale) + 0.5) / gridScale;

    vec4 sampleColor = getInputColor(sampleUv);
    sampleColor = mouseFollowerEnabled ? applyMouseFollower(sampleUv, sampleColor) : sampleColor;

    float brightness = dot(sampleColor.rgb, grayscale_weights);
    vec3 mosaicColor = getMosaicColor(brightness);

    return mix(baseColor, vec4(mosaicColor, baseColor.a), mosaicBlend);
  }

  vec4 applyThermal(vec2 uv, vec4 baseColor) {
    float heat = dot(baseColor.rgb, grayscale_weights);

    vec3 thermalBase = thermalVision(heat, color1, color2, color3, color4, color5, color6, color7);
    if (blend1 > 0.001)
      thermalBase = mix(thermalBase, thermalVision(heat, color1b, color2b, color3b, color4b, color5b, color6b, color7b), blend1);
    if (blend2 > 0.001)
      thermalBase = mix(thermalBase, thermalVision(heat, color1c, color2c, color3c, color4c, color5c, color6c, color7c), blend2);

    return vec4(thermalBase, baseColor.a);
  }

  vec4 applyGradient(vec2 uv, vec4 baseColor) {
    if (gradientFalloff <= 0.001)
      return baseColor;
    float gradientMask = smoothstep(max(0.0, 1.0 - gradientFalloff), 1.0, 1.0 - uv.y);
    return vec4(mix(baseColor.rgb, gradientColor, gradientMask), baseColor.a);
  }

  vec4 applyAllEffects(vec2 uv, vec4 baseColor) {
    vec4 color = baseColor;

    if (mouseFollowerEnabled && mosaicBlend < 0.99) color = applyMouseFollower(uv, color);
    if (mosaicEnabled) color = applyMosaic(uv, color);
    if (thermalEnabled) color = applyThermal(uv, color);
    if (gradientEnabled) color = applyGradient(uv, color);

    return color;
  }

  vec2 crtScanDistort(vec2 uv) {
    float scan1 = clamp(cos(uv.y * 2.0 + time), 0.0, 1.0);
    float scan2 = clamp(cos(uv.y * 2.0 + time + 4.0) * 10.0, 0.0, 1.0);
    float amount = scan1 * scan2;
    float highFreqWobble = sin(uv.y * highFreqWobbleFreq + time * highFreqWobbleSpeed) * highFreqWobbleAmp;
    float mediumFreqWobble = sin(uv.y * mediumFreqWobbleFreq + time * mediumFreqWobbleSpeed) * mediumFreqWobbleAmp;

    uv.x -= originalDistortionAmount * amount;
    uv.x -= wobbleDistortionAmount * (highFreqWobble + mediumFreqWobble);

    return uv;
  }

  vec2 getEffectsUV(vec2 uv) {
    return crtEnabled ? crtScanDistort(uv) : uv;
  }

  vec4 applyEffectsPipeline(vec2 uv, vec4 baseColor) {
    precompute();
    vec4 finalColor = applyAllEffects(uv, baseColor);

    if (crtEnabled) {
      float px = uv.x * resolution.x;

      float scanlineEffect = sin(px / max(scanlineSize, 0.0001) - time * 5.0) * crtScanlineIntensity;
      scanlineEffect = scanlineEffect * 0.5 + 0.5;
      finalColor.rgb = mix(finalColor.rgb, vec3(scanlineEffect), 0.1);
      finalColor.rgb *= backlight;
    }

    return finalColor;
  }

  void main() {
    vec2 uv = getEffectsUV(vUv);
    // gl_FragColor = applyEffectsPipeline(uv, getInputColor(uv));
    gl_FragColor = texture2D(uImageTexture,vUv);
  }
`;

// Post-Processing Pass wala shader
const POST_FRAGMENT_SHADER = /* glsl */ `
  precision lowp float;

  varying vec2 vUv;
  uniform sampler2D tDiffuse;
  uniform vec2 resolution;
  uniform float time;
  uniform vec2 iMouse;

  uniform float uRadius;
  uniform float uFalloff;
  uniform float uUseWhite;
  uniform float uMouseOpacity;
  uniform vec2 mouseSecondOffset;

  uniform bool mouseFollowerEnabled;
  uniform bool mosaicEnabled;
  uniform bool thermalEnabled;
  uniform bool gradientEnabled;
  uniform bool crtEnabled;

  uniform float mosaicRes;
  uniform float mosaicBlend;

  uniform vec3 color1, color2, color3, color4, color5, color6, color7;
  uniform vec3 color1b, color2b, color3b, color4b, color5b, color6b, color7b;
  uniform vec3 color1c, color2c, color3c, color4c, color5c, color6c, color7c;
  uniform float blend1, blend2;

  uniform vec3 gradientColor;
  uniform float gradientFalloff;

  uniform float scanlineSize;
  uniform float crtScanlineIntensity;
  uniform float backlight;

  const float highFreqWobbleFreq = 50.0;
  const float highFreqWobbleAmp = 0.05;
  const float highFreqWobbleSpeed = 3.0;

  const float mediumFreqWobbleFreq = 8.0;
  const float mediumFreqWobbleAmp = 0.5;
  const float mediumFreqWobbleSpeed = 1.5;

  const float originalDistortionAmount = 0.025;
  const float wobbleDistortionAmount = 0.004;

  const vec3 grayscale_weights = vec3(0.299, 0.587, 0.114);

  vec2 invResolution;
  float aspectRatio;
  vec2 mouseNormalized;

  vec3 getMosaicColor(float brightness) {
    vec3 color0 = vec3(0.1);
    vec3 color1 = vec3(0.2);
    vec3 color2 = vec3(0.4);
    vec3 color3 = vec3(0.6);
    vec3 color4 = vec3(0.8);
    vec3 color5 = vec3(1.0);

    float t0 = step(0.1, brightness);
    float t1 = step(0.25, brightness);
    float t2 = step(0.45, brightness);
    float t3 = step(0.65, brightness);
    float t4 = step(0.85, brightness);

    vec3 result = mix(color0, color1, t0);
    result = mix(result, color2, t1);
    result = mix(result, color3, t2);
    result = mix(result, color4, t3);
    result = mix(result, color5, t4);

    return result;
  }

  vec3 thermalVision(float heat, vec3 c1, vec3 c2, vec3 c3, vec3 c4, vec3 c5, vec3 c6, vec3 c7) {
    heat = clamp(heat, 0.0, 1.0);

    if (mosaicBlend >= 0.99) {
      vec3 color = c1;
      color = mix(color, c2, step(0.15, heat));
      color = mix(color, c3, step(0.3, heat));
      color = mix(color, c4, step(0.5, heat));
      color = mix(color, c5, step(0.7, heat));
      color = mix(color, c6, step(0.875, heat));
      color = mix(color, c7, step(0.975, heat));
      return color;
    } else {
      vec3 color = c1;
      color = mix(color, c2, smoothstep(0.1, 0.2, heat));
      color = mix(color, c3, smoothstep(0.2, 0.4, heat));
      color = mix(color, c4, smoothstep(0.4, 0.6, heat));
      color = mix(color, c5, smoothstep(0.6, 0.8, heat));
      color = mix(color, c6, smoothstep(0.8, 0.95, heat));
      color = mix(color, c7, smoothstep(0.95, 1.0, heat));
      return color;
    }
  }

  void precompute() {
    invResolution = 1.0 / max(resolution, vec2(1.0));
    aspectRatio = resolution.x * invResolution.y;
    mouseNormalized = (iMouse - 0.5) * vec2(aspectRatio, 1.0);
  }

  vec4 applyMouseFollower(vec2 uv, vec4 baseColor) {
    vec2 centered = (uv - 0.5) * vec2(aspectRatio, 1.0);
    vec2 diff = centered - mouseNormalized;
    float dist = length(diff);

    float falloffRange = uRadius + uFalloff;

    if (dist > falloffRange) {
      vec2 diff2 = centered - (mouseNormalized + mouseSecondOffset);
      float dist2 = length(diff2);

      if (dist2 > falloffRange) return baseColor;

      float mask2 = (1.0 - smoothstep(uRadius - uFalloff, falloffRange, dist2)) * (uMouseOpacity * 0.5);
      vec3 targetColor = mix(baseColor.rgb, (uUseWhite == 1.0 ? vec3(1.0) : vec3(0.0)), mask2);
      return vec4(targetColor, max(baseColor.a, mask2));
    }

    float mask = (1.0 - smoothstep(uRadius - uFalloff, falloffRange, dist)) * uMouseOpacity;

    vec2 diff2 = centered - (mouseNormalized + mouseSecondOffset);
    float dist2 = length(diff2);
    float mask2 = (dist2 <= falloffRange) ? (1.0 - smoothstep(uRadius - uFalloff, falloffRange, dist2)) * (uMouseOpacity * 0.5) : 0.0;

    float combinedMask = clamp(mask + mask2, 0.0, 1.0);

    vec3 targetColor = mix(baseColor.rgb, (uUseWhite == 1.0 ? vec3(1.0) : vec3(0.0)), combinedMask);
    return vec4(targetColor, max(baseColor.a, combinedMask));
  }

  vec4 applyMosaic(vec2 uv, vec4 baseColor) {
    if (mosaicRes <= 0.0 || mosaicBlend <= 0.001)
      return baseColor;

    vec2 gridScale = vec2(mosaicRes * aspectRatio, mosaicRes);
    vec2 sampleUv = (floor(uv * gridScale) + 0.5) / gridScale;

    vec4 sampleColor = texture2D(tDiffuse, sampleUv);
    sampleColor = mouseFollowerEnabled ? applyMouseFollower(sampleUv, sampleColor) : sampleColor;

    float brightness = dot(sampleColor.rgb, grayscale_weights);
    vec3 mosaicColor = getMosaicColor(brightness);

    return mix(baseColor, vec4(mosaicColor, baseColor.a), mosaicBlend);
  }

  vec4 applyThermal(vec2 uv, vec4 baseColor) {
    float heat = dot(baseColor.rgb, grayscale_weights);

    vec3 thermalBase = thermalVision(heat, color1, color2, color3, color4, color5, color6, color7);
    if (blend1 > 0.001)
      thermalBase = mix(thermalBase, thermalVision(heat, color1b, color2b, color3b, color4b, color5b, color6b, color7b), blend1);
    if (blend2 > 0.001)
      thermalBase = mix(thermalBase, thermalVision(heat, color1c, color2c, color3c, color4c, color5c, color6c, color7c), blend2);

    return vec4(thermalBase, baseColor.a);
  }

  vec4 applyGradient(vec2 uv, vec4 baseColor) {
    if (gradientFalloff <= 0.001)
      return baseColor;
    float gradientMask = smoothstep(max(0.0, 1.0 - gradientFalloff), 1.0, 1.0 - uv.y);
    return vec4(mix(baseColor.rgb, gradientColor, gradientMask), baseColor.a);
  }

  vec4 applyAllEffects(vec2 uv, vec4 baseColor) {
    vec4 color = baseColor;

    if (mouseFollowerEnabled && mosaicBlend < 0.99) color = applyMouseFollower(uv, color);
    if (mosaicEnabled) color = applyMosaic(uv, color);
    if (thermalEnabled) color = applyThermal(uv, color);
    if (gradientEnabled) color = applyGradient(uv, color);

    return color;
  }

  vec2 crtScanDistort(vec2 uv) {
    float scan1 = clamp(cos(uv.y * 2.0 + time), 0.0, 1.0);
    float scan2 = clamp(cos(uv.y * 2.0 + time + 4.0) * 10.0, 0.0, 1.0);
    float amount = scan1 * scan2;
    float highFreqWobble = sin(uv.y * highFreqWobbleFreq + time * highFreqWobbleSpeed) * highFreqWobbleAmp;
    float mediumFreqWobble = sin(uv.y * mediumFreqWobbleFreq + time * mediumFreqWobbleSpeed) * mediumFreqWobbleAmp;

    uv.x -= originalDistortionAmount * amount;
    uv.x -= wobbleDistortionAmount * (highFreqWobble + mediumFreqWobble);

    return uv;
  }

  vec2 getEffectsUV(vec2 uv) {
    return crtEnabled ? crtScanDistort(uv) : uv;
  }

  vec4 applyEffectsPipeline(vec2 uv, vec4 baseColor) {
    precompute();
    vec4 finalColor = applyAllEffects(uv, baseColor);

    if (crtEnabled) {
      float px = uv.x * resolution.x;

      float scanlineEffect = sin(px / max(scanlineSize, 0.0001) - time * 5.0) * crtScanlineIntensity;
      scanlineEffect = scanlineEffect * 0.5 + 0.5;
      finalColor.rgb = mix(finalColor.rgb, vec3(scanlineEffect), 0.1);
      finalColor.rgb *= backlight;
    }

    return finalColor;
  }

  void main() {
    vec2 uv = getEffectsUV(vUv);
    // gl_FragColor = applyEffectsPipeline(uv, texture2D(tDiffuse, uv));

    vec4 diffuse = texture2D(tDiffuse,uv);

    float intense = dot(diffuse.rgb,grayscale_weights);

    gl_FragColor = vec4(vec3(intense),1.0);
  }
`;

//##################################################
// uniform helpers & setup
//##################################################

const BASE_DEFAULTS = {
  mouseFollowerEnabled: false,
  mosaicEnabled: false,
  thermalEnabled: false,
  gradientEnabled: false,
  crtEnabled: false,
  uMouseOpacity: 1.0,
  uRadius: 0.05,
  uFalloff: 0.07,
  uUseWhite: 0.0,
  mouseSecondOffset: new THREE.Vector2(0, 0),
  mosaicRes: 20.0,
  mosaicBlend: 1.0,
  color1: defaultColor,
  color2: defaultColor,
  color3: defaultColor,
  color4: defaultColor,
  color5: defaultColor,
  color6: defaultColor,
  color7: defaultColor,
  color1b: defaultColor,
  color2b: defaultColor,
  color3b: defaultColor,
  color4b: defaultColor,
  color5b: defaultColor,
  color6b: defaultColor,
  color7b: defaultColor,
  color1c: defaultColor,
  color2c: defaultColor,
  color3c: defaultColor,
  color4c: defaultColor,
  color5c: defaultColor,
  color6c: defaultColor,
  color7c: defaultColor,
  blend1: 0.0,
  blend2: 0.0,
  gradientColor: defaultColor,
  gradientFalloff: 0.0,
  scanlineSize: 0.4,
  crtScanlineIntensity: 1.0,
  backlight: 1.0,
};

function readBool(p, k) {
  return Boolean(p?.[k] ?? BASE_DEFAULTS[k]);
}

function readNum(p, k) {
  const raw = p?.[k]?.value ?? p?.[k] ?? BASE_DEFAULTS[k];
  return Number(raw);
}

function readVec2(p, k) {
  const raw = p?.[k]?.value ?? p?.[k] ?? BASE_DEFAULTS[k];
  return raw instanceof THREE.Vector2
    ? raw.clone()
    : new THREE.Vector2(raw.x ?? 0, raw.y ?? 0);
}

function readVec3(p, k) {
  const raw = p?.[k]?.value ?? p?.[k] ?? BASE_DEFAULTS[k];
  if (raw instanceof THREE.Vector3) return raw.clone();
  if (raw instanceof THREE.Color) return new THREE.Vector3(raw.r, raw.g, raw.b);
  return new THREE.Vector3(raw.x ?? 0, raw.y ?? 0, raw.z ?? 0);
}

function makeUniforms(preset, extra = {}) {
  const u = {
    resolution: { value: new THREE.Vector2(1, 1) },
    time: { value: 0.0 },
    iMouse: { value: new THREE.Vector2(0.5, 0.5) },

    uRadius: { value: readNum(preset, "uRadius") },
    uFalloff: { value: readNum(preset, "uFalloff") },
    uUseWhite: { value: readNum(preset, "uUseWhite") },
    uMouseOpacity: { value: readNum(preset, "uMouseOpacity") },
    mouseSecondOffset: { value: readVec2(preset, "mouseSecondOffset") },

    mouseFollowerEnabled: { value: readBool(preset, "mouseFollowerEnabled") },
    mosaicEnabled: { value: readBool(preset, "mosaicEnabled") },
    thermalEnabled: { value: readBool(preset, "thermalEnabled") },
    gradientEnabled: { value: readBool(preset, "gradientEnabled") },
    crtEnabled: { value: readBool(preset, "crtEnabled") },

    mosaicRes: { value: readNum(preset, "mosaicRes") },
    mosaicBlend: { value: readNum(preset, "mosaicBlend") },

    color1: { value: readVec3(preset, "color1") },
    color2: { value: readVec3(preset, "color2") },
    color3: { value: readVec3(preset, "color3") },
    color4: { value: readVec3(preset, "color4") },
    color5: { value: readVec3(preset, "color5") },
    color6: { value: readVec3(preset, "color6") },
    color7: { value: readVec3(preset, "color7") },

    color1b: { value: readVec3(preset, "color1b") },
    color2b: { value: readVec3(preset, "color2b") },
    color3b: { value: readVec3(preset, "color3b") },
    color4b: { value: readVec3(preset, "color4b") },
    color5b: { value: readVec3(preset, "color5b") },
    color6b: { value: readVec3(preset, "color6b") },
    color7b: { value: readVec3(preset, "color7b") },

    color1c: { value: readVec3(preset, "color1c") },
    color2c: { value: readVec3(preset, "color2c") },
    color3c: { value: readVec3(preset, "color3c") },
    color4c: { value: readVec3(preset, "color4c") },
    color5c: { value: readVec3(preset, "color5c") },
    color6c: { value: readVec3(preset, "color6c") },
    color7c: { value: readVec3(preset, "color7c") },

    blend1: { value: readNum(preset, "blend1") },
    blend2: { value: readNum(preset, "blend2") },

    gradientColor: { value: readVec3(preset, "gradientColor") },
    gradientFalloff: { value: readNum(preset, "gradientFalloff") },

    scanlineSize: { value: readNum(preset, "scanlineSize") },
    crtScanlineIntensity: { value: readNum(preset, "crtScanlineIntensity") },
    backlight: { value: readNum(preset, "backlight") },
  };

  if (extra.isPlane) {
    u.uAspect = { value: 1.0 };
    u.uMouse = { value: new THREE.Vector2(0.5, 0.5) };
    u.uImageTexture = { value: extra.mediaTexture ?? null };
    u.uImageAspect = { value: extra.imageAspect ?? 16 / 9 };
  } else {
    u.tDiffuse = { value: null };
  }

  return u;
}

export function initSceneEffects({
  renderer,
  scene,
  camera,
  canvas,
  mediaTexture,
  geometry,
  imageAspect = 16 / 9,
  planePresetName = "hackian",
  postPresetName = "hackian",
  planeOverrides = {},
  postOverrides = {},
}) {
  const planePreset = {
    ...(EFFECTS_PARAMS[planePresetName] ?? EFFECTS_PARAMS.hackian),
    ...planeOverrides,
  };
  const postPreset = {
    ...(EFFECTS_PARAMS[postPresetName] ?? EFFECTS_PARAMS.hackian),
    ...postOverrides,
  };

  const planeMaterial = new THREE.ShaderMaterial({
    uniforms: makeUniforms(planePreset, {
      isPlane: true,
      mediaTexture,
      imageAspect,
    }),
    vertexShader: VERTEX_SHADER,
    fragmentShader: PLANE_FRAGMENT_SHADER,
  });

  const mesh = new THREE.Mesh(geometry, planeMaterial);
  scene.add(mesh);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));

  const postPass = new ShaderPass({
    uniforms: makeUniforms(postPreset, { isPlane: false }),
    vertexShader: VERTEX_SHADER,
    fragmentShader: POST_FRAGMENT_SHADER,
  });
  composer.addPass(postPass);
  composer.addPass(new OutputPass());

  const mouse = new THREE.Vector2(0.5, 0.5);

  function onPointerMove(e) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouse.x = (e.clientX - rect.left) / rect.width;
    mouse.y = 1.0 - (e.clientY - rect.top) / rect.height;
  }
  canvas.addEventListener("pointermove", onPointerMove);

  function resize() {
    const w = canvas.clientWidth || window.innerWidth || 1;
    const h = canvas.clientHeight || window.innerHeight || 1;
    const dpr = renderer.getPixelRatio();
    const rw = Math.max(1, w * dpr);
    const rh = Math.max(1, h * dpr);
    const aspect = w / Math.max(1, h);

    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);

    composer.setPixelRatio(dpr);
    composer.setSize(w, h);

    planeMaterial.uniforms.resolution.value.set(rw, rh);
    planeMaterial.uniforms.uAspect.value = aspect;
    postPass.uniforms.resolution.value.set(rw, rh);
  }

  window.addEventListener("resize", resize);
  resize();

  function update({ elapsedTime = 0, texture } = {}) {
    if (texture) {
      planeMaterial.uniforms.uImageTexture.value = texture;
    }

    planeMaterial.uniforms.time.value = elapsedTime;
    planeMaterial.uniforms.iMouse.value.copy(mouse);
    planeMaterial.uniforms.uMouse.value.copy(mouse);

    postPass.uniforms.time.value = elapsedTime;
    postPass.uniforms.iMouse.value.copy(mouse);

    // renderer.render(scene,camera)
    composer.render();
  }

  function dispose() {
    window.removeEventListener("resize", resize);
    canvas.removeEventListener("pointermove", onPointerMove);
    planeMaterial.dispose();
    composer.dispose();
  }

  return { mesh, planeMaterial, composer, postPass, update, resize, dispose };
}
