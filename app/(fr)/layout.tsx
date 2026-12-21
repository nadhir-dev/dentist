import type { Metadata } from "next";
import "../globals.css";
import { getDictionary } from "@/lib/content";
import { cairo, readex } from "@/lib/fonts";

const dict = getDictionary("fr");

export const metadata: Metadata = {
  title: dict.meta.title,
  description: dict.meta.description,
  alternates: {
    languages: {
      ar: "/",
      fr: "/fr/",
    },
  },
  openGraph: {
    title: dict.meta.title,
    description: dict.meta.description,
    locale: "fr_DZ",
    type: "website",
  },
};

export default function FrenchRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      dir="ltr"
      className={`${cairo.variable} ${readex.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');try{var p=new URLSearchParams(location.search),m=p.get('motion');if(m==='1'||m==='on'||m==='true')sessionStorage.setItem('motion','1');else if(m==='0'||m==='off'||m==='false')sessionStorage.removeItem('motion');if(sessionStorage.getItem('motion')==='1')document.documentElement.classList.add('force-motion');}catch(e){}",
          }}
        />
      </head>
      <body className="flex min-h-svh flex-col bg-surface font-body text-on-surface antialiased">
        {children}
      </body>
    </html>
  );
}
