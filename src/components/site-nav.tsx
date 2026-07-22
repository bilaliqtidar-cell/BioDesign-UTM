import Image from "next/image";
import Link from "next/link";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#events", label: "Events" },
  { href: "#connect", label: "Connect" },
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-cream/80 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3 sm:px-8"
      >
        <Link
          href="#top"
          className="flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
        >
          <Image
            src="/brand/logo.png"
            alt="BioDesign UTM logo"
            width={36}
            height={36}
            className="h-9 w-9 rounded-full"
            priority
          />
          <span className="text-[15px] font-semibold tracking-tight text-forest">
            BioDesign UTM
          </span>
        </Link>

        <ul className="hidden items-center gap-8 sm:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-ink/70 transition-colors hover:text-forest"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="https://linktr.ee/utmbiodesign"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-forest px-4 py-2 text-sm font-semibold text-cream transition-all hover:bg-forest/90 hover:shadow-md hover:shadow-forest/20 active:scale-95 sm:px-5"
        >
          Join Us
        </a>
      </nav>
    </header>
  );
}
