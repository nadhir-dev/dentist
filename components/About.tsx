import Image from "next/image";
import { CountUp } from "@/components/CountUp";
import { Reveal } from "@/components/Reveal";
import { imagePaths } from "@/lib/content";
import type { Dictionary } from "@/lib/content/types";

export function About({ dict }: { dict: Dictionary }) {
  const { about } = dict;

  return (
    <section id="about" aria-labelledby="about-title" className="bg-surface py-gutter-md">
      <div className="mx-auto max-w-[1400px] px-gutter-md sm:px-gutter-lg">
        <Reveal variant="zoom">
          <div className="on-dark relative flex min-h-[560px] flex-col justify-between gap-gutter-xl overflow-hidden rounded-xl bg-cobalt p-gutter-lg text-on-cobalt sm:p-section-md md:min-h-[620px]">
            <Image
              src={imagePaths.aboutClinic}
              alt={about.imageAlt}
              fill
              sizes="(min-width: 1400px) 1352px, 100vw"
              className="about-kenburns object-cover opacity-35"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-primary-deep/90 via-cobalt/75 to-cobalt/65"
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-gutter-lg md:flex-row">
              <div className="flex max-w-xl flex-col gap-gutter-md">
                <h2
                  id="about-title"
                  className="font-headline text-headline-lg-mobile text-on-cobalt text-balance md:text-headline-lg"
                >
                  {about.title}
                </h2>
                <p className="font-body text-body-lg text-on-cobalt/90 text-pretty md:text-body-md">
                  {about.body}
                </p>
              </div>
              <span className="font-label text-label-sm tracking-wider text-on-cobalt/80 uppercase">
                {about.eyebrow}
              </span>
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-gutter-md pt-gutter-lg lg:grid-cols-4 lg:pt-gutter-xl">
              {about.stats.map((stat, index) => (
                <Reveal key={stat.id} delay={index * 80} className="h-full">
                  <div className="stat-glass flex h-full flex-col gap-gutter-xs rounded-lg p-gutter-md sm:p-gutter-lg">
                    <span
                      dir="ltr"
                      className="font-headline text-title-lg text-on-cobalt tabular-nums md:text-headline-lg"
                    >
                      <CountUp value={stat.value} />
                    </span>
                    <span className="font-body text-body-md text-on-cobalt/90">
                      {stat.label}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
