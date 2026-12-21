"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { ArrowIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import type { DoctorId } from "@/lib/calculator";
import type { Dictionary } from "@/lib/content/types";

const AVATAR_ORDER: DoctorId[] = ["karim", "lina", "sara"];

const ARROW_BUTTON_CLASS =
  "inline-flex size-11 items-center justify-center rounded-full border border-outline bg-surface/80 text-on-surface shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md transition-[background-color,border-color,color,scale,box-shadow] duration-300 ease-calm enabled:hover:scale-105 enabled:hover:border-primary-deep enabled:hover:bg-primary-deep enabled:hover:text-on-primary enabled:hover:shadow-[0_14px_28px_-14px_rgba(10,50,100,0.6)] enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-35";

export function Specialists({ dict }: { dict: Dictionary }) {
  const { specialists } = dict;
  const doctors = Object.values(specialists.doctors);
  const isRtl = dict.dir === "rtl";
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [layout, setLayout] = useState({ step: 0, maxOffset: 0, maxIndex: 0 });

  const measure = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) {
      return;
    }
    const firstSlide = track.firstElementChild as HTMLElement | null;
    if (!firstSlide) {
      return;
    }
    const gap = Number.parseFloat(getComputedStyle(track).columnGap || "0") || 0;
    const step = firstSlide.getBoundingClientRect().width + gap;
    const maxOffset = Math.max(0, track.scrollWidth - viewport.clientWidth);
    const maxIndex = step > 0 ? Math.max(0, Math.ceil((maxOffset - 1) / step)) : 0;
    setLayout((previous) =>
      previous.step === step &&
      previous.maxOffset === maxOffset &&
      previous.maxIndex === maxIndex
        ? previous
        : { step, maxOffset, maxIndex },
    );
    setIndex((current) => Math.min(current, maxIndex));
  }, []);

  useEffect(() => {
    measure();
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    const settle = window.setTimeout(measure, 450);
    return () => {
      observer.disconnect();
      window.clearTimeout(settle);
    };
  }, [measure]);

  const go = (delta: number) => {
    setIndex((current) =>
      Math.min(Math.max(current + delta, 0), layout.maxIndex),
    );
  };

  const offset = Math.min(index * layout.step, layout.maxOffset);
  const translate = (isRtl ? 1 : -1) * offset;
  const canPrev = index > 0;
  const canNext = index < layout.maxIndex;
  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    <section
      id="specialists"
      aria-labelledby="specialists-title"
      className="relative isolate overflow-hidden bg-surface py-section-md lg:py-section-lg"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="hero-orb hero-orb-b -end-24 top-10 size-[26rem] bg-[radial-gradient(circle_at_50%_50%,rgba(56,155,255,0.36),transparent_70%)] opacity-40" />
        <div className="hero-orb hero-orb-a -start-20 bottom-0 size-[22rem] bg-[radial-gradient(circle_at_30%_30%,rgba(11,95,199,0.34),transparent_70%)] opacity-30" />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-lg px-gutter-lg sm:gap-gutter-xl sm:px-gutter-xl">
        <span className="font-label text-label-sm text-on-surface-variant">
          {specialists.eyebrow}
        </span>

        <div className="grid grid-cols-1 items-start gap-gutter-lg lg:grid-cols-12 lg:gap-gutter-xl">
          <Reveal variant="side" className="lg:col-span-4">
            <div className="flex flex-col items-start gap-gutter-lg">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <h2
                  id="specialists-title"
                  className="font-headline text-headline-lg-mobile text-on-surface text-balance md:text-headline-lg"
                >
                  {specialists.title}
                </h2>
                <div
                  aria-hidden="true"
                  className="flex items-center -space-x-2 space-x-reverse"
                >
                  {AVATAR_ORDER.map((id, avatarIndex) => (
                    <Image
                      key={id}
                      src={specialists.doctors[id].image}
                      alt={specialists.avatarsAlt[avatarIndex] ?? ""}
                      width={36}
                      height={36}
                      sizes="36px"
                      className="glass size-9 rounded-full object-cover"
                    />
                  ))}
                  <span className="flex size-9 items-center justify-center rounded-full border-2 border-surface bg-cobalt font-label text-label-sm text-on-cobalt tabular-nums">
                    {specialists.moreCount}
                  </span>
                </div>
              </div>

              <p className="font-body text-body-lg text-on-surface-variant text-pretty md:text-body-md">
                {specialists.body}
              </p>

              <a
                href="#booking"
                className="group inline-flex items-center gap-gutter-sm rounded-full border border-outline px-gutter-lg py-gutter-sm font-label text-label-lg text-primary transition-[background-color,border-color,transform] duration-300 ease-calm hover:border-primary/50 hover:bg-surface-subtle motion-safe:hover:-translate-y-0.5"
              >
                <span>{specialists.cta}</span>
                <ArrowIcon className="size-5 transition-transform duration-300 ease-calm group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </a>
            </div>
          </Reveal>

          <div className="min-w-0 lg:col-span-8">
            <Reveal variant="up">
              <div
                ref={viewportRef}
                className="-mx-1 -my-2 overflow-hidden px-1 py-2"
              >
                <div
                  ref={trackRef}
                  className="carousel-track flex gap-gutter-md"
                  style={{ transform: `translate3d(${translate}px, 0, 0)` }}
                >
                  {doctors.map((doctor, doctorIndex) => (
                    <div
                      key={doctor.id}
                      className="carousel-slide w-[86%] shrink-0 sm:w-[56%] lg:w-[46%]"
                      style={
                        {
                          "--slide-delay": `${120 + doctorIndex * 90}ms`,
                        } as CSSProperties
                      }
                    >
                    <article className="card-lift group flex h-full flex-col gap-gutter-md rounded-lg border border-white/20 bg-cobalt p-gutter-md text-on-cobalt shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_24px_48px_-30px_rgba(10,50,100,0.6)]">
                      <div className="relative overflow-hidden rounded-sm bg-surface">
                        <span className="glass absolute top-gutter-sm start-gutter-sm z-10 rounded-full px-gutter-sm py-gutter-xs font-label text-label-sm text-on-surface transition-transform duration-300 ease-calm group-hover:-translate-y-0.5">
                          {doctor.specialty}
                        </span>
                        <Image
                          src={doctor.image}
                          alt={doctor.imageAlt}
                          width={896}
                          height={1200}
                          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 82vw"
                          className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-calm group-hover:scale-[1.06]"
                        />
                      </div>
                      <div className="flex flex-col gap-gutter-xs">
                        <h3 className="font-title text-title-lg text-on-cobalt">
                          {doctor.name}
                        </h3>
                        <p className="font-body text-body-md text-on-cobalt/90">
                          {doctor.bio}
                        </p>
                      </div>
                      </article>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="mt-gutter-md flex items-center justify-between gap-gutter-md">
              <span
                dir="ltr"
                aria-live="polite"
                className="glass rounded-full px-gutter-md py-gutter-xs font-label text-label-sm text-on-surface tabular-nums"
              >
                {pad(index + 1)} / {pad(layout.maxIndex + 1)}
              </span>
              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  disabled={!canPrev}
                  aria-label={specialists.prevLabel}
                  className={ARROW_BUTTON_CLASS}
                >
                  <ArrowIcon className="size-5 rotate-180 rtl:rotate-0" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  disabled={!canNext}
                  aria-label={specialists.nextLabel}
                  className={ARROW_BUTTON_CLASS}
                >
                  <ArrowIcon className="size-5 rtl:rotate-180" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
