import * as THREE from "three";

const PLANE_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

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
    vec3 c0 = vec3(0.1);
    vec3 c1 = vec3(0.2);
    vec3 c2 = vec3(0.4);
    vec3 c3 = vec3(0.6);
    vec3 c4 = vec3(0.8);
    vec3 c5 = vec3(1.0);

    float t0 = step(0.1, brightness);
    float t1 = step(0.25, brightness);
    float t2 = step(0.45, brightness);
    float t3 = step(0.65, brightness);
    float t4 = step(0.85, brightness);

    vec3 result = mix(c0, c1, t0);
    result = mix(result, c2, t1);
    result = mix(result, c3, t2);
    result = mix(result, c4, t3);
    result = mix(result, c5, t4);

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
    gl_FragColor = applyEffectsPipeline(uv, getInputColor(uv));
  }
`;
