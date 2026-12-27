# Changelog

## 27 December 2026

ToolTik was run in a real browser with 13 kinds of video, and every output was checked with ffmpeg.

### Fixed

- **Damaged sound in fragmented videos.** For files saved in fragments (some screen recorders and downloads), the output's audio pointed at the picture data, and the checks still said "verified". Fixed, with a test that compares the bytes to the source.
- **A borrowed ID in every file.** Each output, "clean" ones included, carried a signature copied from another service. Nothing is written any more.
- **MP3 and xHE-AAC sound shown as AAC.** The real format is now read from the file.
- Card titles no longer hide under the header after a step changes.

### Changed

- **The clean copy is the default.** It was ghost frames, which has reports of blurry, private and hidden uploads. The three experimental methods moved to developer mode, with a warning.
- The texts no longer promise higher quality, in all nine languages.
- The upload guide now covers high-quality uploads and not editing inside TikTok.

### New

- **Convert on this device.** VP9, HEVC, AV1, 10-bit H.264, xHE-AAC, Opus, MP3, WebM and MKV become H.264 + AAC in MP4, with progress and cancel.
- An optional 1080p version for videos above 1080p or 60 fps.
