Ambience video
==============

Expected files:

  ambience.webm   (VP9 / WebM)
  ambience.mp4    (H.264 / MP4, fallback)

Requirements:
  - Silent: no audio track. The player is always muted and never autoplays sound.
  - Duration: 10–15 seconds, loopable.
  - Max size: about 4 MB per file (keep both combined close to that budget).
  - Suggested resolution: 1280x720; no need for 4K.

Compress with ffmpeg (two passes from one source clip):

  ffmpeg -i source.mp4 -t 15 -an -vf "scale=1280:-2" -c:v libvpx-vp9 -b:v 0 -crf 34 -row-mt 1 ambience.webm
  ffmpeg -i source.mp4 -t 15 -an -vf "scale=1280:-2" -c:v libx264 -preset slow -crf 28 -movflags +faststart ambience.mp4

If the files are missing, the page falls back to ambience-poster.jpg (from
public/images/) and then to a gradient; no error is shown to the guest.
