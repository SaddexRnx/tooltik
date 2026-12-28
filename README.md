<p align="center"><b>English</b> · <a href="README.ar.md">العربية</a> · <a href="README.fr.md">Français</a></p>

<div align="center">

<img src="docs/logo.svg" width="112" height="112" alt="ToolTik logo">

# ToolTik

<p><b>Get a video ready for TikTok, in your browser. Nothing is uploaded.</b></p>

<p><a href="https://tooltik.sdxrnx.xyz"><b>Open ToolTik</b></a> &nbsp;|&nbsp; <a href="https://t.me/Saddex_x">Telegram</a> &nbsp;|&nbsp; <a href="https://sdxrnx.xyz">My other projects</a></p>

</div>

<p align="center">
  <img src="docs/home.webp" width="100%" alt="The ToolTik home page">
</p>

One thing to be upfront about: this is not guaranteed. TikTok changes its systems often and always applies its own compression on top. ToolTik fixes the file you give it, it does not turn off TikTok's compression. Results vary from video to video.

## Why I made it

I noticed how much detail TikTok was stripping out of my uploads. I can't control what happens after upload, but I can control what goes in.

## How it works

### 1. Convert, only if needed

Videos saved from other apps often use formats TikTok refuses with "couldn't decode": VP9, HEVC, AV1, 10-bit H.264, or xHE-AAC, Opus and MP3 sound, and WebM or MKV files. ToolTik spots these and offers to convert them to H.264 with AAC, on your device. A stream that is already fine is copied, not re-encoded. Videos above 1080p or 60 fps get an optional 1080p version.

### 2. Prepare

The default is a **clean copy**: the index goes first, dates, location and extra tags are removed, and the video and audio bytes stay exactly as they were.

Developer mode also shows three experimental container methods. They are not the default, because people report blurry, private or hidden uploads after using them. The evidence is in [`data/method-evidence.json`](./data/method-evidence.json).

| Method | What it changes in the file |
| --- | --- |
| **Ghost frames** | Declares a much higher number of frames. The extra entries point at one tiny empty frame, so the real picture data stays as it was |
| **Timescale divide** | Declares a lower frame rate (60 fps as 30, 120 fps as 30) while keeping every frame |
| **Edit list signal** | Adds an edit list with a speed marker and a tag |

Each method is checked for eligibility against your specific file (codec, frame rate, existing edit list), and ones that do not apply are skipped with a reason instead of failing.

Before a download is offered, the output goes through four validation gates:

1. Structure, cross-checked against MP4Box.js as an independent parser
2. Media payload, compared byte by byte against the source
3. Full decode through WebCodecs with PSNR and SSIM checks
4. Audio

If any gate fails, there is no download button. No warnings you can ignore, the download simply is not there.

## Quick start

```bash
git clone https://github.com/SaddexRnx/tooltik.git
cd tooltik
npm install
npm run dev
```

Development runs on http://localhost:3000. For production:

```bash
npm run build
npm run start
```

Requires Node 20+ and npm 10+. No backend and no environment variables.

Other scripts:

```bash
npm run lint
npm test                        # 864-check structural suite
npx tsx tests/bench.ts          # benchmarks
node tests/e2e/run.cjs          # browser e2e, needs Playwright (PLAYWRIGHT_PATH) and a server on 127.0.0.1:7789
npx tsx tests/make-fixtures.ts  # regenerate test fixtures
```

## Testing

The rule is simple: no passing evidence, no download.

The 864-check structural suite runs the real browser-targeted library in Node against fixtures, asserts every invariant, cross-checks with MP4Box.js, includes negative fixtures that must fail closed, verifies SHA-256 against FIPS vectors, and checks translation key parity. The browser suite runs the four gates in real WebCodecs, checks downloads and hashes, and instruments the network to confirm zero external requests.

## Layout

```
app/                    Next.js App Router (static, client-rendered)
components/peek/        the cat, the main screen, "what changed"
components/             developer cards, comparison table, toggles
hooks/use-patcher.ts    orchestration and progress
lib/
  i18n/                 en.ts is the source of truth, 8 typed dictionaries
  mp4/                  zero-dependency ISOBMFF parser and transformer
  convert/              optional conversion to H.264 + AAC (Mediabunny, WebCodecs)
  engines/              the four container methods
  methods/              eligibility and method runner
  validate/             the four fail-closed gates
  integrity/            SHA-256 in a Web Worker
  reports/              JSON report schema
tests/                  structural suite, benchmarks, fixtures, e2e
```

Design decisions worth knowing:

- The whole file is never loaded. `scanTopLevel()` reads 16 byte headers and only the metadata box is parsed. Output blobs stream from the original file with `slice()`.
- Preparing never re-encodes, so media bytes stay identical. Only the separate, optional conversion step does.
- The MP4 core has zero dependencies, and the project keeps it that way.
- Eligibility is checked before execution, so unsupported methods are skipped rather than failing.

## Languages

Nine languages: English, Spanish, Portuguese, French, Arabic (full RTL), Hindi, Chinese, Russian, and Japanese. `en.ts` is the source of truth and the build fails if a dictionary is missing a key or has an extra one.

Animations respect `prefers-reduced-motion`. There is also a developer details mode, hidden by default and toggled from the header, that reveals gate timings, hashes, and parser cross-checks.

## Limits

- Conversion needs a browser that can decode the source. HEVC depends on the device's hardware.
- Up to 4 GB.
- Download requires WebCodecs H.264 support, so Chromium browsers are fully supported. Elsewhere the decode gate fails closed.
- Memory use is the metadata box plus a bit of overhead, usually a few dozen MB even for multi-GB files. Hashing runs in 8 MB slices in a worker.

## Troubleshooting

**Preview looks glitchy on desktop.** Usually fine in the mobile app.

**Still compressed after upload.** TikTok always compresses. See the note at the top.

**"Already processed" warning.** Start from your original file, not an output.

**"This browser can't convert this video."** Try the latest Chrome or Edge, or convert it yourself: `ffmpeg -i in.mov -c:v libx264 -c:a aac out.mp4`, or set the codec to H.264 in your editor's export settings.

**Large files are slow.** Work is staged with cooperative yields. Keep the tab focused.

## Contributing

Pull requests are welcome. Run `npm test && npm run build` before opening one, add new strings to all nine dictionaries, keep the MP4 core dependency-free, and never add analytics or server calls.

## Privacy

No video leaves the device. The e2e suite instruments the page and sees zero outbound requests. There are no copyright circumvention features here, and the project is not affiliated with TikTok or ByteDance.

## License

MIT.

## Contact

Found a bug, or want to talk about it? Write to me on **[Telegram: @Saddex_x](https://t.me/Saddex_x)**.

Built by [Saddek Renane](https://github.com/SaddexRnx), a developer from Algeria living in Doha.
