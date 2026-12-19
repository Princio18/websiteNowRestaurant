Ambience video
==============

Included default:
  ambience.mp4    (H.264 / MP4, 1280x720, silent, ~1.9 MB)

Source and licence: see CREDITS.txt. The player is muted and only plays when
visible, and respects reduced-motion and save-data preferences. The poster is
public/images/ambience-poster.jpg (Unsplash).

If you replace the clip:
  - Keep it silent and 10-15 seconds, loopable (the default is 6 seconds).
  - 1280x720 is enough; keep the file around 2-4 MB.
  - Convert with ffmpeg if needed:
      ffmpeg -i source.mp4 -t 15 -an -vf "scale=1280:-2" \
        -c:v libx264 -preset slow -crf 28 -movflags +faststart ambience.mp4

If the file is missing, the page falls back to ambience-poster.jpg and then to
a gradient; no error is shown to the guest. Do not add a .webm source unless
you also add that file, otherwise the browser logs a 404.
