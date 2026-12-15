# MKBHD Studio Tour

Walk through MKBHD's old studio in 3D. Follow four routes across 14 spaces, take a seat at the Waveform table, or look through the camera on Colossus. Each of the 166 stories links a modeled object to the moment it appeared in a video.

**[Enter the studio](https://labs.anaskhan.me/mkbhd-studio/)** · [Watch the 22-second demo](https://cdn.anaskhan.me/mkbhd-studio/demo.mp4)

[![The editing desk in the interactive tour](https://labs.anaskhan.me/mkbhd-studio/preview.png)](https://labs.anaskhan.me/mkbhd-studio/)

## Explore

Drag to turn. Walk with WASD or the touch joystick. Scroll or pinch to zoom, hold Shift to move faster and C to crouch. Select a camera to look through its lens, then press P to save a photo. Try **Move** in the robot camera.

| Key | Action |
| --- | --- |
| T | Choose a guided walk or follow arrows on the floor |
| M | Jump to a room on the floor plan |
| V | Compare the room with its source |
| I | Search the collection, find seats or follow seven clues |
| R | Return to the room's starting view |
| Esc | Leave the current walk or camera |

**Share** copies the camera position, lighting and switch settings into a URL fragment. **Download tour** packages a view as one offline HTML file.

## Run locally

Use Node 24 and a browser with WebGL 2.

```sh
npm ci
npm test
npm run build
npm run dev
```

Open `Studio Tour.html` directly or serve `dist/index.html` on a static host. The public source runs with drawn textures and timestamped links to the original videos. The [Labs edition](https://labs.anaskhan.me/mkbhd-studio/) includes inline reference pictures. Video frames and footage are not bundled in this repository.

To use your own stills, add `stills/<seconds>.webp` using the timestamps in `references.js` and `collection/`. Optional `artwork/` images are `monitorL.jpg`, `monitorR.jpg`, `outside.jpg`, `mac.jpg`, `entrance.jpg` and `balloons.jpg`. Rebuild to embed them.

## How it works

- `studio.js` assembles room modules in local coordinates. `model.js` batches repeated shapes as Three.js instances. `render.js` combines an overhead depth atlas with a screen-space contact pass.
- `layout.js` places the rooms and defines the same obstacles for walking and route planning. `routes.js` searches a 10 cm grid, then removes redundant turns where the path is clear.
- `exhibits.js` uses ray intersections to identify objects and look for camera positions with a clear sightline. `collection/` holds the story, source timestamp and fidelity notes for each object.
- `standalone.js` turns the Vite build into one HTML file. No application server is required.

## Sources and credits

This is unofficial fan art by [Anas Khan](https://anaskhan.me/). The [farewell tour](https://youtu.be/cc5C8hRblBY) takes precedence over earlier shots in [The Studio documentary](https://youtu.be/HZvj8T5_oUE) and [the desk review](https://youtu.be/j2rszuZ-9PY). The footprint follows the stated 7,000 square feet. The proportions, ceiling height, room connections and hidden surfaces are estimates.

The [MKBHD mark](https://commons.wikimedia.org/wiki/File:MKBHD.svg) by Marques Keith Brownlee is used under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The white header adaptation follows the same license. The tour is not an official MKBHD production.
