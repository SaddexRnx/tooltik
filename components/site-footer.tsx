"use client";

import { useI18n } from "@/lib/i18n";

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="grid gap-x-[5vw] gap-y-3 px-[max(5vw,20px)] pb-10 pt-6 text-[15px] leading-relaxed sm:grid-cols-2">
      <p className="max-w-[36em]">{t("footer.privacy")}</p>
      <div className="max-w-[36em] space-y-3">
        <p>{t("footer.noCopyright")}</p>
        <p>{t("footer.disclaimer")}</p>
      </div>
    </footer>
  );
}
