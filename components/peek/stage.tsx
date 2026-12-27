"use client";

import * as React from "react";
import { Cat, type Pose } from "@/components/peek/cat";
import { SiteHeader } from "@/components/site-header";
import type { PatcherPhase, PatcherResult } from "@/hooks/use-patcher";
import type { ConvertNeed, SourceFacts } from "@/lib/convert/convert";
import type { MediaInfo } from "@/lib/mp4/inspect";
import type { PatchErrorCode } from "@/lib/mp4/boxes";
import type { GateId } from "@/lib/validate/gates";
import { formatDuration, formatFps, formatResolution } from "@/lib/format";
import { useI18n, type TranslationKey } from "@/lib/i18n";
import { shortCodec } from "@/components/peek/what-changed";

/** Shortest time a pose stays up, so tiny files don't flash past the eye. */
const HOLD_MS: Partial<Record<Pose, number>> = { look: 700, work: 1100 };

/** Follows the real step, but never skips the chewing between look and done. */
function usePacedPose(target: Pose): Pose {
  const [shown, setShown] = React.useState<Pose>(target);
  const since = React.useRef(0);
  React.useEffect(() => {
    if (shown === target) return;
    const next = shown === "look" && target === "done" ? "work" : target;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = calm || next === "idle" ? 0 : (HOLD_MS[shown] ?? 0);
    const timer = window.setTimeout(
      () => {
        since.current = performance.now();
        setShown(next);
      },
      Math.max(0, hold - (performance.now() - since.current)),
    );
    return () => window.clearTimeout(timer);
  }, [shown, target]);
  return target === "idle" ? "idle" : shown;
}

const GATE_PERCENT: Record<GateId | "done", number> = {
  structural: 84,
  payload: 90,
  audio: 94,
  decoded: 98,
  done: 100,
};

export interface StageProps {
  phase: PatcherPhase;
  file: File | null;
  info: MediaInfo | null;
  source: SourceFacts | null;
  need: ConvertNeed | null;
  converted: boolean;
  reencoded: { video: boolean; audio: boolean };
  convertFraction: number;
  patchPercent: number;
  validationStage: GateId | "done" | null;
  result: PatcherResult | null;
  errorCode: PatchErrorCode | null;
  /** The video is above 1080p or 60 fps and the user hasn't chosen yet. */
  askSize: boolean;
  /** Developer details are on: the panel below holds the controls. */
  devMode: boolean;
  onFile: (file: File) => void;
  onConvert: () => void;
  onSkip: () => void;
  onKeepSize: () => void;
  onCancel: () => void;
  onReset: () => void;
}

function targetPose(p: StageProps): Pose {
  switch (p.phase) {
    case "idle":
      return "idle";
    case "inspecting":
      return p.converted ? "work" : "look";
    case "convert":
      return "found";
    case "ready":
      if (p.info && !p.info.supported) return "error";
      return p.devMode || p.askSize ? "found" : p.converted ? "work" : "look";
    case "comparison":
      return "found";
    case "done":
      return p.result && p.result.integrity === "verified" && p.result.validation.pass
        ? "done"
        : "error";
    case "error":
      return "error";
    default:
      return "work";
  }
}

function realPercent(p: StageProps): number {
  switch (p.phase) {
    case "converting":
      return p.convertFraction * 78;
    case "inspecting":
    case "ready":
      return p.converted ? 79 : 0;
    case "patching":
      return p.converted ? 79 + p.patchPercent * 0.04 : p.patchPercent * 0.8;
    case "validating":
      return GATE_PERCENT[p.validationStage ?? "structural"];
    case "comparing":
      return 50;
    case "done":
      return 100;
    default:
      return 0;
  }
}

export function Stage(props: StageProps) {
  const { t } = useI18n();
  const { phase, file, info, source, need, result } = props;
  const input = React.useRef<HTMLInputElement>(null);
  const counter = React.useRef<HTMLElement>(null);
  const heading = React.useRef<HTMLHeadingElement>(null);
  const [dragging, setDragging] = React.useState(false);
  const [savedUrl, setSavedUrl] = React.useState<string | null>(null);

  const paced = usePacedPose(targetPose(props));
  const pose: Pose = paced === "idle" && dragging ? "drag" : paced;
  const percent = realPercent(props);
  const canDrop = ["idle", "done", "error", "convert", "ready"].includes(phase);
  const saved = result !== null && savedUrl === result.url;

  // The button that was pressed is gone after a step: keep keyboard and
  // screen-reader users at the new message.
  const lastPose = React.useRef<Pose>("idle");
  React.useEffect(() => {
    const from = lastPose.current;
    lastPose.current = pose;
    if (from === pose || pose === "drag" || from === "drag") return;
    heading.current?.focus({ preventScroll: true });
    if (window.scrollY > window.innerHeight * 0.5) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
    }
  }, [pose]);

  // A video dropped anywhere on the page is taken, never opened by the browser.
  const { onFile } = props;
  React.useEffect(() => {
    const hasFiles = (e: DragEvent) => e.dataTransfer?.types.includes("Files") ?? false;
    const over = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      if (canDrop) setDragging(true);
    };
    const leave = (e: DragEvent) => {
      if (e.relatedTarget === null) setDragging(false);
    };
    const drop = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      setDragging(false);
      const dropped = e.dataTransfer?.files[0];
      if (canDrop && dropped) onFile(dropped);
    };
    window.addEventListener("dragover", over);
    window.addEventListener("dragleave", leave);
    window.addEventListener("drop", drop);
    return () => {
      window.removeEventListener("dragover", over);
      window.removeEventListener("dragleave", leave);
      window.removeEventListener("drop", drop);
    };
  }, [canDrop, onFile]);

  const choose = () => input.current?.click();
  const title = (text: React.ReactNode) => (
    <h1 ref={heading} tabIndex={-1}>
      {text}
    </h1>
  );

  const size = source ? formatResolution(source.width, source.height) : "";
  let body: React.ReactNode = null;

  if (pose === "idle") {
    body = (
      <>
        {title(t("peek.title"))}
        <p>{t("peek.sub")}</p>
        <div className="pk-row">
          <button type="button" className="pk-go" aria-label={t("drop.selectAria")} onClick={choose}>
            {t("peek.choose")}
          </button>
        </div>
        <p className="pk-small">{t("drop.formats")}</p>
      </>
    );
  } else if (pose === "drag") {
    body = title(t("peek.drag"));
  } else if (pose === "look") {
    body = (
      <>
        {title(t("peek.look"))}
        <p className="pk-name">
          <bdi>{file?.name}</bdi>
        </p>
      </>
    );
  } else if (pose === "found" && props.devMode && phase !== "convert") {
    body = (
      <>
        {title(t("peek.dev"))}
        <p className="pk-name">
          <bdi>{file?.name}</bdi>
        </p>
      </>
    );
  } else if (pose === "found") {
    const big = need === null;
    body = (
      <>
        {title(t(big ? "peek.big" : "peek.found"))}
        <p>
          {big
            ? t("peek.big.body", { size, fps: info ? formatFps(info.video.fps) : "" })
            : t("convert.body", { found: need.found })}
        </p>
        {!big && source && Math.min(source.width, source.height) > 1080 && (
          <p>{t("peek.capped")}</p>
        )}
        {source && (
          <dl className="pk-facts">
            <div>
              <dt>{t("peek.picture")}</dt>
              <dd>
                <bdi>{shortCodec(source.video)}</bdi>
              </dd>
            </div>
            {source.audio && (
              <div>
                <dt>{t("peek.sound")}</dt>
                <dd>
                  <bdi>{source.audio}</bdi>
                </dd>
              </div>
            )}
            <div>
              <dt>{t("info.resolution")}</dt>
              <dd>
                <bdi>{size}</bdi>
              </dd>
            </div>
            <div>
              <dt>{t("info.duration")}</dt>
              <dd>
                <bdi>{formatDuration(source.durationSec)}</bdi>
              </dd>
            </div>
          </dl>
        )}
        <div className="pk-row">
          {big ? (
            <>
              <button type="button" className="pk-go" onClick={props.onKeepSize}>
                {t("peek.big.keep")}
              </button>
              <button type="button" className="pk-alt" onClick={props.onConvert}>
                {t("peek.big.shrink")}
              </button>
            </>
          ) : (
            <>
              <button type="button" className="pk-go" onClick={props.onConvert}>
                {t("convert.action")}
              </button>
              {need.optional && (
                <button type="button" className="pk-alt" onClick={props.onSkip}>
                  {t("peek.keep")}
                </button>
              )}
            </>
          )}
          <button type="button" className="pk-alt" onClick={props.onReset}>
            {t("error.retry")}
          </button>
        </div>
      </>
    );
  } else if (pose === "work") {
    const step: TranslationKey =
      phase === "converting"
        ? "peek.work.convert"
        : phase === "validating" || phase === "done" || phase === "inspecting"
          ? "peek.work.check"
          : "peek.work.clean";
    body = (
      <>
        <h1 ref={heading} tabIndex={-1} className="pk-percent">
          <bdi
            ref={counter}
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.floor(percent)}
            aria-label={t(step)}
          />
        </h1>
        <p className="pk-step" aria-live="polite">
          {t(step)}
        </p>
        {phase === "converting" && (
          <>
            <p>{t("convert.keepOpen")}</p>
            <div className="pk-row">
              <button type="button" className="pk-alt pk-alt-first" onClick={props.onCancel}>
                {t("compare.cancel")}
              </button>
            </div>
          </>
        )}
      </>
    );
  } else if (pose === "done" && result && info) {
    const changed = props.reencoded.video || props.reencoded.audio;
    body = (
      <>
        {title(t("peek.done"))}
        <p>
          {props.converted && changed
            ? t("peek.done.converted", {
                size: formatResolution(info.video.width, info.video.height),
                fps: formatFps(info.video.fps),
              })
            : t("peek.done.same")}
        </p>
        {info.alreadyPatched && <p>{t("info.alreadyPatched")}</p>}
        {!props.devMode && (
          <div className="pk-row">
            <a className="pk-go" href={result.url} download={result.fileName} onClick={() => setSavedUrl(result.url)}>
              {saved ? t("peek.saved") : t("action.download")}
            </a>
            <button type="button" className="pk-alt" onClick={props.onReset}>
              {t("peek.again")}
            </button>
          </div>
        )}
      </>
    );
  } else if (pose === "error") {
    const unsupported = phase === "ready";
    const message = result
      ? t(
          !result.validation.pass
            ? "peek.unsafe"
            : result.integrity === "failed"
              ? "result.integrity.failed"
              : "result.integrity.unverified",
        )
      : t(`error.${unsupported ? "unsupported-codec" : (props.errorCode ?? "unknown")}` as TranslationKey, {
          codec: info?.video.codecLabel ?? "",
        });
    body = (
      <>
        {title(t("peek.error"))}
        <p role="alert">{message}</p>
        <div className="pk-row">
          <button type="button" className="pk-go" onClick={props.onReset}>
            {t("error.retry")}
          </button>
        </div>
      </>
    );
  }

  return (
    <div className="pk-stage" data-pose={pose}>
      <SiteHeader />
      <div className="pk-say">
        <div className="pk-enter" key={pose}>
          {body}
        </div>
      </div>
      <Cat pose={pose} file={file} saved={saved} percent={percent} counter={counter} />
      <input
        ref={input}
        type="file"
        tabIndex={-1}
        aria-hidden="true"
        accept="video/mp4,video/quicktime,video/x-m4v,.mp4,.mov,.m4v,video/webm,video/x-matroska,.webm,.mkv"
        className="sr-only"
        onChange={(e) => {
          const picked = e.target.files?.[0];
          if (picked) onFile(picked);
          e.target.value = ""; // allow re-picking the same file
        }}
      />
    </div>
  );
}
