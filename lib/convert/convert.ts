/**
 * Compatibility conversion: turns videos TikTok (or this tool) can't take as
 * they are into H.264 + AAC in MP4, on the device. Loaded only when needed.
 *
 * This is separate from the preparation methods, which never re-encode. A
 * stream that is already fine is copied, not re-encoded.
 */

import { PatchError } from "@/lib/mp4/boxes";
import type { MediaInfo } from "@/lib/mp4/inspect";

export interface ConvertNeed {
  /** What the file has now, for the message ("VP9 + xHE-AAC", "WebM"). */
  found: string;
  /** False when the file cannot be prepared without converting first. */
  optional: boolean;
}

/** H.264 profiles that phones and upload sites decode: 8-bit 4:2:0 only. */
const PLAIN_AVC = /Baseline|Main|Extended|High L/;

/** Returns null when the file needs no conversion. */
export function conversionNeed(info: MediaInfo): ConvertNeed | null {
  const parts: string[] = [];
  if (!info.supported || !PLAIN_AVC.test(info.video.codecLabel)) {
    parts.push(info.video.codecLabel);
  }
  if (info.audio && info.audio.codecLabel !== "AAC") parts.push(info.audio.codecLabel);
  return parts.length ? { found: parts.join(" + "), optional: info.supported } : null;
}

/** True for WebM/MKV (EBML header), which only the converter can read. */
export async function isMatroska(file: File): Promise<boolean> {
  const b = new Uint8Array(await file.slice(0, 4).arrayBuffer());
  return b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3;
}

/** What the original looked like, for the "needs converting" and "what changed" views. */
export interface SourceFacts {
  video: string;
  audio: string | null;
  width: number;
  height: number;
  durationSec: number;
  /** Null when the container has no such thing (WebM/MKV). */
  indexAtFront: boolean | null;
  hasTags: boolean;
}

const CODEC_NAMES: Record<string, string> = {
  avc: "H.264", hevc: "H.265", vp8: "VP8", vp9: "VP9", av1: "AV1",
  aac: "AAC", opus: "Opus", vorbis: "Vorbis", mp3: "MP3", flac: "FLAC",
};

/** Reads the facts of a WebM/MKV file, which the MP4 inspector can't open. */
export async function describeMatroska(file: File): Promise<SourceFacts | null> {
  const mb = await import("mediabunny");
  const input = new mb.Input({ formats: mb.ALL_FORMATS, source: new mb.BlobSource(file) });
  try {
    const video = await input.getPrimaryVideoTrack();
    if (!video) return null;
    const audio = await input.getPrimaryAudioTrack();
    const videoCodec = await video.getCodec();
    const audioCodec = audio ? await audio.getCodec() : null;
    const name = (codec: string | null) => (codec ? (CODEC_NAMES[codec] ?? codec.toUpperCase()) : "?");
    return {
      video: name(videoCodec),
      audio: audio ? name(audioCodec) : null,
      width: await video.getDisplayWidth(),
      height: await video.getDisplayHeight(),
      durationSec: await input.computeDuration(),
      indexAtFront: null,
      hasTags: false,
    };
  } catch {
    return null;
  } finally {
    input.dispose();
  }
}

const STANDARD_FPS = [23.976, 24, 25, 29.97, 30, 50, 59.94, 60];

/** Snaps to a standard constant rate; never above 60. */
export function targetFps(fps: number): number {
  if (!(fps > 0)) return 30;
  if (fps > 60) return 60;
  const near = STANDARD_FPS.reduce((a, b) => (Math.abs(b - fps) < Math.abs(a - fps) ? b : a));
  return Math.abs(near - fps) <= 0.6 ? near : Math.round(fps * 100) / 100;
}

/** Caps the short side at 1080, keeps the shape, never enlarges, always even. */
export function targetSize(width: number, height: number): { width: number; height: number } {
  const scale = Math.min(1, 1080 / Math.min(width, height));
  const even = (v: number) => Math.max(2, Math.round((v * scale) / 2) * 2);
  return { width: even(width), height: even(height) };
}

type XheModule = {
  FS: { writeFile(p: string, d: Uint8Array): void; readFile(p: string): Uint8Array };
  ccall(name: string, ret: string, types: string[], args: string[]): number;
};

/** Browsers can't decode xHE-AAC, so a small WebAssembly decoder does it. */
async function decodeXheAac(file: File): Promise<Uint8Array> {
  const url = `${window.location.origin}/xhe-aac/xhe-aac.js`;
  const { default: create } = (await import(/* turbopackIgnore: true */ url)) as {
    default: () => Promise<XheModule>;
  };
  const mod = await create();
  mod.FS.writeFile("in", new Uint8Array(await file.arrayBuffer()));
  if (mod.ccall("decode_to_wav", "number", ["string", "string"], ["in", "out.wav"]) <= 0) {
    throw new PatchError("convert-failed");
  }
  return mod.FS.readFile("out.wav");
}

export async function convertForUpload(
  file: File,
  opts: {
    onProgress?: (fraction: number) => void;
    /** Tells which streams are re-encoded; the others are copied. */
    onPlan?: (plan: { video: boolean; audio: boolean }) => void;
    signal?: AbortSignal;
  } = {},
): Promise<File> {
  const mb = await import("mediabunny");
  const { signal, onProgress } = opts;
  const openInput = (source: InstanceType<typeof mb.Source>) =>
    new mb.Input({ formats: mb.ALL_FORMATS, source });
  const input = openInput(new mb.BlobSource(file));
  try {
    const video = await input.getPrimaryVideoTrack();
    if (!video) throw new PatchError("no-video");
    const audio = await input.getPrimaryAudioTrack();

    if (!(await mb.canEncodeAudio("aac"))) {
      const { registerAacEncoder } = await import("@mediabunny/aac-encoder");
      registerAacEncoder();
    }

    const stats = await video.computePacketStats(300);
    const fps = stats.averagePacketRate;
    const width = await video.getDisplayWidth();
    const height = await video.getDisplayHeight();
    const size = targetSize(width, height);
    const rate = targetFps(fps);
    const videoCodec = (await video.getCodecParameterString()) ?? "";
    const copyVideo =
      /^avc[13]\.(42|4d|58|64)/i.test(videoCodec) &&
      Math.min(width, height) <= 1080 &&
      fps <= 61;
    if (!copyVideo && !(await video.canDecode())) throw new PatchError("convert-unavailable");

    const audioCodec = audio ? ((await audio.getCodecParameterString()) ?? "") : "";
    const xhe = audioCodec === "mp4a.40.42";
    const copyAudio = audioCodec === "mp4a.40.2";
    opts.onPlan?.({ video: !copyVideo, audio: audio !== null && !copyAudio });

    // Roughly 12 Mbps for 1080p30 and 18 Mbps for 1080p60: enough detail for
    // TikTok to work from without an oversized upload.
    const pixels = (size.width * size.height) / (1920 * 1080);
    const bitrate = Math.round(Math.max(3e6, pixels * (rate > 31 ? 18e6 : 12e6)));

    const run = async (
      source: typeof input,
      which: "both" | "video" | "audio",
      from: number,
      to: number,
    ) => {
      const target = new mb.BufferTarget();
      const conversion = await mb.Conversion.init({
        input: source,
        output: new mb.Output({ format: new mb.Mp4OutputFormat({ fastStart: "in-memory" }), target }),
        tracks: "primary",
        tags: {},
        video:
          which === "audio"
            ? { discard: true }
            : copyVideo
              ? {}
              : {
                  codec: "avc",
                  ...size,
                  fit: "fill",
                  frameRate: rate,
                  bitrate,
                  keyFrameInterval: 2,
                  forceTranscode: true,
                  allowTransformationMetadata: false,
                },
        audio:
          which === "video"
            ? { discard: true }
            : copyAudio && which === "both"
              ? {}
              : { codec: "aac", numberOfChannels: 2, sampleRate: 48000, bitrate: 192e3, forceTranscode: true },
      });
      // Never drop a track silently: a video without its sound is a failure.
      const lost = conversion.discardedTracks.some((d) => d.reason !== "discarded_by_user");
      if (!conversion.isValid || lost) throw new PatchError("convert-unavailable");
      conversion.onProgress = (p) => onProgress?.(from + p * (to - from));
      const cancel = () => void conversion.cancel();
      if (signal?.aborted) throw new PatchError("cancelled");
      signal?.addEventListener("abort", cancel, { once: true });
      try {
        await conversion.execute();
      } finally {
        signal?.removeEventListener("abort", cancel);
      }
      if (!target.buffer) throw new PatchError("convert-failed");
      return target.buffer;
    };

    let bytes: ArrayBuffer;
    if (!xhe) {
      bytes = await run(input, "both", 0, 1);
    } else {
      const wav = await decodeXheAac(file);
      const videoOnly = await run(input, "video", 0, 0.9);
      const wavInput = openInput(new mb.BufferSource(wav));
      const audioOnly = await run(wavInput, "audio", 0.9, 0.98);
      wavInput.dispose();
      bytes = await join(mb, videoOnly, audioOnly);
    }
    onProgress?.(1);
    return new File([bytes], file.name.replace(/\.[^.]+$/, "") + ".mp4", { type: "video/mp4" });
  } catch (err) {
    if (signal?.aborted) throw new PatchError("cancelled");
    if (err instanceof PatchError) throw err;
    throw new PatchError("convert-failed", String(err));
  } finally {
    input.dispose();
  }
}

/** Puts the video of one MP4 and the audio of another into a single file. */
async function join(
  mb: typeof import("mediabunny"),
  videoFile: ArrayBuffer,
  audioFile: ArrayBuffer,
): Promise<ArrayBuffer> {
  const open = (b: ArrayBuffer) =>
    new mb.Input({ formats: mb.ALL_FORMATS, source: new mb.BufferSource(b) });
  const vIn = open(videoFile);
  const aIn = open(audioFile);
  const v = await vIn.getPrimaryVideoTrack();
  const a = await aIn.getPrimaryAudioTrack();
  if (!v || !a) throw new PatchError("convert-failed");
  const target = new mb.BufferTarget();
  const output = new mb.Output({ format: new mb.Mp4OutputFormat({ fastStart: "in-memory" }), target });
  const vOut = new mb.EncodedVideoPacketSource("avc");
  const aOut = new mb.EncodedAudioPacketSource("aac");
  output.addVideoTrack(vOut);
  output.addAudioTrack(aOut);
  await output.start();
  const vMeta = { decoderConfig: (await v.getDecoderConfig()) ?? undefined };
  const aMeta = { decoderConfig: (await a.getDecoderConfig()) ?? undefined };
  // Written side by side so sound and picture are interleaved in the file.
  await Promise.all([
    (async () => {
      for await (const p of new mb.EncodedPacketSink(v).packets()) await vOut.add(p, vMeta);
      vOut.close();
    })(),
    (async () => {
      for await (const p of new mb.EncodedPacketSink(a).packets()) await aOut.add(p, aMeta);
      aOut.close();
    })(),
  ]);
  await output.finalize();
  vIn.dispose();
  aIn.dispose();
  if (!target.buffer) throw new PatchError("convert-failed");
  return target.buffer;
}
