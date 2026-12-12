varying vec2 vUv;

uniform sampler2D uPalette;
uniform sampler2D uMedia;
uniform float uTime;

const vec3  LUM = vec3(0.2126, 0.7152, 0.0722);
const float PI  = 3.141592653589793;

vec3 AddPalette(float intensity, vec2 uv) {
    // 7 cols × 3 rows = 21 stops, row-first
    float idx = clamp(intensity, 0.0, 1.0) * 20.0;
    float col = mod(idx, 7.0);
    float row = floor(idx / 7.0);

    vec2 palUV = vec2((col + 0.5) / 7.0, (row + 0.5) / 3.0);
    return texture2D(uPalette, palUV).rgb;
}   

void main() {

    // ─── Video ─────────────────────────────────────────────────
    float wave = sin(vUv.y * PI * 1.5 + uTime * 0.6 + 1.4) * 0.01;
    vec2 videoUV = vUv + vec2(wave, 0.0);

    vec3 videoRGB = texture2D(uMedia, videoUV).rgb;

    // ─── Luminance ─────────────────────────────────────────────
    float intensity = dot(videoRGB, LUM);

    // ─── Output ────────────────────────────────────────────────
    gl_FragColor = vec4(vec3(intensity), 1.0);
    gl_FragColor = vec4(AddPalette(intensity,videoUV), 1.0);
}   