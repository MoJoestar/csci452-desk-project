// items.js
// Builds the small objects on the desk: keyboard, mouse, headphones, lamp and desk toy.

import * as THREE from 'three';
import { makeMesh, makeClickable, DESK_TOP_Y } from './helpers.js';

// How bright the lamp's light is when switched on
export const LAMP_INTENSITY = 10;

export function createDeskItems(scene) {
  const keyboard = createKeyboard();
  const mouse = createMouse();
  const headphones = createHeadphones();
  const deskToy = createDeskToy();
  const lamp = createLamp();

  scene.add(keyboard);
  scene.add(mouse);
  scene.add(headphones);
  scene.add(deskToy);
  scene.add(lamp.group);

  return {
    keyboard,
    mouse,
    headphones,
    deskToy,
    lampGroup: lamp.group,
    lampLight: lamp.light,
    lampBulb: lamp.bulb
  };
}

// ---------- KEYBOARD (many BoxGeometry) ----------
function createKeyboard() {
  const group = new THREE.Group();
  group.position.set(0, DESK_TOP_Y, 0.6);

  // The flat board under the keys
  const baseMaterial = new THREE.MeshLambertMaterial({ color: 0x222831 });
  const baseGeometry = new THREE.BoxGeometry(2.2, 0.08, 0.9);
  const base = makeMesh(baseGeometry, baseMaterial);
  base.position.set(0, 0.04, 0);
  group.add(base);

  // All keys share ONE material, so changing it recolors every key
  const keyMaterial = new THREE.MeshLambertMaterial({ color: 0x393E46 });
  const keyGeometry = new THREE.BoxGeometry(0.16, 0.05, 0.16);

  // 3 rows of 10 keys
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 10; col++) {
      const key = makeMesh(keyGeometry, keyMaterial);
      key.position.set(-0.9 + col * 0.2, 0.105, -0.25 + row * 0.2);
      group.add(key);
    }
  }

  // Long space bar
  const spaceGeometry = new THREE.BoxGeometry(1.0, 0.05, 0.16);
  const spaceBar = makeMesh(spaceGeometry, keyMaterial);
  spaceBar.position.set(0, 0.105, 0.34);
  group.add(spaceBar);

  makeClickable(group, 'color', 'Keyboard', 'Click to change the key color.');
  group.userData.colorMaterial = keyMaterial;  // the material that will change color
  return group;
}

// ---------- MOUSE (SphereGeometry, squashed) ----------
function createMouse() {
  const group = new THREE.Group();
  group.position.set(1.6, DESK_TOP_Y, 0.6);

  const mouseMaterial = new THREE.MeshPhongMaterial({ color: 0xADB5BD });
  const bodyGeometry = new THREE.SphereGeometry(0.2, 24, 16);
  const body = makeMesh(bodyGeometry, mouseMaterial);
  body.scale.set(0.8, 0.5, 1.3);   // make the ball flat and long like a mouse
  body.position.set(0, 0.1, 0);
  group.add(body);

  makeClickable(group, 'color', 'Mouse', 'Click to change the mouse color.');
  group.userData.colorMaterial = mouseMaterial;
  return group;
}

// ---------- HEADPHONES (TorusGeometry + CylinderGeometry) ----------
function createHeadphones() {
  const group = new THREE.Group();
  group.position.set(-2.0, DESK_TOP_Y, 0.7);

  // One shared material for the whole headphones
  const headphoneMaterial = new THREE.MeshPhongMaterial({ color: 0xE63946, shininess: 80 });

  // Headband: a torus with an angle of 180 degrees (Math.PI) = a half ring
  const bandGeometry = new THREE.TorusGeometry(0.4, 0.05, 12, 32, Math.PI);
  const band = makeMesh(bandGeometry, headphoneMaterial);
  band.position.set(0, 0.2, 0);
  group.add(band);

  // Two ear cups (short cylinders turned on their side)
  const cupGeometry = new THREE.CylinderGeometry(0.2, 0.2, 0.12, 24);

  const leftCup = makeMesh(cupGeometry, headphoneMaterial);
  leftCup.rotation.z = Math.PI / 2;
  leftCup.position.set(-0.42, 0.2, 0);
  group.add(leftCup);

  const rightCup = makeMesh(cupGeometry, headphoneMaterial);
  rightCup.rotation.z = Math.PI / 2;
  rightCup.position.set(0.42, 0.2, 0);
  group.add(rightCup);

  makeClickable(group, 'color', 'Headphones', 'Click to change the headphone color.');
  group.userData.colorMaterial = headphoneMaterial;
  return group;
}

// ---------- DESK TOY: a sphere with a ring (animated in main.js) ----------
function createDeskToy() {
  const group = new THREE.Group();
  group.position.set(-2.3, DESK_TOP_Y, -0.8);

  const sphereMaterial = new THREE.MeshStandardMaterial({ color: 0x06D6A0, metalness: 0.3, roughness: 0.4 });
  const sphereGeometry = new THREE.SphereGeometry(0.22, 24, 16);
  const sphere = makeMesh(sphereGeometry, sphereMaterial);
  sphere.position.set(0, 0.6, 0);
  group.add(sphere);

  const ringMaterial = new THREE.MeshPhongMaterial({ color: 0xFFD166 });
  const ringGeometry = new THREE.TorusGeometry(0.38, 0.04, 12, 40);
  const ring = makeMesh(ringGeometry, ringMaterial);
  ring.position.set(0, 0.6, 0);
  ring.rotation.x = Math.PI / 3;   // tilt the ring
  group.add(ring);

  makeClickable(group, 'color', 'Desk Toy', 'It spins and floats by itself. Click to change its color.');
  group.userData.colorMaterial = sphereMaterial;
  return group;
}

// ---------- DESK LAMP (Cylinder, Box, Sphere + PointLight) ----------
function createLamp() {
  const group = new THREE.Group();
  group.position.set(2.4, DESK_TOP_Y, -0.9);

  const metalMaterial = new THREE.MeshStandardMaterial({ color: 0xCED4DA, metalness: 0.5, roughness: 0.4 });

  // Round base
  const baseGeometry = new THREE.CylinderGeometry(0.35, 0.4, 0.1, 32);
  const base = makeMesh(baseGeometry, metalMaterial);
  base.position.set(0, 0.05, 0);
  group.add(base);

  // Vertical pole
  const poleGeometry = new THREE.CylinderGeometry(0.04, 0.04, 1.4, 16);
  const pole = makeMesh(poleGeometry, metalMaterial);
  pole.position.set(0, 0.8, 0);
  group.add(pole);

  // Arm that reaches toward the middle of the desk
  const armGeometry = new THREE.BoxGeometry(0.7, 0.06, 0.06);
  const arm = makeMesh(armGeometry, metalMaterial);
  arm.position.set(-0.3, 1.5, 0);
  group.add(arm);

  // Lamp shade: a cone-shaped cylinder (narrow top, wide bottom)
  const shadeMaterial = new THREE.MeshPhongMaterial({ color: 0xFFB703 });
  const shadeGeometry = new THREE.CylinderGeometry(0.12, 0.3, 0.4, 32);
  const shade = makeMesh(shadeGeometry, shadeMaterial);
  shade.position.set(-0.6, 1.4, 0);
  group.add(shade);

  // Light bulb. "emissive" makes it glow by itself.
  const bulbMaterial = new THREE.MeshStandardMaterial({
    color: 0xFFF3C4,
    emissive: 0xFFD27F
  });
  const bulbGeometry = new THREE.SphereGeometry(0.13, 16, 16);
  const bulb = makeMesh(bulbGeometry, bulbMaterial);
  bulb.position.set(-0.6, 1.2, 0);
  bulb.castShadow = false;   // the bulb must not block its own light
  group.add(bulb);

  // POINT LIGHT: light that spreads in all directions from one spot.
  const light = new THREE.PointLight(0xFFD9A0, LAMP_INTENSITY, 0, 2);
  light.position.set(-0.6, 1.1, 0);
  light.castShadow = true;
  light.shadow.mapSize.width = 1024;
  light.shadow.mapSize.height = 1024;
  light.shadow.bias = -0.005;
  group.add(light);   // added to the group, so it moves with the lamp

  makeClickable(group, 'lamp', 'Desk Lamp', 'Click to turn the lamp on or off.');
  return { group, light, bulb };
}