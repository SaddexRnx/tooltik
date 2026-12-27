"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { useI18n, type TranslationKey } from "@/lib/i18n";

const emptySubscribe = () => () => {};
const getMounted = () => true;
const getServerNotMounted = () => false;

type ThemeChoice = "light" | "dark" | "tint";

const CHOICES: { value: ThemeChoice; color: string; labelKey: TranslationKey }[] = [
  { value: "light", color: "#ffc928", labelKey: "nav.theme.light" },
  { value: "dark", color: "#33271a", labelKey: "nav.theme.dark" },
  { value: "tint", color: "#0e4a46", labelKey: "nav.theme.tint" },
];

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useI18n();
  // Hydration-safe "mounted" flag without setState-in-effect:
  // server snapshot is false, client snapshot is true.
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    getMounted,
    getServerNotMounted,
  );

  // The "tint" option maps to the .dark-tint palette: next-themes handles
  // "light"/"dark", and a small class toggle applies/removes the tint on top.
  // Stored preference is read through useSyncExternalStore (no setState-in-effect).
  const storageTheme = (resolvedTheme ?? "light") as "light" | "dark";

  function readTint(): boolean {
    try {
      return window.localStorage.getItem("toolt-theme-tint") === "1";
    } catch {
      return false;
    }
  }
  const tintListeners = React.useRef(new Set<() => void>());
  const tinted = React.useSyncExternalStore(
    React.useCallback((listener: () => void) => {
      tintListeners.current.add(listener);
      return () => {
        tintListeners.current.delete(listener);
      };
    }, []),
    readTint,
    () => false,
  );

  function setTinted(next: boolean) {
    try {
      window.localStorage.setItem("toolt-theme-tint", next ? "1" : "0");
    } catch {
      // storage unavailable - apply for this render only
    }
    document.documentElement.classList.toggle("dark-tint", next);
    for (const listener of tintListeners.current) listener();
  }

  React.useEffect(() => {
    // Sync the class once after mount (covers navigation and same-tab restore).
    document.documentElement.classList.toggle("dark-tint", readTint());
  }, []);

  const current: ThemeChoice = tinted && storageTheme === "dark" ? "tint" : storageTheme;

  function choose(next: ThemeChoice) {
    if (next === "tint") {
      setTinted(true);
      setTheme("dark");
      return;
    }
    setTinted(false);
    setTheme(next);
  }

  return (
    <div role="group" aria-label={t("nav.theme")} className="flex">
      {CHOICES.map(({ value, color, labelKey }) => (
        <button
          key={value}
          type="button"
          className="pk-swatch"
          aria-label={t(labelKey)}
          title={t(labelKey)}
          aria-pressed={mounted && current === value}
          onClick={() => choose(value)}
        >
          <span style={{ background: color }} />
        </button>
      ))}
    </div>
  );
}
