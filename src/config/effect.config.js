import { Vector3, Vector2, Color } from "three";

//##################################################
// utils
//##################################################

const defaultColor = new Vector3(0.0, 0.0, 0.0);
const totalSteps = 7;

function generateGradientColor(colorA, colorB, index) {
  const r = Math.round(
    colorA[0] + ((colorB[0] - colorA[0]) * index) / (totalSteps - 1),
  );
  const g = Math.round(
    colorA[1] + ((colorB[1] - colorA[1]) * index) / (totalSteps - 1),
  );
  const b = Math.round(
    colorA[2] + ((colorB[2] - colorA[2]) * index) / (totalSteps - 1),
  );
  return [r, g, b];
}

export function colorToVector3(r, g, b) {
  if (typeof r === "string") {
    const color = new Color(r);
    return new Vector3(color.r, color.g, color.b);
  } else if (typeof r === "number") {
    return new Vector3(r / 255, g / 255, b / 255);
  } else {
    throw new Error("Invalid arguments passed to colorToVector3()");
  }
}

//##################################################
// params
//##################################################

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
    mouseSecondOffset: { value: new Vector2(0, 0) },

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
    mouseSecondOffset: { value: new Vector2(0, 0) },

    mosaicRes: { value: 16.0 },
    mosaicBlend: { value: 1.0 },

    // palette 1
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
    mouseSecondOffset: { value: new Vector2(0, 0) },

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
    mouseSecondOffset: { value: new Vector2(0, 0) },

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
    mouseSecondOffset: { value: new Vector2(0, 0) },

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
    mouseSecondOffset: { value: new Vector2(0, 0) },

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
    mouseSecondOffset: { value: new Vector2(0, 0) },

    mosaicRes: { value: 36.0 },
    mosaicBlend: { value: 1.0 },

    // palette 1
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
    mouseSecondOffset: { value: new Vector2(0, 0) },

    mosaicRes: { value: 20.0 },
    mosaicBlend: { value: 1.0 },

    // palette 1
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
    mouseSecondOffset: { value: new Vector2(0, 0) },

    mosaicRes: { value: 16.0 },
    mosaicBlend: { value: 1.0 },

    // palette 1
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
    mouseSecondOffset: { value: new Vector2(0, 0) },

    mosaicRes: { value: 16.0 },
    mosaicBlend: { value: 1.0 },

    // palette 1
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
    mouseSecondOffset: { value: new Vector2(0, 0) },

    mosaicRes: { value: 16.0 },
    mosaicBlend: { value: 1.0 },

    // palette 1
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
    mouseSecondOffset: { value: new Vector2(0, 0) },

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
    mouseSecondOffset: { value: new Vector2(0, 0) },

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
  // scan: {
  // 	mouseFollowerEnabled: false,
  // 	mosaicEnabled: false,
  // 	thermalEnabled: false,
  // 	gradientEnabled: false,
  // 	crtEnabled: true,

  // 	uMouseOpacity: { value: 1.0 },
  // 	uRadius: { value: 0.05 },
  // 	uFalloff: { value: 0.07 },
  // 	uUseWhite: { value: 0 },
  // 	mouseSecondOffset: { value: new Vector2(0, 0) },

  // 	mosaicRes: { value: 20.0 },
  // 	mosaicBlend: { value: 1.0 },

  // 	color1: { value: defaultColor },
  // 	color2: { value: defaultColor },
  // 	color3: { value: defaultColor },
  // 	color4: { value: defaultColor },
  // 	color5: { value: defaultColor },
  // 	color6: { value: defaultColor },
  // 	color7: { value: defaultColor },
  // 	color1b: { value: defaultColor },
  // 	color2b: { value: defaultColor },
  // 	color3b: { value: defaultColor },
  // 	color4b: { value: defaultColor },
  // 	color5b: { value: defaultColor },
  // 	color6b: { value: defaultColor },
  // 	color7b: { value: defaultColor },
  // 	color1c: { value: defaultColor },
  // 	color2c: { value: defaultColor },
  // 	color3c: { value: defaultColor },
  // 	color4c: { value: defaultColor },
  // 	color5c: { value: defaultColor },
  // 	color6c: { value: defaultColor },
  // 	color7c: { value: defaultColor },
  // 	blend1: { value: 0.0 },
  // 	blend2: { value: 0.0 },

  // 	gradientColor: { value: colorToVector3(94, 255, 136) },
  // 	gradientFalloff: { value: 0.75 },

  // 	scanlineSize: { value: 0.4 },
  // 	crtScanlineIntensity: { value: 1.0 },
  // 	backlight: { value: 1.0 },
  // },
};
