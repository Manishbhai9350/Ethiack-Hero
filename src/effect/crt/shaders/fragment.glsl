varying vec2 vUv;

uniform sampler2D uPalette;
uniform sampler2D uMedia;
uniform float uTime;

const vec3  LUM = vec3(0.2126, 0.7152, 0.0722);
const float PI  = 3.141592653589793;


vec2 GetDistortedUV(vec2 uv){

    uv = (uv - .5) * .8 + .5;


    float wave = sin(uv.y * 3.14 - uTime * 1.0) * .007;

    float scan1 = clamp(cos(uv.y * 2.0 + uTime) * 20.0,0.0,1.0);
    float scan2 = clamp(cos(uv.y * 2.0 + uTime + 2.0),0.0,1.0);

    // Scan2 shifts then scan1 gradually unshifts in a circ curve;
    float scan = scan1 * scan2;


    uv.x += scan * .06;

    return uv;

}
 
void main() {

    vec2 uv = GetDistortedUV(vUv);

    gl_FragColor = texture2D(uMedia,uv);
}   