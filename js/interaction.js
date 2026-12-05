// interaction.js
// Handles mouse input: raycasting for clicks and hover, plus the day/night button.

import * as THREE from 'three';
import { SCREEN_ON_COLOR, SCREEN_OFF_COLOR } from './desk.js';
import { LAMP_INTENSITY } from './items.js';
import { setDayLighting, setNightLighting } from './lights.js';

// The colors an object cycles through when clicked
const colorPalette = [0xE63946, 0x06D6A0, 0x118AB2, 0xFFD166, 0x9B5DE5];

export function setupInteraction(camera, renderer, scene, lights, room, items) {

  // A raycaster shoots an invisible line from the camera through the mouse.
  // It tells us which objects that line hits.
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();   // mouse position in "-1 to 1" coordinates

  const infoBox = document.getElementById('info-box');
  const dayNightButton = document.getElementById('day-night-button');

  // These variables remember the current state of things
  let lampIsOn = true;
  let monitorIsOn = true;
  let isNight = false;
  let hoveredObject = null;   // the object the mouse is currently over

  // ---------- Converting the mouse position ----------
  // The screen uses pixels, but the raycaster needs values from -1 to 1.
  function updateMouse(event) {
    const rect = renderer.domElement.getBoundingClientRect();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  // ---------- RAYCASTING ----------
  // Returns the clickable group under the mouse, or null if there is none.
  function getObjectUnderMouse() {
    raycaster.setFromCamera(mouse, camera);

    // "true" means: also check the children inside groups
    const hits = raycaster.intersectObjects(scene.children, true);
    if (hits.length === 0) {
      return null;
    }

    // hits[0] is the closest mesh. It might be one small part (like a key),
    // so we go up through its parents until we find the group marked clickable.
    let object = hits[0].object;
    while (object !== null && object.userData.clickable !== true) {
      object = object.parent;
    }
    return object;   // null if we hit the floor, wall or desk
  }

  // ---------- Actions ----------
  function toggleLamp() {
    lampIsOn = !lampIsOn;
    if (lampIsOn) {
      items.lampLight.intensity = LAMP_INTENSITY;
      items.lampBulb.material.emissive.setHex(0xFFD27F);   // bulb glows
      return 'The lamp is ON.';
    } else {
      items.lampLight.intensity = 0;
      items.lampBulb.material.emissive.setHex(0x000000);   // bulb stops glowing
      return 'The lamp is OFF.';
    }
  }

  function toggleMonitor() {
    monitorIsOn = !monitorIsOn;
    if (monitorIsOn) {
      room.screenMaterial.color.setHex(SCREEN_ON_COLOR);
      return 'The screen is ON.';
    } else {
      room.screenMaterial.color.setHex(SCREEN_OFF_COLOR);
      return 'The screen is OFF.';
    }
  }

  function changeColor(object) {
    // Move to the next color in the palette (and go back to 0 after the last one)
    object.userData.colorIndex = (object.userData.colorIndex + 1) % colorPalette.length;
    object.userData.colorMaterial.color.setHex(colorPalette[object.userData.colorIndex]);
    return 'Color changed!';
  }

  // ---------- Handling a click ----------
  function handleClick(object) {
    if (object === null) {
      infoBox.textContent = 'Click an object to interact with it.';
      return;
    }

    let result = '';
    if (object.userData.type === 'lamp') {
      result = toggleLamp();
    } else if (object.userData.type === 'monitor') {
      result = toggleMonitor();
    } else if (object.userData.type === 'color') {
      result = changeColor(object);
    }

    // Info label: show the object's name and what happened
    infoBox.textContent = object.userData.name + ': ' + result;
  }

  // ---------- Mouse events ----------
  // We use pointerdown + pointerup and measure how far the mouse moved.
  // If it moved a lot, the user was dragging the camera, not clicking.
  let downX = 0;
  let downY = 0;

  renderer.domElement.addEventListener('pointerdown', function (event) {
    downX = event.clientX;
    downY = event.clientY;
  });

  renderer.domElement.addEventListener('pointerup', function (event) {
    const moved = Math.abs(event.clientX - downX) + Math.abs(event.clientY - downY);
    if (moved < 5) {
      updateMouse(event);
      handleClick(getObjectUnderMouse());
    }
  });

  // HOVER HIGHLIGHT: when the mouse moves over an object, make it a bit bigger.
  renderer.domElement.addEventListener('pointermove', function (event) {
    updateMouse(event);
    const found = getObjectUnderMouse();

    if (found === hoveredObject) {
      return;   // nothing changed
    }

    if (hoveredObject !== null) {
      hoveredObject.scale.setScalar(1);       // put the old object back to normal size
    }

    hoveredObject = found;

    if (hoveredObject !== null) {
      hoveredObject.scale.setScalar(1.08);    // make the new object slightly bigger
      renderer.domElement.style.cursor = 'pointer';
      infoBox.textContent = hoveredObject.userData.name + ': ' + hoveredObject.userData.description;
    } else {
      renderer.domElement.style.cursor = 'default';
    }
  });

  // ---------- Day / Night button ----------
  dayNightButton.addEventListener('click', function () {
    isNight = !isNight;
    if (isNight) {
      setNightLighting(lights, scene);
      dayNightButton.textContent = 'Switch to Day';
    } else {
      setDayLighting(lights, scene);
      dayNightButton.textContent = 'Switch to Night';
    }
  });
}