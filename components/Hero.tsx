import Image from "next/image";
import type { CSSProperties } from "react";
import { CalendarIcon } from "@/components/icons";
import { imagePaths } from "@/lib/content";
import type { Dictionary } from "@/lib/content/types";

function Sparkle({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={style}
    >
      <path d="M12 1.5c.9 5.6 4.9 9.6 10.5 10.5-5.6.9-9.6 4.9-10.5 10.5C11.1 16.9 7.1 12.9 1.5 12 7.1 11.1 11.1 7.1 12 1.5Z" />
    </svg>
  );
}

export function Hero({ dict }: { dict: Dictionary }) {
  const { hero } = dict;
  const isFrench = dict.locale === "fr";
  const subtextDelay = Math.min(560, 200 + hero.lines.length * 80);

  return (
    <section className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden bg-surface pt-gutter-lg pb-gutter-xl lg:min-h-[700px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="hero-orb hero-orb-a -top-24 end-[-6rem] size-[26rem] bg-[radial-gradient(circle_at_30%_30%,rgba(56,155,255,0.5),transparent_70%)]" />
        <div className="hero-orb hero-orb-b -bottom-32 start-[-8rem] hidden size-[30rem] bg-[radial-gradient(circle_at_50%_50%,rgba(11,95,199,0.35),transparent_70%)] lg:block" />
      </div>

      <div
        aria-hidden="true"
        className="hero-watermark pointer-events-none absolute inset-x-0 bottom-2 z-0 mx-auto w-full max-w-7xl select-none px-gutter-lg sm:px-gutter-xl"
      >
        <svg viewBox="0 0 1200 110" className="h-24 w-full overflow-visible">
          <text
            x="50%"
            y="84"
            textAnchor="middle"
            fill="#0A3264"
            fillOpacity="0.05"
            fontFamily="var(--font-cairo), Cairo, sans-serif"
            fontSize="82"
            fontWeight="800"
          >
            {hero.watermark}
          </text>
        </svg>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-gutter-lg px-gutter-lg sm:px-gutter-xl lg:grid-cols-12">
        <div className="z-20 flex flex-col justify-between gap-gutter-lg py-gutter-md sm:gap-section-md sm:py-gutter-xl lg:col-span-5 lg:h-full">
          <h1
            className={`font-display text-display-lg-mobile text-on-surface ${
              isFrench
                ? "sm:text-headline-lg lg:text-[42px] lg:leading-[1.16]"
                : "sm:text-display-lg"
            }`}
          >
            {hero.lines.map((line, index) => (
              <span
                key={line}
                className={`hero-line ${index === 0 ? "lg:ps-16" : ""}`}
              >
                <span
                  className="hero-line-inner"
                  style={{ "--line-index": index } as CSSProperties}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p
            className="hero-rise max-w-xs font-body text-body-lg text-on-surface-variant text-pretty lg:text-body-md"
            style={{ "--hero-delay": `${subtextDelay}ms` } as CSSProperties}
          >
            {hero.subtext}
          </p>
        </div>

        <div className="pointer-events-none z-10 lg:col-span-4">
          <div className="hero-tooth-parallax">
            <div className="hero-tooth-wrap relative flex items-center justify-center">
              <Image
                src={imagePaths.heroTooth}
                alt={hero.toothAlt}
                width={1024}
                height={1024}
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 33vw, 80vw"
                className="hero-tooth-float relative h-auto w-full max-w-[210px] mix-blend-multiply sm:max-w-sm lg:max-w-none"
              />
              <Sparkle
                className="sparkle absolute top-[6%] start-[12%] size-5 text-accent-azure sm:size-6"
                style={{ "--sparkle-delay": "0ms" } as CSSProperties}
              />
              <Sparkle
                className="sparkle absolute end-[8%] bottom-[14%] size-4 text-primary/70"
                style={{ "--sparkle-delay": "1200ms" } as CSSProperties}
              />
              <Sparkle
                className="sparkle absolute top-[46%] end-[3%] size-3 text-accent-azure"
                style={{ "--sparkle-delay": "2200ms" } as CSSProperties}
              />
            </div>
          </div>
        </div>

        <div className="z-20 flex flex-col items-start gap-gutter-lg lg:col-span-3 lg:pt-20">
          <h2
            className={`hero-rise font-headline text-on-surface ${
              isFrench
                ? "text-headline-lg-mobile sm:text-headline-md lg:text-[32px] lg:leading-[1.25]"
                : "text-headline-lg-mobile md:text-headline-lg"
            }`}
            style={{ "--hero-delay": "340ms" } as CSSProperties}
          >
            {hero.sideTitle[0]}
            <br />
            {hero.sideTitle[1]}
          </h2>
          <a
            href="#booking"
            className="hero-rise btn-shine group inline-flex items-center justify-center gap-gutter-sm rounded-full bg-gradient-to-r from-primary to-primary-deep px-gutter-xl py-gutter-md font-label text-label-lg text-on-primary rtl:bg-gradient-to-l"
            style={{ "--hero-delay": "460ms" } as CSSProperties}
          >
            <CalendarIcon className="size-5 transition-transform duration-300 ease-calm group-hover:-rotate-6" />
            <span>{hero.cta}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
