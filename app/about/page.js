import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Eye,
  FlaskConical,
  MessageCircle,
  MessageSquareText,
  RefreshCw,
  Rocket,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import GrowthLoop from "../components/GrowthLoop";
import AboutStats from "../components/AboutStats";
import Reveal from "../components/Reveal";
import { pageMetadata, WHATSAPP_URL } from "../lib/site";

export const metadata = pageMetadata({
  title: "About Rivreach | Founder-Led 360° Digital Marketing Agency in Navi Mumbai",
  description:
    "Rivreach is a founder-led 360° digital marketing agency in Navi Mumbai. We plan, run and measure your growth ourselves, with clear reports and no black boxes.",
  path: "/about/",
});

const comparison = [
  ["Who you work with", "An account manager passing messages along", "The founders who run your campaigns"],
  ["Reporting", "Dense decks full of vanity metrics", "Clear numbers on spend, results and next steps"],
  ["When results dip", "Explained away next month", "You hear it from us first, with a fix"],
  ["Use of AI", "A buzzword on the website", "Faster analysis and testing, with people making the calls"],
];

const promises = [
  ["Proof over promises", "You see the numbers behind every claim."],
  ["No black boxes", "Full transparency on spend and results."],
  ["Straight talk", "If something isn't working, we say so."],
  ["Smarter, not lazier", "AI speeds up the work. It never replaces judgment."],
];

const clients = [
  ["Classic Paramount", "/assets/clients/classic-paramount-logo.webp"],
  ["Radcliffe", "/assets/clients/radcliffe-education-logo.webp"],
  ["Kotak Home Loan", "/assets/clients/kotak-home-loan-logo.webp"],
  ["Beshak", "/assets/clients/beshak-logo.webp"],
  ["StoxBox", "/assets/clients/stoxbox-logo.webp"],
  ["Makons", "/assets/clients/makons-logo.webp"],
  ["Doriaana", "/assets/clients/doriaana-logo.webp"],
  ["Birch", "/assets/clients/birch-logo.webp"],
  ["The Manali Bungee", "/assets/clients/manali-bungee-logo.webp"],
  ["AirVear", "/assets/clients/airvear-logo.webp"],
  ["KOA", "/assets/clients/koa-logo.webp"],
  ["Bungalow 21", "/assets/clients/bungalow-21-logo.webp"],
  ["NSD", "/assets/clients/nsd-logo.webp"],
  ["Pack O Mat", "/assets/clients/pack-o-mat-logo.webp"],
  ["Bumpers", "/assets/clients/bumpers-logo.webp"],
  ["Cocoland Toys", "/assets/clients/cocoland-toys-logo.webp"],
];

const processSteps = [
  {
    number: "01",
    name: "Audit",
    timing: "Before spending",
    icon: SearchCheck,
    description:
      "We study your audience, offer and numbers first, then pick the channels with the best return.",
  },
  {
    number: "02",
    name: "Launch",
    timing: "Within 48 hours",
    icon: Rocket,
    description:
      "Campaigns, creative and landing pages go live, and traffic starts reaching your site.",
  },
  {
    number: "03",
    name: "Test",
    timing: "Weeks 1 to 4",
    icon: FlaskConical,
    description:
      "We split-test creatives and audiences to find what actually converts.",
  },
  {
    number: "04",
    name: "Scale",
    timing: "Ongoing",
    icon: TrendingUp,
    description:
      "Budget moves behind the winners, and you get clear reports on what we do next.",
  },
];

const promiseIcons = [ShieldCheck, Eye, MessageSquareText, Sparkles];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-3xl md:mb-[3vw] md:max-w-[60vw]">
      {eyebrow && (
        <p className="mb-3 inline-flex rounded-full bg-[#FF5914]/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FF5914] md:mb-[0.8vw] md:px-[1vw] md:py-[0.45vw] md:text-[0.85vw]">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#0B1B3D] sm:text-4xl md:text-[3vw]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base md:mt-[1.2vw] md:text-[1.1vw] md:leading-[1.8]">
          {description}
        </p>
      )}
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="about-page min-h-screen bg-white text-[#1E293B]">
      <Navbar />

      <section className="relative overflow-hidden bg-white bg-[radial-gradient(ellipse_at_85%_0%,rgba(72,14,216,0.08),transparent_44%)] px-4 pb-14 pt-22 sm:px-6 md:px-[4vw] md:pb-[5vw] md:pt-[7vw]">
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 md:max-w-[88vw] md:grid-cols-2 md:gap-[4vw]">
          <Reveal>
            <p className="mb-4 inline-flex rounded-full bg-[#FF5914]/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FF5914] md:mb-[1.2vw] md:px-[1vw] md:py-[0.45vw] md:text-[0.85vw]">
              About Rivreach
            </p>
            <h1 className="mb-5 max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight text-[#0B1B3D] sm:text-5xl md:mb-[1.4vw] md:text-[4.5vw]">
              A founder-led <span className="text-[#FF5914]">360°</span>{" "}
              digital marketing agency.
            </h1>
            <p className="mb-8 max-w-xl text-sm leading-7 text-slate-600 sm:text-base md:mb-[2vw] md:text-[1.25vw] md:leading-[1.7]">
              Based in Navi Mumbai. We plan, run and measure your growth
              ourselves, and use AI to move faster on data, testing and
              optimisation. Every rupee is judged on one thing: revenue.
            </p>
            <div className="flex flex-col gap-3 min-[480px]:flex-row md:gap-[1vw]">
              <Link href="/#contact" className="about-primary-button w-full min-[480px]:w-fit">
                Book a Strategy Call
                <ArrowRight
                  className="h-4 w-4 md:h-[1.2vw] md:w-[1.2vw]"
                  aria-hidden="true"
                />
              </Link>
              <Link href="/#proof" className="about-secondary-button w-full min-[480px]:w-fit">
                See Our Work
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <GrowthLoop />
          </Reveal>
        </div>
      </section>

      <section aria-label="Rivreach at a glance" className="bg-white px-4 py-6 sm:px-6 md:px-[4vw] md:py-[1.5vw]">
        <div className="mx-auto max-w-7xl md:max-w-[88vw]">
          <AboutStats />
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 md:px-[4vw] md:py-[6vw]">
        <div className="mx-auto grid max-w-7xl items-start gap-8 md:max-w-[88vw] md:grid-cols-2 md:gap-[4vw]">
          <Reveal>
            <blockquote className="border-l-4 border-[#FF5914] pl-6 text-3xl font-semibold leading-snug tracking-tight text-[#0B1B3D] sm:text-4xl md:border-l-[0.28vw] md:pl-[1.6vw] md:text-[3vw]">
              “Growth shouldn&apos;t be a guessing game, and your reports
              shouldn&apos;t be a mystery.”
            </blockquote>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-4 text-sm leading-7 text-slate-600 sm:text-base md:space-y-[1.2vw] md:text-[1.1vw] md:leading-[1.8]">
              <p>
                Marketing gets better when someone is accountable for the
                result. So we tie every channel, campaign, and creative to a
                number that matters to your business: leads, sales or return on
                ad spend.
              </p>
              <p>
                When something works, we scale it. When it doesn&apos;t, we tell
                you first and fix it.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F8FAFC] px-4 py-16 sm:px-6 md:px-[4vw] md:py-[6vw]">
        <div className="mx-auto max-w-7xl md:max-w-[88vw]">
          <Reveal>
            <SectionHeading
              eyebrow="How we work"
              title={
                <>
                  A simple loop that keeps{" "}
                  <span className="text-[#FF5914]">results climbing.</span>
                </>
              }
            />
          </Reveal>
          <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 md:gap-[2vw] lg:gap-[1.4vw]">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08} className="relative">
                <article className="group relative h-full rounded-2xl border border-[#E8EAF0] bg-white p-5 shadow-[0_10px_35px_rgba(11,27,61,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5914]/40 hover:shadow-[0_18px_42px_rgba(11,27,61,0.1)] md:min-h-[19vw] md:rounded-[1.2vw] md:p-[1.6vw]">
                  <div className="relative z-10 mb-5 flex items-center justify-between md:mb-[1.6vw]">
                    <span className="process-number">{step.number}</span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#480ED8]/[0.07] text-[#480ED8] transition-colors group-hover:bg-[#FF5914]/10 group-hover:text-[#FF5914] md:h-[3.2vw] md:w-[3.2vw] md:rounded-[0.8vw]">
                      <step.icon className="h-5 w-5 md:h-[1.35vw] md:w-[1.35vw]" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 md:mb-[0.35vw] md:text-[clamp(0.65rem,0.7vw,0.75rem)]">
                    Phase {step.number}
                  </p>
                  <h3 className="mb-3 text-xl font-semibold text-[#0B1B3D] md:mb-[0.8vw] md:text-[clamp(1.15rem,1.4vw,1.5rem)]">{step.name}</h3>
                  <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#FFF3ED] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#D94B0D] md:mb-[0.9vw] md:px-[0.8vw] md:py-[0.4vw] md:text-[clamp(0.65rem,0.7vw,0.8rem)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF5914]" aria-hidden="true" />
                    {step.timing}
                  </p>
                  <p className="text-sm leading-6 text-slate-600 md:text-[clamp(0.875rem,0.92vw,1rem)] md:leading-[1.7]">{step.description}</p>
                  {index < processSteps.length - 1 && (
                    <ArrowRight
                      className="about-process-arrow"
                      aria-hidden="true"
                    />
                  )}
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mx-auto mt-8 flex max-w-xl items-center justify-center gap-3 rounded-full border border-[#E8EAF0] bg-white px-5 py-3 text-center shadow-[0_6px_20px_rgba(11,27,61,0.035)] md:mt-[2vw] md:gap-[0.8vw] md:px-[1.4vw] md:py-[0.8vw]">
            <RefreshCw className="h-4 w-4 shrink-0 text-[#FF5914] md:h-[1vw] md:w-[1vw]" aria-hidden="true" />
            <p className="text-xs font-medium text-slate-600 md:text-[clamp(0.75rem,0.85vw,0.9rem)]">
              Learn from every test. Take the next win back to the audit.
            </p>
          </div>
        </div>
      </section>
{/*
      <section className="px-4 py-16 sm:px-6 md:px-[4vw] md:py-[6vw]">
        <div className="mx-auto max-w-7xl md:max-w-[88vw]">
          <Reveal>
            <SectionHeading
              eyebrow="Why Rivreach"
              title="What working with us feels like."
            />
          </Reveal>
          <div className="hidden overflow-hidden rounded-2xl border border-[#E8EAF0] md:block">
            <div className="grid grid-cols-[0.8fr_1.1fr_1.1fr] bg-[#F8FAFC] text-sm font-semibold text-[#0B1B3D] md:text-[1vw]">
              <div className="p-5 md:p-[1.3vw]">The difference</div>
              <div className="p-5 md:p-[1.3vw]">Typical agency</div>
              <div className="bg-[#FF5914] p-5 text-white md:p-[1.3vw]">Rivreach</div>
            </div>
            {comparison.map(([topic, typical, rivreach]) => (
              <div key={topic} className="grid grid-cols-[0.8fr_1.1fr_1.1fr] border-t border-[#E8EAF0] text-sm md:text-[1vw]">
                <div className="p-5 font-semibold text-[#0B1B3D] md:p-[1.3vw]">{topic}</div>
                <div className="p-5 leading-6 text-slate-500 md:p-[1.3vw] md:leading-[1.6]">{typical}</div>
                <div className="border-l border-[#FF5914]/10 bg-[#FFF7F3] p-5 leading-6 text-[#0B1B3D] md:p-[1.3vw] md:leading-[1.6]">{rivreach}</div>
              </div>
            ))}
          </div>
          <div className="grid gap-4 md:hidden">
            {comparison.map(([topic, typical, rivreach]) => (
              <article key={topic} className="rounded-2xl border border-[#E8EAF0] p-5">
                <h3 className="mb-4 font-semibold text-[#0B1B3D]">{topic}</h3>
                <div className="mb-3">
                  <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">Typical agency</p>
                  <p className="text-sm leading-6 text-slate-600">{typical}</p>
                </div>
                <div className="rounded-xl bg-[#FFF7F3] p-4">
                  <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[#FF5914]">Rivreach</p>
                  <p className="text-sm leading-6 text-[#0B1B3D]">{rivreach}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section> */}

      <section className="relative overflow-hidden bg-[#F8FAFC] px-4 py-16 sm:px-6 md:px-[4vw] md:py-[6vw]">
        <div className="mx-auto max-w-7xl md:max-w-[88vw]">
          <Reveal>
            <SectionHeading
              eyebrow="What we stand for"
              title="The principles behind every decision."
            />
          </Reveal>
          <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 md:gap-[1.2vw]">
            {promises.map(([title, description], index) => (
              <Reveal key={title} delay={index * 0.07}>
                <PrincipleCard
                  title={title}
                  description={description}
                  index={index}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 md:px-[4vw] md:py-[6vw]">
        <div className="mx-auto max-w-7xl md:max-w-[88vw]">
          <div className="mb-10 max-w-3xl md:mb-[3vw]">
            <SectionHeading
              eyebrow="Our leadership"
              title={
                <>
                  The founders behind your{" "}
                  <span className="text-[#FF5914]">growth.</span>
                </>
              }
              description="Two performance marketers from Navi Mumbai who spent years inside ad accounts for finance, education, real estate and e-commerce brands."
            />
          </div>
          <div className="mx-auto grid max-w-4xl gap-5 md:max-w-[76vw] md:grid-cols-2 md:gap-[1.5vw]">
            <Reveal>
              <article className="h-full rounded-2xl border border-[#E8EAF0] border-t-4 border-t-[#FF5914] bg-[#F8FAFC] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(11,27,61,0.1)] md:rounded-[1.2vw] md:border-t-[0.28vw] md:p-[2vw]">
                <div className="mb-6 flex items-center justify-between md:mb-[2vw]">
                  <span className="text-4xl font-semibold tracking-tight text-[#480ED8]/20 md:text-[4vw]">01</span>
                  <span className="rounded-full bg-[#FF5914]/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#FF5914] md:px-[0.9vw] md:py-[0.45vw] md:text-[0.75vw]">
                    Co-Founder
                  </span>
                </div>
                <h3 className="mb-3 text-2xl font-semibold text-[#0B1B3D] md:mb-[0.8vw] md:text-[2vw]">
                  Siddhant Kedare
                </h3>
                <div className="mb-4 h-0.5 w-10 rounded-full bg-[#480ED8] md:mb-[1vw] md:h-[0.15vw] md:w-[2.6vw]" />
                <p className="text-sm leading-6 text-slate-600 md:text-[1vw] md:leading-[1.7]">
                  A paid media specialist who turns data into clear decisions on where every rupee goes.
                </p>
              </article>
            </Reveal>
            <Reveal delay={0.1}>
              <article className="h-full rounded-2xl border border-[#E8EAF0] border-t-4 border-t-[#480ED8] bg-[#F8FAFC] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(11,27,61,0.1)] md:rounded-[1.2vw] md:border-t-[0.28vw] md:p-[2vw]">
                <div className="mb-6 flex items-center justify-between md:mb-[2vw]">
                  <span className="text-4xl font-semibold tracking-tight text-[#FF5914]/20 md:text-[4vw]">02</span>
                  <span className="rounded-full bg-[#480ED8]/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#480ED8] md:px-[0.9vw] md:py-[0.45vw] md:text-[0.75vw]">
                    Co-Founder
                  </span>
                </div>
                <h3 className="mb-3 text-2xl font-semibold text-[#0B1B3D] md:mb-[0.8vw] md:text-[2vw]">
                  Vinayak Kale
                </h3>
                <div className="mb-4 h-0.5 w-10 rounded-full bg-[#FF5914] md:mb-[1vw] md:h-[0.15vw] md:w-[2.6vw]" />
                <p className="text-sm leading-6 text-slate-600 md:text-[1vw] md:leading-[1.7]">
                  A performance marketer who builds the plan, leads the team and keeps clients informed end to end.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] px-4 py-16 sm:px-6 md:px-[4vw] md:py-[5vw]">
        <div className="mx-auto max-w-7xl md:max-w-[88vw]">
          <Reveal>
            <SectionHeading
              eyebrow="Trusted by brands ready to scale"
              title="Good work grows through good partnerships."
            />
          </Reveal>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-[1vw]">
            {clients.map(([name, src]) => (
              <div key={name} className="flex h-20 w-[calc(50%-0.5rem)] items-center justify-center rounded-xl border border-[#E8EAF0] bg-white p-4 sm:w-40 md:h-[5.5vw] md:w-[11vw] md:rounded-[0.8vw] md:p-[1vw]">
                <Image
                  src={src}
                  alt={`${name} logo`}
                  width={180}
                  height={72}
                  unoptimized
                  loading="lazy"
                  decoding="async"
                  className="h-auto max-h-12 w-auto max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-12 sm:px-6 md:px-[4vw] md:py-[4vw]">
        <div className="about-closing-cta mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 rounded-2xl px-6 py-10 md:max-w-[88vw] md:gap-[2vw] md:rounded-[1.4vw] md:px-[2.6vw] md:py-[2.8vw]">
          <h2 className="max-w-2xl text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-[3vw] md:leading-[1.15]">
            Tell us the result you want. We&apos;ll build the engine to get you there.
          </h2>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row md:gap-[0.8vw]">
            <Link href="/#contact" className="about-cta-button w-full min-[480px]:w-fit">
              Book a Strategy Call
              <ArrowRight className="h-4 w-4 md:h-[1.2vw] md:w-[1.2vw]" aria-hidden="true" />
            </Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="about-cta-secondary w-full min-[480px]:w-fit">
              <MessageCircle className="h-4 w-4 md:h-[1.2vw] md:w-[1.2vw]" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
          <p className="w-full text-xs text-white/60 md:text-[0.85vw]">
            No pushy sales, just strategy.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function PrincipleCard({ title, description, index }) {
  const Icon = promiseIcons[index];

  return (
    <article className="group relative h-full overflow-hidden rounded-2xl border border-[#E6E9F0] bg-white p-5 shadow-[0_8px_28px_rgba(11,27,61,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5914]/35 hover:shadow-[0_16px_38px_rgba(11,27,61,0.08)] md:rounded-[1.1vw] md:p-[1.6vw]">
      <div className="mb-5 flex items-center justify-between md:mb-[1.4vw]">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3ED] text-[#FF5914] transition-colors group-hover:bg-[#FF5914] group-hover:text-white md:h-[3.2vw] md:w-[3.2vw] md:rounded-[0.8vw]">
          <Icon className="h-5 w-5 md:h-[1.35vw] md:w-[1.35vw]" aria-hidden="true" />
        </span>
        <span className="text-xs font-bold tracking-[0.16em] text-slate-300 md:text-[clamp(0.7rem,0.8vw,0.8rem)]">
          0{index + 1} / 04
        </span>
      </div>
      <h3 className="mb-2 text-lg font-semibold text-[#0B1B3D] md:mb-[0.55vw] md:text-[clamp(1.05rem,1.25vw,1.4rem)]">{title}</h3>
      <p className="max-w-md text-sm leading-6 text-slate-600 md:text-[clamp(0.875rem,0.92vw,1rem)] md:leading-[1.7]">{description}</p>
      <div className="mt-5 h-1 w-12 rounded-full bg-gradient-to-r from-[#FF5914] to-[#480ED8] md:mt-[1.4vw] md:w-[3vw]" aria-hidden="true" />
    </article>
  );
}
