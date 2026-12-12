import * as THREE from "three";

export function DegToRadian(degree = 0) {
  return (degree / 180) * Math.PI;
}
export function RadianToDegree(radian = 0) {
  return (radian / Math.PI) * 180;
}

export function GetThreeSize(camera, targetZ = 0) {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const aspect = width / height;

  const vFovRad = THREE.MathUtils.degToRad(camera.fov);
  const distance = Math.abs(camera.position.z - targetZ);

  const sceneHeight = 2 * Math.tan(vFovRad / 2) * distance;
  const sceneWidth = sceneHeight * aspect;

  return {
    sceneWidth,
    sceneHeight,
  };
}
