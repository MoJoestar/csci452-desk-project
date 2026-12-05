// helpers.js
// Small shared tools used by desk.js and items.js.

import * as THREE from 'three';

// The height of the desk surface. Every item sits on top of this height.
export const DESK_TOP_Y = 2;

// Creates a mesh (a shape + a material) and turns on shadows for it.
// We use this for every object so we never forget to enable shadows.
export function makeMesh(geometry, material) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;     // this object can throw a shadow
  mesh.receiveShadow = true;  // shadows can fall on this object
  return mesh;
}

// Marks a group of meshes as "clickable" and stores information about it.
// interaction.js reads this information when the user clicks or hovers.
export function makeClickable(group, type, name, description) {
  group.userData.clickable = true;
  group.userData.type = type;               // used to decide what happens on click
  group.userData.name = name;               // shown in the info box
  group.userData.description = description; // shown in the info box
  group.userData.colorIndex = 0;            // used for color cycling
}