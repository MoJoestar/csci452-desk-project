// lights.js
// Creates the ambient light and the directional light ("sun").
// The lamp's point light is created in items.js because it belongs to the lamp.

import * as THREE from 'three';

// Light settings for day and night
const DAY_AMBIENT = 1.2;
const DAY_SUN = 3.0;
const DAY_SUN_COLOR = 0xFFF2D6;
const DAY_BACKGROUND = 0x9AB8C8;

const NIGHT_AMBIENT = 0.25;
const NIGHT_SUN = 0.4;
const NIGHT_SUN_COLOR = 0x9DB4FF;
const NIGHT_BACKGROUND = 0x0B0F1A;

export function createLights(scene) {
  // AMBIENT LIGHT: lights everything equally, so nothing is fully black.
  // It does not make shadows.
  const ambientLight = new THREE.AmbientLight(0xFFFFFF, DAY_AMBIENT);
  scene.add(ambientLight);

  // DIRECTIONAL LIGHT: like the sun, light comes from one direction.
  const sunLight = new THREE.DirectionalLight(DAY_SUN_COLOR, DAY_SUN);
  sunLight.position.set(6, 10, 6);

  // Turn on shadows for this light
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 2048;   // higher number = sharper shadows
  sunLight.shadow.mapSize.height = 2048;
  sunLight.shadow.bias = -0.0005;         // prevents small shadow glitches

  // The area (a box) in which this light creates shadows
  sunLight.shadow.camera.left = -8;
  sunLight.shadow.camera.right = 8;
  sunLight.shadow.camera.top = 8;
  sunLight.shadow.camera.bottom = -8;
  sunLight.shadow.camera.near = 1;
  sunLight.shadow.camera.far = 30;

  scene.add(sunLight);

  return { ambientLight, sunLight };
}

// Switch the scene to day lighting
export function setDayLighting(lights, scene) {
  lights.ambientLight.intensity = DAY_AMBIENT;
  lights.sunLight.intensity = DAY_SUN;
  lights.sunLight.color.setHex(DAY_SUN_COLOR);
  scene.background.setHex(DAY_BACKGROUND);
}

// Switch the scene to night lighting
export function setNightLighting(lights, scene) {
  lights.ambientLight.intensity = NIGHT_AMBIENT;
  lights.sunLight.intensity = NIGHT_SUN;
  lights.sunLight.color.setHex(NIGHT_SUN_COLOR);
  scene.background.setHex(NIGHT_BACKGROUND);
}