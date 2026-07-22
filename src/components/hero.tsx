import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { InstagramGlyph } from "./social-icons";
import { MoleculeMotif, LeafMotif, CellMotif } from "./decor";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-6 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-32 lg:pt-28 lg:pb-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-[-10%] h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-sage/25 blur-3xl" />
        <div className="absolute right-[-10%] top-[20%] h-[360px] w-[360px] rounded-full bg-navy/10 blur-3xl" />

        <MoleculeMotif className="absolute left-[4%] top-[18%] hidden h-32 w-32 animate-float-slow text-forest/15 md:block" />
        <LeafMotif className="absolute right-[8%] top-[8%] hidden h-28 w-16 animate-float text-sage/35 lg:block" />
        <CellMotif className="absolute left-[10%] bottom-[6%] hidden h-24 w-24 animate-float-slow text-navy/10 md:block" />
      </div>

      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <div
          className="opacity-0 animate-fade-up"
          style={{ animationDelay: "0.05s" }}
        >
          <Image
            src="/brand/logo.png"
            alt="BioDesign UTM logo — a stylized B formed from a molecular structure and leaf, beside a cell icon"
            width={128}
            height={128}
            priority
            className="h-28 w-28 rounded-full shadow-lg shadow-forest/10 sm:h-32 sm:w-32"
          />
        </div>

        <h1
          className="mt-8 text-balance text-5xl font-bold leading-[1.05] tracking-tight text-forest opacity-0 animate-fade-up sm:text-6xl lg:text-7xl"
          style={{ animationDelay: "0.15s" }}
        >
          BioDesign UTM
        </h1>

        <p
          className="mt-5 text-balance text-lg font-medium tracking-[0.01em] text-forest/75 opacity-0 animate-fade-up sm:text-xl"
          style={{ animationDelay: "0.25s" }}
        >
          Where Biology, Design &amp; Communication Meet
        </p>

        <p
          className="mt-6 max-w-2xl text-balance text-base leading-7 text-ink/70 opacity-0 animate-fade-up sm:text-lg sm:leading-8"
          style={{ animationDelay: "0.35s" }}
        >
          BioDesign UTM is a student organization at the University of
          Toronto Mississauga dedicated to exploring biomedical design,
          scientific visualization, medical illustration, medical imaging,
          and healthcare communication through workshops, creative projects,
          guest speakers, and community.
        </p>

        <div
          className="mt-10 flex w-full flex-col items-center gap-4 opacity-0 animate-fade-up sm:w-auto sm:flex-row sm:justify-center"
          style={{ animationDelay: "0.45s" }}
        >
          <a
            href="https://linktr.ee/utmbiodesign"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-7 py-4 text-base font-semibold text-cream shadow-lg shadow-forest/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-forest/30 active:translate-y-0 active:scale-[0.98] sm:w-auto"
          >
            Join Our Community
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>

          <a
            href="https://www.instagram.com/biodesign.utm/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-forest/15 bg-white/60 px-7 py-4 text-base font-semibold text-forest backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-forest/30 hover:bg-white active:translate-y-0 active:scale-[0.98] sm:w-auto"
          >
            <InstagramGlyph className="h-[18px] w-[18px]" />
            Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
