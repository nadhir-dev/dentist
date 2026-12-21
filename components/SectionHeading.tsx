import { Reveal } from "@/components/Reveal";

interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  body?: string;
}

export function SectionHeading({ id, eyebrow, title, body }: SectionHeadingProps) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-gutter-sm text-center">
      <Reveal variant="fade">
        <span className="flex items-center gap-gutter-sm font-label text-label-sm text-on-surface-variant">
          <span
            aria-hidden="true"
            className="h-px w-6 bg-gradient-to-r from-transparent to-primary/60"
          />
          {eyebrow}
          <span
            aria-hidden="true"
            className="h-px w-6 bg-gradient-to-l from-transparent to-primary/60"
          />
        </span>
      </Reveal>
      <Reveal variant="blur" delay={70}>
        <h2
          id={id}
          className="font-headline text-headline-lg-mobile text-on-surface text-balance md:text-headline-lg"
        >
          {title}
        </h2>
      </Reveal>
      {body ? (
        <Reveal variant="up" delay={150}>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty md:text-body-md">
            {body}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
