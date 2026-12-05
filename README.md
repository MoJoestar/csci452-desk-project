# Interactive 3D Desk Setup

CSCI452 Computer Graphics – Fall 2026 – Nile University
Phase 1 Submission

## Team Members
- [Member 1 name] – [ID]
- [Member 2 name] – [ID]
- [Member 3 name] – [ID]
- [Member 4 name] – [ID]

## Project Description
An interactive 3D desk environment built with Three.js (WebGL).
The scene contains a desk with a wood texture, a computer monitor,
a keyboard, a mouse, headphones, a desk lamp and an animated desk toy.
The user can orbit around the scene and click objects to change their
colors or turn them on and off.

## Features
- Orbit camera: rotate, pan and zoom around the desk
- Click the lamp to turn its light on and off
- Click the monitor to turn the screen on and off
- Click the keyboard, mouse, headphones or desk toy to change their color
- Hover over an object to highlight it and see its name
- Info box that describes the object being used
- Day / Night button that changes the lighting of the room
- A desk toy that spins and floats continuously
- Real-time shadows from the sun light and the lamp light

## Technologies and Dependencies
- Three.js version 0.160.0 (loaded automatically from the jsDelivr CDN,
  nothing to install)
- OrbitControls (part of the Three.js add-ons, loaded from the same CDN)
- An internet connection is needed the first time the project is opened
- A modern browser (Chrome, Edge or Firefox)
- A local web server (we use the VS Code "Live Server" extension)

## File Structure
- `index.html` – the main page. Loads Three.js, the CSS, and main.js
- `css/style.css` – styles for the info box and button
- `js/main.js` – creates the scene, camera, renderer, OrbitControls,
  and runs the animation loop
- `js/helpers.js` – shared helper functions (makeMesh, makeClickable)
  and the desk height constant
- `js/lights.js` – ambient and directional lights, shadow settings,
  day and night lighting
- `js/desk.js` – floor, wall, desk (with texture) and monitor
- `js/items.js` – keyboard, mouse, headphones, desk toy and lamp
  (including the lamp's point light)
- `js/interaction.js` – raycasting, click and hover handling,
  day/night button
- `js/chair.js` – builds the wooden chair (same wood texture as the desk)
- `assets/textures/wood.png` – the wood texture used on the desk

## Setup and Run Instructions
1. Download or clone this repository.
2. Install Visual Studio Code (https://code.visualstudio.com).
3. In VS Code, choose File > Open Folder and select the project folder.
4. Open the Extensions tab, search for "Live Server" (by Ritwick Dey)
   and install it.
5. Right-click `index.html` and choose "Open with Live Server".
6. The project opens in your browser.

Note: opening index.html by double-clicking will NOT work, because
browsers block JavaScript modules loaded from local files.

Alternative: open a terminal in the project folder, run
`python -m http.server 8000`, then open http://localhost:8000

## Controls
- Left mouse drag: rotate the camera
- Right mouse drag: pan the camera
- Mouse wheel: zoom in and out
- Click lamp: turn the light on / off
- Click monitor: turn the screen on / off
- Click keyboard, mouse, headphones, desk toy: change color
- Hover over an object: highlight it and show its name
- "Switch to Night / Day" button: change the room lighting

## Assets and Credits
- Wood texture: [write where you found it, e.g. website name or link]
- All code was written by the team.