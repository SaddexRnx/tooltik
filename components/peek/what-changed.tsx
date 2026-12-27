"use client";

import * as React from "react";
import type { CSSProperties } from "react";
import type { SourceFacts } from "@/lib/convert/convert";
import type { MediaInfo } from "@/lib/mp4/inspect";
import type { PatcherResult } from "@/hooks/use-patcher";
import { useI18n } from "@/lib/i18n";
import { formatResolution } from "@/lib/format";

/** "H.264 High L4.0" and "H.265 (HEVC)" are too much detail for this view. */
export function shortCodec(label: string): string {
  return label.replace(/\s*\(.*$/, "").replace(/\s+(Constrained|Baseline|Main|High|Extended|Rext).*$/i, "");
}

type Block = "index" | "picture" | "sound" | "tags";

/** Lays blocks out in file order; the picture takes what the others leave. */
function layout(order: Block[]): Partial<Record<Block, CSSProperties>> {
  const size: Record<Block, number> = { index: 9, sound: 15, tags: 21, picture: 0 };
  size.picture = 100 - order.reduce((sum, block) => sum + size[block], 0);
  const placed: Partial<Record<Block, CSSProperties>> = {};
  let at = 0;
  for (const block of order) {
    placed[block] = { "--at": `${at}%`, "--size": `${size[block]}%` } as CSSProperties;
    at += size[block];
  }
  return placed;
}

export function WhatChanged({
  source,
  info,
  result,
  reencoded,
}: {
  source: SourceFacts;
  info: MediaInfo;
  result: PatcherResult;
  reencoded: { video: boolean; audio: boolean };
}) {
  const { t } = useI18n();
  const [side, setSide] = React.useState<"before" | "after">("before");
  const root = React.useRef<HTMLElement>(null);

  // The blocks move the first time the section is really on screen.
  React.useEffect(() => {
    const node = root.current;
    if (!node) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSide("after");
        seen.disconnect();
      },
      { rootMargin: "0px 0px -40% 0px" },
    );
    seen.observe(node);
    return () => seen.disconnect();
  }, []);

  const indexMoves = source.indexAtFront !== true;
  const sound: Block[] = source.audio ? ["sound"] : [];
  const tags: Block[] = source.hasTags ? ["tags"] : [];
  const before = layout(
    indexMoves ? ["picture", ...sound, ...tags, "index"] : ["index", "picture", ...sound, ...tags],
  );
  const after = layout(["index", "picture", ...sound]);
  const now = side === "before" ? before : { ...before, ...after };

  const to = shortCodec(info.video.codecLabel);
  // Same family on both sides (10-bit to 8-bit H.264): show the profile too.
  const from = shortCodec(source.video) === to ? source.video : shortCodec(source.video);
  const resized =
    Math.min(source.width, source.height) !== Math.min(info.video.width, info.video.height);
  const picture = !reencoded.video
    ? t("peek.same")
    : resized
      ? t("peek.now", {
          from: `${from} ${formatResolution(source.width, source.height)}`,
          to: `${to} ${formatResolution(info.video.width, info.video.height)}`,
        })
      : t("peek.now", { from, to });

  return (
    <section ref={root} className="pk-changed" aria-labelledby="pk-changed-title">
      <div className="pk-changed-head">
        <h2 id="pk-changed-title">{t("peek.changed")}</h2>
        {(indexMoves || source.hasTags) && (
          <div className="pk-toggle" role="group" aria-labelledby="pk-changed-title">
            {(["before", "after"] as const).map((value) => (
              <button key={value} type="button" aria-pressed={side === value} onClick={() => setSide(value)}>
                {t(`peek.${value}`)}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="pk-bar" data-side={side} aria-hidden="true">
        {(["picture", "sound", "tags", "index"] as const).map(
          (block) =>
            now[block] && (
              <div key={block} className="pk-block" data-block={block} style={now[block]}>
                {t(`peek.${block}`)}
              </div>
            ),
        )}
      </div>
      <dl className="pk-facts pk-facts-wide">
        <div>
          <dt>{t("peek.picture")}</dt>
          <dd>{picture}</dd>
        </div>
        {source.audio && (
          <div>
            <dt>{t("peek.sound")}</dt>
            <dd>
              {reencoded.audio
                ? t("peek.now", { from: shortCodec(source.audio), to: "AAC" })
                : t("peek.same")}
            </dd>
          </div>
        )}
        <div>
          <dt>{t("peek.tags")}</dt>
          <dd>{source.hasTags ? t("peek.tags.removed") : t("peek.tags.none")}</dd>
        </div>
        <div>
          <dt>{t("peek.index")}</dt>
          <dd>{indexMoves ? t("peek.index.moved") : t("peek.index.ok")}</dd>
        </div>
        <div>
          <dt>{t("peek.checked")}</dt>
          <dd>{t("peek.checks", { n: result.validation.gates.length })}</dd>
        </div>
      </dl>
    </section>
  );
}
