// main.js
// The starting point: creates the scene, camera, renderer, controls,
// builds everything, and runs the animation loop.

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { DESK_TOP_Y } from './helpers.js';
import { createLights } from './lights.js';
import { createRoomAndDesk } from './desk.js';
import { createDeskItems } from './items.js';
import { createChair } from './chair.js';   // NEW
import { setupInteraction } from './interaction.js';

// ---------- SCENE ----------
// The scene is the "world" that holds all our objects and lights.
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9AB8C8);   // sky color (daytime)

// ---------- CAMERA ----------
// PerspectiveCamera(field of view, aspect ratio, nearest distance, farthest distance)
const camera = new THREE.PerspectiveCamera(
  50,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.set(0, 4.8, 8);   // x, y, z

// ---------- RENDERER ----------
// The renderer draws the scene onto a canvas.
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;                  // turn on shadows (step 1 of 3)
renderer.shadowMap.type = THREE.PCFSoftShadowMap;   // soft shadow edges
document.getElementById('scene-container').appendChild(renderer.domElement);

// ---------- ORBIT CONTROLS ----------
// Lets the user rotate (left drag), pan (right drag) and zoom (scroll).
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 2.6, 0);          // the point the camera looks at
controls.enableDamping = true;           // smooth, gentle movement
controls.minDistance = 3;                // can't zoom closer than this
controls.maxDistance = 14;               // can't zoom further than this
controls.maxPolarAngle = Math.PI / 2 - 0.05;   // can't go under the floor
controls.update();

// ---------- BUILD THE WORLD ----------
const lights = createLights(scene);
const room = createRoomAndDesk(scene);
const items = createDeskItems(scene);
createChair(scene);   // NEW
setupInteraction(camera, renderer, scene, lights, room, items);

// ---------- WINDOW RESIZE ----------
// Keep the picture correct when the window size changes.
window.addEventListener('resize', function () {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ---------- ANIMATION LOOP ----------
// The clock tells us how much time passed, so the speed is the same on every computer.
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);   // ask the browser to call animate() again

  const delta = clock.getDelta();       // seconds since the last frame
  const time = clock.elapsedTime;       // seconds since the start

  // CONTINUOUS ANIMATION: the desk toy spins and floats up and down by itself
  items.deskToy.rotation.y += delta * 1.5;
  items.deskToy.position.y = DESK_TOP_Y + Math.sin(time * 2) * 0.08;

  controls.update();                // needed for smooth camera movement
  renderer.render(scene, camera);   // draw the scene
}

animate();