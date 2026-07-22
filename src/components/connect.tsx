import { ArrowRight } from "lucide-react";
import { InstagramGlyph, LinktreeGlyph } from "./social-icons";
import { FadeIn } from "./fade-in";

const CARDS = [
  {
    icon: LinktreeGlyph,
    title: "Linktree",
    description: "Everything BioDesign in one place.",
    cta: "Visit Linktree",
    href: "https://linktr.ee/utmbiodesign",
  },
  {
    icon: InstagramGlyph,
    title: "Instagram",
    description: "Follow our journey as we build BioDesign UTM.",
    cta: "@biodesign.utm",
    href: "https://www.instagram.com/biodesign.utm/",
  },
];

export function Connect() {
  return (
    <section id="connect" className="px-6 py-16 sm:px-8 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-4xl">
        <FadeIn className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.14em] text-forest/75">
            Connect
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-forest sm:text-5xl">
            Let&apos;s stay in touch
          </h2>
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {CARDS.map(({ icon: Icon, title, description, cta, href }, i) => (
            <FadeIn delay={i * 0.1} key={title}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-3xl border border-forest/10 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-forest/20 hover:shadow-xl hover:shadow-forest/10"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-cream transition-colors duration-300 group-hover:bg-sage group-hover:text-forest">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight text-forest">
                  {title}
                </h3>
                <p className="mt-2 text-base leading-6 text-ink/65">
                  {description}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                  {cta}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
