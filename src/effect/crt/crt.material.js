import * as THREE from "three";

import vertexShader from "./shaders/vertex.glsl"
import fragmentShader from "./shaders/fragment.glsl"


export function CreateCrtMaterial({
    mediaTexture,
    pallete
}){


    console.log(pallete)
    const uniforms = {
        uTime: { value:0 },
        uMedia: { value:mediaTexture },
        uPallete: { value:pallete }
    }

    const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms
    })

    console.log(material.uniforms)


    const Update = dt => {
        uniforms.uTime.value += dt;
    }

    return {
        Update,
        material
    }

}