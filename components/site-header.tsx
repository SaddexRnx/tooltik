"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { DevModeToggle } from "@/components/dev-mode-toggle";
import { Logo } from "@/components/logo";

export function SiteHeader() {
  const { t } = useI18n();
  return (
    <header className="relative z-10 flex items-center gap-1 px-5 py-3.5 sm:px-[max(5vw,20px)]">
      <Link href="/" aria-label={t("brand.name")} className="me-auto flex min-h-11 items-center gap-2">
        <Logo className="size-8" />
        <span className="text-xl font-bold max-[350px]:sr-only">{t("brand.name")}</span>
      </Link>
      <LanguageToggle />
      <ThemeToggle />
      <DevModeToggle />
    </header>
  );
}
