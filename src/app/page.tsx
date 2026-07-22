import { SiteNav } from "@/components/site-nav";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { UpcomingEvents } from "@/components/upcoming-events";
import { Connect } from "@/components/connect";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main className="flex-1">
        <Hero />
        <About />
        <UpcomingEvents />
        <Connect />
      </main>
      <Footer />
    </>
  );
}
