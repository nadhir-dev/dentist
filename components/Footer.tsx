import { Brand } from "@/components/Brand";
import { Reveal } from "@/components/Reveal";
import { clinicContact, localizedPath } from "@/lib/content";
import type { Dictionary, Locale } from "@/lib/content/types";

interface FooterProps {
  dict: Dictionary;
  locale: Locale;
}

export function Footer({ dict, locale }: FooterProps) {
  const { footer } = dict;
  const quickLinks = dict.nav.items.slice(0, 4);
  const socials = [
    { id: "instagram", label: "Instagram" },
    { id: "facebook", label: "Facebook" },
  ] as const;

  return (
    <footer className="bg-cobalt text-on-cobalt">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-gutter-lg px-gutter-lg py-section-md sm:px-gutter-xl md:grid-cols-12 md:gap-gutter-xl">
        <Reveal className="md:col-span-3">
          <Brand
            variant="footer"
            name={dict.brand.name}
            tagline={dict.brand.tagline}
            homeLabel={dict.brand.homeLabel}
            href={localizedPath(locale)}
          />
        </Reveal>

        <Reveal delay={70} className="md:col-span-3">
          <nav
            aria-label={footer.navTitle}
            className="flex flex-wrap items-start gap-gutter-md"
          >
            {quickLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-label text-label-lg text-on-cobalt/90 transition-colors duration-150 hover:text-on-cobalt"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </Reveal>

        <Reveal delay={140} className="flex flex-col gap-gutter-xs md:col-span-2">
          <h2 className="font-label text-label-sm text-on-cobalt">
            {footer.contactTitle}
          </h2>
          <a
            href={clinicContact.phoneHref}
            dir="ltr"
            className="w-fit font-body text-body-md text-on-cobalt tabular-nums transition-colors duration-150 hover:text-on-cobalt/80"
          >
            {clinicContact.phoneDisplay}
          </a>
          <a
            href={clinicContact.emailHref}
            dir="ltr"
            className="w-fit font-body text-body-md break-all text-on-cobalt/90 transition-colors duration-150 hover:text-on-cobalt"
          >
            {clinicContact.email}
          </a>
          <span className="font-body text-body-md text-on-cobalt/90">
            {footer.address}
          </span>
        </Reveal>

        <Reveal delay={210} className="flex flex-col gap-gutter-xs md:col-span-2">
          <h2 className="font-label text-label-sm text-on-cobalt">
            {footer.hoursTitle}
          </h2>
          <span className="font-body text-body-md text-on-cobalt/90 tabular-nums">
            {footer.hoursWeek}
          </span>
          <span className="font-body text-body-md text-on-cobalt/90">
            {footer.hoursFriday}
          </span>
        </Reveal>

        <Reveal delay={280} className="flex flex-col gap-gutter-xs md:col-span-2">
          <h2 className="font-label text-label-sm text-on-cobalt">
            {footer.followTitle}
          </h2>
          {socials.map((social) => {
            const href = clinicContact.socials[social.id];
            return href ? (
              <a
                key={social.id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit font-body text-body-md text-on-cobalt/90 transition-colors duration-150 hover:text-on-cobalt"
              >
                {social.label}
              </a>
            ) : (
              /* TODO(real-data): replace this disabled placeholder with a real profile link. */
              <span
                key={social.id}
                aria-disabled="true"
                className="w-fit font-body text-body-md text-on-cobalt/60"
              >
                {social.label}{" "}
                <span className="font-label text-label-sm text-on-cobalt/50">
                  ({footer.socialsSoon})
                </span>
              </span>
            );
          })}
        </Reveal>
      </div>

      <div className="border-t border-outline-cobalt">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md text-on-cobalt/90 sm:px-gutter-xl">
          <span className="font-label text-label-sm">{footer.copyright}</span>
          {/* TODO(real-data): link to real legal pages once they exist. */}
          <div className="flex items-center gap-gutter-lg">
            <span className="font-label text-label-sm" aria-disabled="true">
              {footer.privacy}
            </span>
            <span className="font-label text-label-sm" aria-disabled="true">
              {footer.terms}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
