"use client";

import { useI18n } from "@/lib/i18n";

/** How to upload so TikTok starts from the clean file, and what it can't do. */
export function UploadGuide() {
  const { t } = useI18n();
  return (
    <section className="pk-guide">
      <div>
        <h2>{t("peek.upload")}</h2>
        <p>{t("honesty.body")}</p>
      </div>
      <ol>
        {(["peek.upload.1", "peek.upload.2", "peek.upload.3"] as const).map((key, i) => (
          <li key={key}>
            <b aria-hidden="true">{i + 1}</b>
            <span>{t(key)}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
