import { Calendar } from "lucide-react";
import { MoleculeMotif } from "./decor";
import { FadeIn } from "./fade-in";

export function UpcomingEvents() {
  return (
    <section
      id="events"
      className="relative px-6 py-16 sm:px-8 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-4xl">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-forest/10 bg-white/60 p-10 shadow-xl shadow-forest/5 backdrop-blur-xl sm:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <Calendar
                className="absolute -right-6 -top-6 h-40 w-40 text-forest/[0.05] sm:h-48 sm:w-48"
                strokeWidth={1}
              />
              <MoleculeMotif className="absolute -bottom-8 -left-8 h-40 w-40 text-sage/15" />
            </div>

            <div className="relative flex flex-col items-center text-center">
              <span
                aria-hidden="true"
                className="text-4xl"
              >
                🚧
              </span>
              <h2 className="mt-5 text-3xl font-bold tracking-tight text-forest sm:text-4xl">
                Upcoming Events
              </h2>
              <span className="mt-4 inline-flex items-center rounded-full bg-sage/25 px-4 py-1.5 text-sm font-semibold tracking-[0.01em] text-forest">
                Coming Soon
              </span>
              <p className="mt-6 max-w-xl text-balance text-base leading-7 text-ink/70 sm:text-lg sm:leading-8">
                We&apos;re currently preparing our inaugural lineup of
                workshops, guest speakers, networking events, portfolio
                sessions, collaborative projects, and creative activities for
                the 2026–2027 academic year.
              </p>
              <p className="mt-4 max-w-xl text-balance text-base leading-7 text-ink/70 sm:text-lg sm:leading-8">
                Join our community or follow us on Instagram to be the first
                to know when events are announced.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
