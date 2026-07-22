import { DnaMotif, MoleculeMotif } from "./decor";
import { FadeIn } from "./fade-in";

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-forest px-6 py-16 text-cream sm:px-8 sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <DnaMotif className="absolute -right-4 top-1/2 h-[280px] w-[110px] -translate-y-1/2 text-sage/20 sm:right-6 lg:h-[380px] lg:w-[150px]" />
        <MoleculeMotif className="absolute -left-10 bottom-[-10%] h-52 w-52 text-cream/[0.06]" />
      </div>

      <div className="relative mx-auto max-w-3xl">
        <FadeIn>
          <span className="text-sm font-semibold uppercase tracking-[0.14em] text-sage">
            About BioDesign
          </span>
        </FadeIn>

        <FadeIn delay={0.08}>
          <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Where scientific rigor meets creative craft
          </h2>
        </FadeIn>

        <FadeIn delay={0.16}>
          <div className="mt-8 space-y-5 text-base leading-7 text-cream/80 sm:text-lg sm:leading-8">
            <p>
              BioDesign UTM is a student-led community exploring the
              intersection of biology, healthcare, and design.
            </p>
            <p>
              Through workshops, guest speakers, collaborative projects,
              portfolio-building opportunities, and creative learning
              experiences, members learn how to communicate complex science
              through thoughtful visual design.
            </p>
            <p className="font-medium text-cream">
              Students from every program and every year are welcome. No
              previous experience is required.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
