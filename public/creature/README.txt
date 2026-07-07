Drop a Lottie animation named butterfly.json in this folder and the site
will automatically use it instead of the built-in vector butterfly - same
flight path, inertia, and landing; playback speed follows travel speed.

Picking one (lottiefiles.com):
- search "butterfly flying loop"
- want: TOP-DOWN view, transparent background, seamless loop
- check the license on the asset page (free ones use the Lottie Simple
  License, fine for commercial use - but verify per asset)
- download as "Lottie JSON", rename to butterfly.json, put it here

Remove the file to return to the built-in butterfly. No code changes
needed either way.

--- 3D render pipeline (preferred) ---
1. Download a rigged/animated butterfly (CC license) from Sketchfab.
2. In Blender: import, camera straight above (top-down), Film > Transparent,
   render the flap loop as PNG frames (12-36 frames covers one full beat).
3. Run: python3 scripts/make_sprite.py path/to/frames
   -> creates butterfly-sprite.webp + sprite.json in this folder.
4. Refresh the site. Detection priority: sprite > lottie json > built-in vector.
5. CC-BY models require credit: add "Butterfly model by <author>" to the
   site footer or privacy page before launch.
