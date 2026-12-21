import Link from "next/link";
import { ToothIcon } from "@/components/icons";

interface BrandProps {
  name: string;
  tagline: string;
  homeLabel: string;
  href: string;
  variant?: "header" | "footer";
}

export function Brand({
  name,
  tagline,
  homeLabel,
  href,
  variant = "header",
}: BrandProps) {
  const isFooter = variant === "footer";

  return (
    <Link
      href={href}
      aria-label={homeLabel}
      className="-m-1 flex shrink-0 items-center gap-gutter-sm rounded-full p-1"
    >
      <span
        className={`brand-mark flex size-9 items-center justify-center rounded-full ${
          isFooter ? "bg-surface text-primary" : "bg-primary text-on-primary"
        }`}
      >
        <ToothIcon className="size-5" />
      </span>
      {isFooter ? (
        <span className="font-headline text-title-lg text-on-cobalt">
          {name} {tagline}
        </span>
      ) : (
        <span className="flex flex-col">
          <span className="font-headline text-title-lg leading-none text-on-surface">
            {name}
          </span>
          <span className="font-label text-label-sm text-on-surface-variant">
            {tagline}
          </span>
        </span>
      )}
    </Link>
  );
}
