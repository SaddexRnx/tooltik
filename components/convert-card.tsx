"use client";

import { motion } from "framer-motion";
import { Loader2, RefreshCcw, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ConvertNeed } from "@/lib/convert/convert";
import { useI18n } from "@/lib/i18n";

/** Offered when a file must become H.264 + AAC before it can be prepared. */
export function ConvertCard({
  need,
  fileName,
  running,
  fraction,
  onConvert,
  onSkip,
  onCancel,
  onReset,
}: {
  need: ConvertNeed;
  fileName: string;
  running: boolean;
  fraction: number;
  onConvert: () => void;
  onSkip: () => void;
  onCancel: () => void;
  onReset: () => void;
}) {
  const { t } = useI18n();
  const percent = Math.floor(fraction * 100);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="mx-auto max-w-xl"
    >
      <Card className="border-border/70 bg-card/80 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2.5 text-base">
            {running ? (
              <Loader2 className="size-5 shrink-0 animate-spin" />
            ) : (
              <RefreshCcw className="size-5 shrink-0" />
            )}
            {running ? t("convert.running", { percent }) : t("convert.title")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="truncate font-mono text-xs text-muted-foreground" title={fileName}>
            {fileName}
          </p>
          {running ? (
            <div
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={t("convert.running", { percent })}
              className="h-2 overflow-hidden rounded-full bg-muted"
            >
              <div
                className="h-full rounded-full bg-foreground transition-[width] duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
          ) : (
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t("convert.body", { found: need.found })}
            </p>
          )}
          <p className="text-sm leading-relaxed text-muted-foreground">{t("convert.keepOpen")}</p>
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            {running ? (
              <Button variant="outline" onClick={onCancel}>
                {t("compare.cancel")}
              </Button>
            ) : (
              <>
                <Button variant="ghost" onClick={onReset} className="gap-2">
                  <RotateCcw className="size-4" />
                  {t("error.retry")}
                </Button>
                {need.optional && (
                  <Button variant="outline" onClick={onSkip}>
                    {t("convert.skip")}
                  </Button>
                )}
                <Button onClick={onConvert}>{t("convert.action")}</Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
