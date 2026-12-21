import Image from "next/image";
import { BookingForm } from "@/components/BookingForm";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { imagePaths } from "@/lib/content";
import type { Dictionary } from "@/lib/content/types";

export function Booking({ dict }: { dict: Dictionary }) {
  const { booking } = dict;

  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="relative overflow-hidden bg-surface py-section-md lg:py-section-lg"
    >
      <div
        aria-hidden="true"
        className="booking-float-a pointer-events-none absolute top-16 -right-24 hidden size-[26rem] items-center justify-center lg:flex"
      >
        <span className="booking-halo absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.95)_0%,rgba(56,155,255,0.26)_44%,rgba(56,155,255,0)_72%)]" />
        <Image
          src={imagePaths.heroTooth}
          alt=""
          width={420}
          height={420}
          sizes="288px"
          className="booking-tooth relative w-72 mix-blend-multiply"
        />
      </div>
      <div
        aria-hidden="true"
        className="booking-float-b pointer-events-none absolute bottom-14 -left-12 hidden size-60 items-center justify-center rounded-full lg:flex"
      >
        <span className="glass booking-halo absolute inset-0 rounded-full" />
        <Image
          src={imagePaths.heroTooth}
          alt=""
          width={240}
          height={240}
          sizes="144px"
          className="booking-tooth-rev relative size-36 object-contain mix-blend-multiply"
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-gutter-lg px-gutter-lg sm:gap-gutter-xl sm:px-gutter-xl">
        <SectionHeading
          id="booking-title"
          eyebrow={booking.eyebrow}
          title={booking.title}
          body={booking.body}
        />
        <Reveal className="w-full">
          <BookingForm dict={dict} />
        </Reveal>
      </div>
    </section>
  );
}
