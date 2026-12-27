"use client";

import * as React from "react";
import { AnimatePresence } from "framer-motion";
import { usePatcher } from "@/hooks/use-patcher";
import { useDevMode } from "@/lib/dev-mode";
import { DEFAULT_ENGINE_ID } from "@/lib/engines/registry";
import { Stage } from "@/components/peek/stage";
import { WhatChanged } from "@/components/peek/what-changed";
import { SiteFooter } from "@/components/site-footer";
import { FileInfoCard } from "@/components/file-info-card";
import { MethodComparisonCard } from "@/components/method-comparison-card";
import { ResultCard } from "@/components/result-card";
import { UploadGuide } from "@/components/upload-guide";

export default function Home() {
  const patcher = usePatcher();
  const { phase, file, info, result, source, reencoded, converted, engineId, setEngineId, patch } =
    patcher;
  const devMode = useDevMode();
  // The file whose large size the user chose to keep.
  const [keptFile, setKeptFile] = React.useState<File | null>(null);

  const ready = phase === "ready" && info !== null && info.supported;
  const large =
    info !== null && (Math.min(info.video.width, info.video.height) > 1080 || info.video.fps > 61);
  const askSize = ready && large && !converted && keptFile !== file;

  // Without developer details there is nothing to set: the clean copy is made
  // straight away. Picture, sound and timing are copied as they are.
  React.useEffect(() => {
    if (!ready || devMode || askSize) return;
    if (engineId !== DEFAULT_ENGINE_ID) {
      setEngineId(DEFAULT_ENGINE_ID);
      return;
    }
    void patch({ scrubMetadata: true });
  }, [ready, devMode, askSize, engineId, setEngineId, patch]);

  const showComparison = (phase === "comparing" || phase === "comparison") && info !== null;
  const showResult = phase === "done" && result !== null && info !== null;
  const panel = devMode && ((ready && info) || showComparison || showResult);
  const good = result?.integrity === "verified" && result.validation.pass;

  return (
    <div className="flex flex-1 flex-col">
      <main data-phase={phase} className="flex-1">
        <Stage
          phase={phase}
          file={file}
          info={info}
          source={source}
          need={patcher.convertNeed}
          converted={converted}
          reencoded={reencoded}
          convertFraction={patcher.convertFraction}
          patchPercent={patcher.progress.percent}
          validationStage={patcher.validationStage}
          result={result}
          errorCode={patcher.errorCode}
          askSize={askSize}
          devMode={devMode}
          onFile={patcher.selectFile}
          onConvert={patcher.convert}
          onSkip={patcher.skipConvert}
          onKeepSize={() => setKeptFile(file)}
          onCancel={patcher.cancelConvert}
          onReset={patcher.reset}
        />

        {panel && (
          <div data-phase-panel className="mx-auto w-full max-w-3xl px-5 py-10">
            <AnimatePresence mode="wait">
              {ready && info && (
                <FileInfoCard
                  key="file-info"
                  info={info}
                  report={patcher.report}
                  baseline={patcher.baseline}
                  inputStructure={patcher.inputStructure}
                  engineId={engineId}
                  onEngineChange={setEngineId}
                  onPatch={patch}
                  onCompare={patcher.compare}
                  onReset={patcher.reset}
                  eligibility={patcher.eligibility}
                  normalizedFromFragmented={patcher.normalizedFromFragmented}
                  converted={converted}
                  onConvert={patcher.convert}
                />
              )}
              {showComparison && (
                <MethodComparisonCard
                  key="comparison"
                  running={phase === "comparing"}
                  runs={patcher.methodRuns}
                  methodStage={patcher.methodStage}
                  eligibility={patcher.eligibility}
                  onCancel={patcher.cancelCompare}
                  onSelect={patcher.selectMethodRun}
                />
              )}
              {showResult && (
                <ResultCard
                  key="result"
                  result={result}
                  info={info}
                  engineId={engineId}
                  onReset={patcher.reset}
                />
              )}
            </AnimatePresence>
          </div>
        )}

        {showResult && good && !devMode && source && (
          <WhatChanged source={source} info={info} result={result} reencoded={reencoded} />
        )}

        <UploadGuide />
      </main>
      <SiteFooter />
    </div>
  );
}
