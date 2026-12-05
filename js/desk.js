// desk.js
// Builds the floor, the wall, the desk (with the wood texture) and the monitor.

import * as THREE from 'three';
import { makeMesh, makeClickable, DESK_TOP_Y } from './helpers.js';

// Screen colors (exported so interaction.js can switch between them)
export const SCREEN_ON_COLOR = 0x00ADB5;
export const SCREEN_OFF_COLOR = 0x050505;

export function createRoomAndDesk(scene) {

  // ---------- FLOOR (PlaneGeometry + MeshLambertMaterial) ----------
  const floorGeometry = new THREE.PlaneGeometry(16, 16);
  const floorMaterial = new THREE.MeshLambertMaterial({ color: 0x354F52 });
  const floor = makeMesh(floorGeometry, floorMaterial);
  floor.rotation.x = -Math.PI / 2;  // planes start vertical, so lay it flat
  floor.castShadow = false;         // the floor does not need to throw shadows
  scene.add(floor);

  // ---------- WALL (PlaneGeometry + MeshLambertMaterial) ----------
  const wallGeometry = new THREE.PlaneGeometry(16, 8);
  const wallMaterial = new THREE.MeshLambertMaterial({ color: 0x52796F });
  const wall = makeMesh(wallGeometry, wallMaterial);
  wall.position.set(0, 4, -2.5);    // behind the desk
  wall.castShadow = false;
  scene.add(wall);

  // ---------- WOOD TEXTURE (external image) ----------
  const textureLoader = new THREE.TextureLoader();
  const woodTexture = textureLoader.load('assets/textures/wood.png');
  woodTexture.colorSpace = THREE.SRGBColorSpace;  // makes colors look correct
  woodTexture.wrapS = THREE.RepeatWrapping;       // repeat the image sideways
  woodTexture.wrapT = THREE.RepeatWrapping;
  woodTexture.repeat.set(2, 1);                   // 2 copies across, 1 along

  // ---------- DESK (BoxGeometry + MeshStandardMaterial) ----------
  const deskMaterial = new THREE.MeshStandardMaterial({
    map: woodTexture,   // use the wood image
    roughness: 0.7
  });

  // Desk top: 6 wide, 0.2 thick, 3 deep
  const deskTopGeometry = new THREE.BoxGeometry(6, 0.2, 3);
  const deskTop = makeMesh(deskTopGeometry, deskMaterial);
  deskTop.position.set(0, DESK_TOP_Y - 0.1, 0);  // top surface is at DESK_TOP_Y
  scene.add(deskTop);

  // Four legs. Each row is [x, y, z].
  const legGeometry = new THREE.BoxGeometry(0.2, 1.8, 0.2);
  const legPositions = [
    [-2.8, 0.9, -1.3],
    [ 2.8, 0.9, -1.3],
    [-2.8, 0.9,  1.3],
    [ 2.8, 0.9,  1.3]
  ];
  for (let i = 0; i < legPositions.length; i++) {
    const leg = makeMesh(legGeometry, deskMaterial);
    leg.position.set(legPositions[i][0], legPositions[i][1], legPositions[i][2]);
    scene.add(leg);
  }

  // ---------- MONITOR (a group of meshes) ----------
  // A Group lets us move and click several meshes as one object.
  const monitor = new THREE.Group();
  monitor.position.set(0, DESK_TOP_Y, -0.8);  // sits on the desk, near the back

  const standMaterial = new THREE.MeshLambertMaterial({ color: 0x2B2D31 });
  const frameMaterial = new THREE.MeshLambertMaterial({ color: 0x111418 });

  // Round base (CylinderGeometry)
  const baseGeometry = new THREE.CylinderGeometry(0.5, 0.5, 0.08, 32);
  const base = makeMesh(baseGeometry, standMaterial);
  base.position.set(0, 0.04, 0);
  monitor.add(base);

  // Neck connecting base and screen
  const neckGeometry = new THREE.BoxGeometry(0.2, 0.6, 0.15);
  const neck = makeMesh(neckGeometry, standMaterial);
  neck.position.set(0, 0.38, 0);
  monitor.add(neck);

  // Black frame around the screen
  const frameGeometry = new THREE.BoxGeometry(2.4, 1.4, 0.1);
  const frame = makeMesh(frameGeometry, frameMaterial);
  frame.position.set(0, 1.3, 0);
  monitor.add(frame);

  // The screen itself (MeshBasicMaterial: ignores lights, so it looks "glowing")
  const screenMaterial = new THREE.MeshBasicMaterial({ color: SCREEN_ON_COLOR });
  const screenGeometry = new THREE.PlaneGeometry(2.2, 1.2);
  const screen = makeMesh(screenGeometry, screenMaterial);
  screen.position.set(0, 1.3, 0.051);  // just in front of the frame
  screen.castShadow = false;
  monitor.add(screen);

  // Tell interaction.js this group can be clicked
  makeClickable(monitor, 'monitor', 'Computer Monitor', 'Click to turn the screen on or off.');
  scene.add(monitor);

  // Give the other files access to what they need
  return { monitor, screenMaterial };
}