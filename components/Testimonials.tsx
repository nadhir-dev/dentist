"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { DragHorizontalIcon, InfoIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { imagePaths } from "@/lib/content";
import type { Dictionary } from "@/lib/content/types";

const PANEL_ID = "story-panel";

export function Testimonials({ dict }: { dict: Dictionary }) {
  const copy = dict.testimonials;
  const storyCount = copy.stories.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderValue, setSliderValue] = useState(50);
  const [hasInteracted, setHasInteracted] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeStory = copy.stories[activeIndex];

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next: number | null = null;

    if (event.key === "ArrowRight") {
      next = activeIndex === storyCount - 1 ? 0 : activeIndex + 1;
    } else if (event.key === "ArrowLeft") {
      next = activeIndex === 0 ? storyCount - 1 : activeIndex - 1;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = storyCount - 1;
    }

    if (next === null) {
      return;
    }

    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="relative isolate overflow-hidden bg-surface py-section-md lg:py-section-lg"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="hero-orb hero-orb-a -start-24 top-1/4 size-[26rem] bg-[radial-gradient(circle_at_30%_30%,rgba(56,155,255,0.34),transparent_70%)] opacity-40" />
        <div className="hero-orb hero-orb-b -end-20 bottom-0 size-[22rem] bg-[radial-gradient(circle_at_50%_50%,rgba(11,95,199,0.3),transparent_70%)] opacity-30" />
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-lg px-gutter-lg sm:gap-gutter-xl sm:px-gutter-xl">
        <SectionHeading
          id="testimonials-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          body={copy.body}
        />

        <Reveal className="flex flex-col gap-gutter-lg sm:gap-gutter-xl">
          <div
            role="tablist"
            aria-label={copy.eyebrow}
            onKeyDown={onTabKeyDown}
            className="-mx-gutter-lg flex items-center gap-gutter-lg overflow-x-auto border-b border-outline px-gutter-lg sm:mx-0 sm:justify-center sm:gap-gutter-xl sm:px-0"
          >
            {copy.stories.map((story, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={story.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`story-tab-${story.id}`}
                  aria-selected={active}
                  aria-controls={PANEL_ID}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  className={`relative shrink-0 pb-gutter-md font-label text-label-lg whitespace-nowrap transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:rounded-full after:bg-primary after:transition-transform after:duration-300 after:ease-calm ${
                    active
                      ? "text-primary after:scale-x-100"
                      : "text-on-surface-variant after:scale-x-0 hover:text-primary"
                  }`}
                >
                  {story.tab}
                </button>
              );
            })}
          </div>

          <div
            id={PANEL_ID}
            role="tabpanel"
            aria-labelledby={`story-tab-${activeStory.id}`}
            className="grid grid-cols-1 items-center gap-gutter-lg lg:grid-cols-12 lg:gap-gutter-xl"
          >
            <div
              key={activeStory.id}
              className="tab-content-in flex flex-col gap-gutter-md lg:col-span-4"
            >
              <h3 className="font-headline text-title-lg text-on-surface md:text-headline-md">
                {activeStory.title}
              </h3>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty md:text-body-md">
                {activeStory.body}
              </p>
              <div className="flex flex-col gap-gutter-xs pt-gutter-sm">
                <span className="font-title text-title-md text-on-surface-variant">
                  {copy.whatWeDid}
                </span>
                <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-on-surface-variant">
                  {activeStory.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-gutter-xs">
                      <span aria-hidden="true" className="text-primary">
                        •
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div
                dir="ltr"
                className="before-after-frame relative aspect-square w-full touch-pan-y overflow-hidden rounded-lg border border-outline bg-surface-container select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary"
              >
                <Image
                  src={imagePaths.testimonialAfter}
                  alt={copy.afterAlt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover"
                />
                <Image
                  src={imagePaths.testimonialBefore}
                  alt={copy.beforeAlt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover"
                  style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }}
                />

                <span className="glass absolute top-gutter-sm left-gutter-sm z-10 rounded-full px-gutter-sm py-gutter-xs font-label text-label-sm text-on-surface">
                  {copy.beforeLabel}
                </span>
                <span className="glass absolute top-gutter-sm right-gutter-sm z-10 rounded-full px-gutter-sm py-gutter-xs font-label text-label-sm text-on-surface">
                  {copy.afterLabel}
                </span>
                <span className="absolute top-gutter-sm left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/25 bg-primary-deep/80 px-2.5 py-1 font-label text-label-sm whitespace-nowrap text-on-primary backdrop-blur-md">
                  {copy.illustrativeBadge}
                </span>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 z-10 flex -translate-x-1/2 items-center justify-center"
                  style={{ left: `${sliderValue}%` }}
                >
                  <span className="h-full w-0.5 bg-accent-azure" />
                  <span className="slider-knob absolute flex size-11 items-center justify-center rounded-full border border-outline bg-surface/95 text-on-surface shadow-sm">
                    <DragHorizontalIcon className="size-5" />
                    {hasInteracted ? null : (
                      <span
                        aria-hidden="true"
                        className="slider-hint pointer-events-none absolute inset-0 rounded-full border-2 border-accent-azure"
                      />
                    )}
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className="glass pointer-events-none absolute bottom-gutter-md left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full px-gutter-sm py-gutter-xs font-label text-label-sm whitespace-nowrap text-on-surface"
                >
                  <DragHorizontalIcon className="size-3.5" />
                  {copy.dragLabel}
                </span>

                <input
                  type="range"
                  min={10}
                  max={90}
                  step={1}
                  value={sliderValue}
                  onChange={(event) => {
                    setSliderValue(Number(event.target.value));
                    if (!hasInteracted) {
                      setHasInteracted(true);
                    }
                  }}
                  onPointerDown={() => {
                    if (!hasInteracted) {
                      setHasInteracted(true);
                    }
                  }}
                  aria-label={copy.sliderAria}
                  className="absolute inset-0 z-20 size-full cursor-ew-resize opacity-0"
                />
              </div>
            </div>

            <div className="lg:col-span-4">
              <Image
                src={imagePaths.patientYasmine}
                alt={copy.portraitAlt}
                width={1200}
                height={896}
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="aspect-[4/3] w-full rounded-lg border border-outline object-cover"
              />
            </div>
          </div>

          <p className="mx-auto flex max-w-2xl items-start justify-center gap-gutter-xs text-center font-label text-label-sm text-on-surface-variant">
            <InfoIcon className="mt-0.5 size-4 shrink-0" />
            <span>{copy.illustrativeNote}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
