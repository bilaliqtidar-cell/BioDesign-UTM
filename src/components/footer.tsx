import Image from "next/image";
import { InstagramGlyph, LinktreeGlyph } from "./social-icons";
import { LeafMotif } from "./decor";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-cream/10 bg-navy px-6 py-14 text-cream sm:px-8">
      <LeafMotif
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-6 h-40 w-24 text-cream/[0.05]"
      />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center">
          <Image
            src="/brand/logo.png"
            alt="BioDesign UTM logo"
            width={44}
            height={44}
            className="h-11 w-11 rounded-full"
          />
          <div>
            <p className="text-sm font-semibold tracking-tight">
              BioDesign UTM
            </p>
            <p className="text-xs text-cream/70">
              University of Toronto Mississauga
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://linktr.ee/utmbiodesign"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="BioDesign UTM on Linktree"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:border-sage hover:text-sage"
          >
            <LinktreeGlyph className="h-[18px] w-[18px]" />
          </a>
          <a
            href="https://www.instagram.com/biodesign.utm/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="BioDesign UTM on Instagram"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:border-sage hover:text-sage"
          >
            <InstagramGlyph className="h-[18px] w-[18px]" />
          </a>
        </div>

        <p className="text-xs text-cream/70">© 2026 BioDesign UTM</p>
      </div>
    </footer>
  );
}
