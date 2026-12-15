import * as THREE from "three";

import vertexShader from "./shaders/vertex.glsl"
import fragmentShader from "./shaders/fragment.glsl"


export function CreateCrtMaterial({
    mediaTexture,
    pallete
}){

    const aspect = innerWidth/innerHeight;



    const uniforms = {
        uTime: { value:0 },
        uMedia: { value:mediaTexture },
        uPallete: { value:pallete },
        uAspect: { value:aspect },
        resolution: { value: [innerWidth,innerHeight] },
        uGrid:{ value: [20,20 * aspect] }
    }

    const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms
    })

    console.log(material.uniforms)


    const update = dt => {
        uniforms.uTime.value += dt;
    }

    return {
        update,
        material
    }

}