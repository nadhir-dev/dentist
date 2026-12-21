"use client";

import { useSyncExternalStore } from "react";
import { GlobeIcon } from "@/components/icons";
import type { Locale } from "@/lib/content/types";

function subscribeToHash(onStoreChange: () => void) {
  window.addEventListener("hashchange", onStoreChange);
  window.addEventListener("popstate", onStoreChange);
  return () => {
    window.removeEventListener("hashchange", onStoreChange);
    window.removeEventListener("popstate", onStoreChange);
  };
}

function getHashSnapshot() {
  return window.location.hash;
}

function getServerHashSnapshot() {
  return "";
}

interface LocaleSwitchProps {
  locale: Locale;
  label: string;
  short: string;
  className?: string;
}

export function LocaleSwitch({
  locale,
  label,
  short,
  className = "",
}: LocaleSwitchProps) {
  const hash = useSyncExternalStore(
    subscribeToHash,
    getHashSnapshot,
    getServerHashSnapshot,
  );
  const targetLocale: Locale = locale === "fr" ? "ar" : "fr";

  const href = `${targetLocale === "fr" ? "/fr/" : "/"}${hash}`;

  return (
    <a
      href={href}
      hrefLang={targetLocale}
      lang={targetLocale}
      aria-label={label}
      className={`group inline-flex items-center gap-1.5 rounded-full border border-outline px-3 py-1.5 font-label text-label-sm text-on-surface-variant transition-colors duration-150 hover:border-primary hover:text-primary ${className}`}
    >
      <GlobeIcon className="size-4 transition-transform duration-500 ease-calm group-hover:rotate-180" />
      <span>{short}</span>
    </a>
  );
}
