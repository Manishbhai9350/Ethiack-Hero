varying vec2 vUv;

uniform sampler2D uPallete;
uniform sampler2D uMedia;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uGrid;
uniform float uAspect;

const vec3  LUM = vec3(0.299, 0.587, 0.114);
const float PI  = 3.141592653589793;


vec4 ApplyMosaic(vec2 uv, vec4 color){

    vec2 CorrectUV = uv * vec2(uAspect,1.0);

    vec2 GridUV = (floor( uv * uGrid ) + .5) / uGrid;

    vec4 PixelCenter = texture2D(uMedia,GridUV);
    float brightness = dot(PixelCenter.rgb,LUM);

    float cells = 7.0;
    float cellIndex = floor(uv.x * cells);          // 0.0 to 6.0
    float localUvX  = fract(uv.x * cells);          // 0.0 to 1.0 inside each cell

    float activePos = clamp(brightness, 0.0, 1.0) * cells; // 0.0 to 7.0

    // 1.0 if this cell is before/at progress, 0.0 if ahead
    float cellMask = step(cellIndex + 0.001, activePos);

    vec2 PalleteUV = vec2(activePos,.33 * .5);

    // PalleteUV.x = floor(uv.x * 7.0) / 7.0;

    PalleteUV.x = 1.0 - PalleteUV.x;

    vec4 pallete = texture2D(uPallete,PalleteUV);

    return mix(color,vec4(pallete.rgb,color.a),1.0);
    // return vec4(pallete.rgb,color.a);
}

vec4 ApplyEffects(vec2 uv, vec4 color){

    color = ApplyMosaic(uv,color);

    return color;
}


vec2 GetDistortedUV(vec2 uv){

    uv = (uv - .5) * .96 + .5;


    float wave = sin(uv.y * 3.14 - uTime * 1.0) * .007;

    float scan1 = clamp(cos(uv.y * 2.0 + uTime) * 20.0,0.0,1.0);
    float scan2 = clamp(cos(uv.y * 2.0 + uTime + 2.0),0.0,1.0);

    // Scan2 shifts then scan1 gradually unshifts in a circ curve;
    float scan = scan1 * scan2;

    float wave1 = cos(uv.y * 3.14 * 23.0 - uTime * .5) * .05;
    float wave2 = cos(uv.y * 3.14 * 3.0 - uTime * 1.0) * .5;

    uv.x -= (wave1 + wave2) * .01;
    uv.x -= scan * .025;

    return uv;

}
 
void main() {

    vec2 uv = GetDistortedUV(vUv);

    gl_FragColor = ApplyEffects(uv,texture2D(uMedia,uv));
}   