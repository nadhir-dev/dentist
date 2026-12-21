import Image from "next/image";
import { ArrowIcon, CalendarIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import type { Dictionary } from "@/lib/content/types";

export function Services({ dict }: { dict: Dictionary }) {
  const { services } = dict;

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative isolate flex flex-col justify-center overflow-hidden bg-surface py-section-md lg:min-h-[680px] lg:py-section-lg"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="hero-orb hero-orb-a -start-24 top-1/3 size-[24rem] bg-[radial-gradient(circle_at_30%_30%,rgba(56,155,255,0.42),transparent_70%)] opacity-40" />
        <div className="hero-orb hero-orb-b end-[-5rem] bottom-0 size-[22rem] bg-[radial-gradient(circle_at_50%_50%,rgba(11,95,199,0.4),transparent_70%)] opacity-30" />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-gutter-lg px-gutter-lg sm:gap-gutter-xl sm:px-gutter-xl">
        <SectionHeading
          id="services-title"
          eyebrow={services.eyebrow}
          title={services.title}
          body={services.body}
        />

        <div className="acc-row w-full">
          {services.items.map((service, index) => (
            <Reveal
              key={service.id}
              delay={index * 70}
              className={`acc-item h-full ${
                index === services.items.length - 1
                  ? "col-span-2 md:col-span-1"
                  : ""
              }`}
            >
              <a
                href="#booking"
                className={`acc-card card-lift group relative flex h-full min-h-[15rem] flex-col justify-end overflow-hidden rounded-lg border border-white/20 p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_22px_44px_-28px_rgba(10,50,100,0.6)] lg:min-h-0 ${
                  service.blend
                    ? "bg-gradient-to-b from-cobalt-tint to-cobalt"
                    : "bg-cobalt"
                }`}
              >
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  width={service.blend ? 1024 : 896}
                  height={service.blend ? 1024 : 1200}
                  sizes="(min-width: 1024px) 22vw, (min-width: 768px) 20vw, 45vw"
                  className={`absolute inset-0 size-full transition-transform duration-700 ease-calm ${
                    service.blend
                      ? "object-contain p-2 mix-blend-multiply group-hover:scale-[1.06]"
                      : "object-cover group-hover:scale-[1.08]"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 ${
                    service.blend
                      ? "bg-gradient-to-t from-primary-deep/85 via-primary-deep/15 to-transparent"
                      : "bg-gradient-to-t from-primary-deep/85 via-primary-deep/15 to-transparent"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(255,255,255,0.3),transparent_60%)] opacity-0 transition-opacity duration-500 ease-calm group-hover:opacity-100"
                />

                <div className="acc-panel glass-dark relative z-10 rounded-xl p-3 sm:p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-title text-title-md text-on-cobalt">
                      {service.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="acc-arrow hidden size-8 shrink-0 items-center justify-center rounded-full bg-white/90 text-primary-deep lg:flex"
                    >
                      <ArrowIcon className="size-4 rtl:rotate-180" />
                    </span>
                  </div>
                  <div className="acc-body">
                    <div>
                      <p className="pt-2 font-body text-body-md text-on-cobalt/90 text-pretty">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <a
            href="#booking"
            className="btn-shine group inline-flex items-center justify-center gap-gutter-sm rounded-full bg-gradient-to-r from-primary to-primary-deep px-gutter-xl py-gutter-md font-label text-label-lg text-on-primary rtl:bg-gradient-to-l"
          >
            <CalendarIcon className="size-5 transition-transform duration-300 ease-calm group-hover:-rotate-6" />
            <span>{services.cta}</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
