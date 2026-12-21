"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Brand } from "@/components/Brand";
import { CalendarIcon, CloseIcon, MenuIcon } from "@/components/icons";
import { LocaleSwitch } from "@/components/LocaleSwitch";
import { localizedPath } from "@/lib/content";
import type { Dictionary, Locale } from "@/lib/content/types";

interface HeaderProps {
  dict: Dictionary;
  locale: Locale;
}

const PANEL_ID = "mobile-navigation";
const DRAWER_EXIT_MS = 200;

const NAV_LINK_CLASS =
  "relative font-label text-label-lg whitespace-nowrap text-on-surface-variant transition-colors duration-200 hover:text-primary after:absolute after:-bottom-1.5 after:inset-x-0 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-300 after:ease-calm hover:after:scale-x-100 focus-visible:after:scale-x-100";

export function Header({ dict, locale }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const menuVisible = open && !closing;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (frame === 0) {
        frame = requestAnimationFrame(update);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame !== 0) {
        cancelAnimationFrame(frame);
      }
    };
  }, []);

  const requestClose = useCallback((restoreFocus = true) => {
    if (closeTimerRef.current !== null) {
      return;
    }

    setClosing(true);
    if (restoreFocus) {
      requestAnimationFrame(() => menuButtonRef.current?.focus());
    }
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      setOpen(false);
      setClosing(false);
    }, DRAWER_EXIT_MS);
  }, []);

  const openMenu = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setClosing(false);
    setOpen(true);
    requestAnimationFrame(() => closeButtonRef.current?.focus());
  };

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        requestClose(true);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        requestClose(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open, requestClose]);

  useEffect(
    () => () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    },
    [],
  );

  return (
    <header
      data-scrolled={scrolled ? "true" : "false"}
      className="sticky top-0 z-40 px-3 pt-3 sm:px-4 sm:pt-4"
    >
      <div className="glass-bar relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-gutter-md rounded-full px-gutter-md sm:px-gutter-lg">
        <Brand
          name={dict.brand.name}
          tagline={dict.brand.tagline}
          homeLabel={dict.brand.homeLabel}
          href={localizedPath(locale)}
        />

        <nav
          aria-label={dict.nav.label}
          className="hidden items-center gap-gutter-xl lg:flex"
        >
          {dict.nav.items.map((item) => (
            <a key={item.href} href={item.href} className={NAV_LINK_CLASS}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm sm:gap-gutter-md">
          <a
            href="#booking"
            className="relative hidden font-label text-label-lg whitespace-nowrap text-on-surface transition-colors duration-200 hover:text-primary after:absolute after:-bottom-1.5 after:inset-x-0 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-300 after:ease-calm hover:after:scale-x-100 focus-visible:after:scale-x-100 md:inline-flex"
          >
            {dict.nav.contactCta}
          </a>
          <LocaleSwitch
            locale={locale}
            label={dict.localeSwitch.label}
            short={dict.localeSwitch.short}
          />
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuVisible}
            aria-controls={PANEL_ID}
            aria-label={menuVisible ? dict.nav.menuClose : dict.nav.menuOpen}
            onClick={() =>
              menuVisible ? requestClose(true) : openMenu()
            }
            className="inline-flex size-10 items-center justify-center rounded-full text-on-surface transition-colors duration-150 hover:bg-surface-subtle lg:hidden"
          >
            {menuVisible ? (
              <CloseIcon className="size-6" />
            ) : (
              <MenuIcon className="size-6" />
            )}
          </button>
        </div>

        <span
          aria-hidden="true"
          className="scroll-progress pointer-events-none absolute inset-x-6 bottom-0 z-10 h-0.5 rounded-full bg-gradient-to-r from-accent-azure via-primary to-primary-deep"
        />
      </div>

      {open ? (
        <div
          className={`fixed inset-0 z-50 lg:hidden ${
            closing ? "pointer-events-none" : ""
          }`}
        >
          <button
            type="button"
            aria-label={dict.nav.menuClose}
            aria-hidden={closing || undefined}
            tabIndex={-1}
            data-state={closing ? "closed" : "open"}
            onClick={() => requestClose(true)}
            className="drawer-backdrop absolute inset-0 size-full cursor-default bg-primary-deep/45 backdrop-blur-sm"
          />
          <div
            id={PANEL_ID}
            role="dialog"
            aria-modal="true"
            aria-label={dict.nav.label}
            aria-hidden={closing || undefined}
            inert={closing || undefined}
            data-state={closing ? "closed" : "open"}
            className="drawer-panel absolute inset-y-0 start-0 flex w-[min(21rem,86vw)] flex-col gap-gutter-lg overflow-y-auto bg-surface p-gutter-lg shadow-2xl"
          >
            <div className="flex items-center justify-between gap-gutter-md">
              <Brand
                name={dict.brand.name}
                tagline={dict.brand.tagline}
                homeLabel={dict.brand.homeLabel}
                href={localizedPath(locale)}
              />
              <button
                ref={closeButtonRef}
                type="button"
                aria-label={dict.nav.menuClose}
                onClick={() => requestClose(true)}
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-on-surface transition-colors duration-150 hover:bg-surface-subtle"
              >
                <CloseIcon className="size-6" />
              </button>
            </div>

            <nav aria-label={dict.nav.label} className="flex flex-col">
              {dict.nav.items.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => requestClose(true)}
                  style={{ animationDelay: `${80 + index * 45}ms` }}
                  className="drawer-link border-b border-outline/60 py-gutter-md font-title text-title-lg text-on-surface transition-colors duration-150 hover:text-primary"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="#booking"
              onClick={() => requestClose(true)}
              className="btn-shine group inline-flex items-center justify-center gap-gutter-sm rounded-full bg-gradient-to-l from-primary to-primary-deep px-gutter-lg py-gutter-md font-label text-label-lg text-on-primary"
            >
              <CalendarIcon className="size-5 transition-transform duration-300 ease-calm group-hover:-rotate-6" />
              <span>{dict.hero.cta}</span>
            </a>

            <div className="mt-auto flex items-center justify-between gap-gutter-md border-t border-outline/60 pt-gutter-md">
              <span className="font-label text-label-sm text-on-surface-variant">
                {dict.nav.contactCta}
              </span>
              <LocaleSwitch
                locale={locale}
                label={dict.localeSwitch.label}
                short={dict.localeSwitch.short}
              />
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
