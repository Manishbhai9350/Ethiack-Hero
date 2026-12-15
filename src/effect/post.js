import * as THREE from "three";

export function createCrtPostPass(params) {
  const CrtShader = {
    uniforms: {
      tDiffuse: { value: null },
      time: { value: 0 },
      resolution: { value: new THREE.Vector2(1, 1) },
      crtEnabled: { value: params.crtEnabled ?? true },
      scanlineSize: { value: params.scanlineSize ?? 2.0 },
      crtScanlineIntensity: { value: params.crtScanlineIntensity ?? 1.0 },
      backlight: { value: params.backlight ?? 1.0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      precision mediump float;
      varying vec2 vUv;
      uniform sampler2D tDiffuse;
      uniform float time;
      uniform vec2 resolution;
      uniform bool crtEnabled;
      uniform float scanlineSize;
      uniform float crtScanlineIntensity;
      uniform float backlight;

      vec2 distortUV(vec2 uv) {
        float scan1 = clamp(cos(uv.y * 2.0 + time), 0.0, 1.0);
        float scan2 = clamp(cos(uv.y * 2.0 + time + 4.0) * 10.0, 0.0, 1.0);
        float tear = scan1 * scan2;
        float wobble = sin(uv.y * 50.0 + time * 3.0) * 0.05 + sin(uv.y * 8.0 + time * 1.5) * 0.5;
        uv.x -= 0.025 * tear + 0.004 * wobble;
        return uv;
      }

      void main() {
        vec2 uv = crtEnabled ? distortUV(vUv) : vUv;
        vec4 col = texture2D(tDiffuse, uv);

        if (crtEnabled) {
          float lineCoord = uv.y * resolution.y;
          float wave = sin(lineCoord / max(scanlineSize, 0.001) - time * 5.0) * 0.5 + 0.5;
          float stripe = mix(1.0, wave, clamp(crtScanlineIntensity * 0.15, 0.0, 0.5));
          col.rgb = col.rgb * stripe * backlight;
        }

        gl_FragColor = col;
      }
    `,
  };

  return new ShaderPass(CrtShader);
}
