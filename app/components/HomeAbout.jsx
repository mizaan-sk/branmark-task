import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AboutStats from "./AboutStats";
import GrowthLoop from "./GrowthLoop";

export default function HomeAbout() {
  return (
    <section id="about" className="bg-white px-4 py-16 sm:px-6 md:px-[4vw] md:py-[6vw]">
      <div className="mx-auto max-w-7xl md:max-w-[88vw]">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-[4vw]">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex rounded-full bg-[#FF5914]/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FF5914] md:mb-[1.2vw] md:px-[1vw] md:py-[0.45vw] md:text-[0.85vw]">
              About Rivreach
            </p>
            <h2 className="mb-5 text-3xl font-semibold leading-tight tracking-tight text-[#0B1B3D] sm:text-4xl md:mb-[1.4vw] md:text-[3.2vw] md:leading-[1.1]">
              A founder-led <span className="text-[#FF5914]">360°</span> digital
              marketing agency.
            </h2>
            <p className="mb-8 max-w-xl text-sm leading-7 text-slate-600 sm:text-base md:mb-[2vw] md:text-[1.15vw] md:leading-[1.8]">
              Based in Navi Mumbai. We plan, run and measure your growth
              ourselves, and use AI to move faster on data, testing and
              optimisation. Every rupee is judged on one thing: revenue.
            </p>
            <Link
              href="/about"
              className="about-primary-button w-full min-[481px]:w-fit"
            >
              Learn More
              <ArrowRight
                className="h-4 w-4 md:h-[1.2vw] md:w-[1.2vw]"
                aria-hidden="true"
              />
            </Link>
          </div>
          <GrowthLoop />
        </div>
        <AboutStats className="mt-12 md:mt-[4vw]" />
      </div>
    </section>
  );
}
