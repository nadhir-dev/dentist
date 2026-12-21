import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import "./globals.css";
import { ArrowIcon, ToothIcon } from "@/components/icons";
import { cairo, readex } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "404 — عيادة سِدرة لطب الأسنان | Cabinet dentaire Sidra",
};

export default function GlobalNotFound() {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${readex.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-svh flex-col bg-surface font-body text-on-surface antialiased">
        <main className="flex flex-1 flex-col items-center justify-center gap-gutter-lg px-gutter-lg py-section-lg text-center">
          <span className="hero-rise flex size-16 items-center justify-center rounded-full bg-primary text-on-primary">
            <ToothIcon className="size-8" />
          </span>
          <p
            className="hero-rise font-label text-label-sm text-on-surface-variant tabular-nums"
            style={{ "--hero-delay": "90ms" } as CSSProperties}
          >
            404
          </p>
          <h1
            className="hero-rise font-headline text-headline-lg-mobile text-on-surface text-balance md:text-headline-lg"
            style={{ "--hero-delay": "170ms" } as CSSProperties}
          >
            <span lang="ar">الصفحة غير موجودة</span>
            <span aria-hidden="true"> · </span>
            <span lang="fr" dir="ltr">
              Page introuvable
            </span>
          </h1>
          <p
            className="hero-rise max-w-md font-body text-body-md text-on-surface-variant text-pretty"
            style={{ "--hero-delay": "250ms" } as CSSProperties}
          >
            <span lang="ar">
              تعذّر العثور على الصفحة التي تبحث عنها.
            </span>{" "}
            <span lang="fr" dir="ltr">
              Impossible de trouver la page que vous recherchez.
            </span>
          </p>
          <div
            className="hero-rise flex flex-wrap items-center justify-center gap-gutter-md"
            style={{ "--hero-delay": "330ms" } as CSSProperties}
          >
            <Link
              href="/"
              className="btn-shine inline-flex items-center gap-gutter-sm rounded-full bg-gradient-to-r from-primary to-primary-deep px-gutter-xl py-gutter-md font-label text-label-lg text-on-primary rtl:bg-gradient-to-l"
            >
              <ArrowIcon className="size-5" />
              <span lang="ar">العودة إلى الرئيسية</span>
            </Link>
            <Link
              href="/fr/"
              lang="fr"
              className="inline-flex items-center gap-gutter-sm rounded-full border border-outline px-gutter-xl py-gutter-md font-label text-label-lg text-primary transition-colors duration-150 hover:bg-surface-subtle"
            >
              <span>Retour à l&apos;accueil</span>
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
