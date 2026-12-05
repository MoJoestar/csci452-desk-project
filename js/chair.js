// chair.js
// Builds a simple wooden chair (seat, four legs, backrest) using the same wood texture.

import * as THREE from 'three';
import { makeMesh } from './helpers.js';

export function createChair(scene) {

  // ---------- WOOD TEXTURE (same image as the desk) ----------
  // We load wood.png again here so the chair can have its own repeat setting.
  // The browser reuses the downloaded image, so this costs almost nothing.
  const textureLoader = new THREE.TextureLoader();
  const woodTexture = textureLoader.load('assets/textures/wood.png');
  woodTexture.colorSpace = THREE.SRGBColorSpace;
  woodTexture.wrapS = THREE.RepeatWrapping;
  woodTexture.wrapT = THREE.RepeatWrapping;
  woodTexture.repeat.set(1, 1);   // the chair parts are small, so one copy is enough

  const chairMaterial = new THREE.MeshStandardMaterial({
    map: woodTexture,
    roughness: 0.7
  });

  // ---------- CHAIR GROUP ----------
  // All the chair parts go into one group, so we can move the whole chair at once.
  const chair = new THREE.Group();
  chair.position.set(0, 0, 2.5);   // in front of the desk, standing on the floor

  // Seat: 1.4 wide, 0.15 thick, 1.4 deep. Its top surface is at height 1.275.
  const seatGeometry = new THREE.BoxGeometry(1.4, 0.15, 1.4);
  const seat = makeMesh(seatGeometry, chairMaterial);
  seat.position.set(0, 1.2, 0);
  chair.add(seat);

  // Four legs. Each row is [x, z]. They all use the same geometry.
  const legGeometry = new THREE.BoxGeometry(0.15, 1.2, 0.15);
  const legPositions = [
    [-0.6, -0.6],
    [ 0.6, -0.6],
    [-0.6,  0.6],
    [ 0.6,  0.6]
  ];
  for (let i = 0; i < legPositions.length; i++) {
    const leg = makeMesh(legGeometry, chairMaterial);
    leg.position.set(legPositions[i][0], 0.6, legPositions[i][1]);  // y = 0.6 so it touches the floor
    chair.add(leg);
  }

  // Backrest: on the side AWAY from the desk (positive z),
  // so the chair faces the desk.
  const backGeometry = new THREE.BoxGeometry(1.4, 1.2, 0.15);
  const backrest = makeMesh(backGeometry, chairMaterial);
  backrest.position.set(0, 1.875, 0.625);
  chair.add(backrest);

  scene.add(chair);
  return chair;
}