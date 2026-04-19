import { Button } from "./ui/button";
import { PROFILE, HERO_BG } from "../lib/portfolioData";
import { ArrowDown, Download } from "lucide-react";

export const Hero = () => {
  const scrollTo = (id) => () => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative pt-20 pb-24 sm:pt-28 sm:pb-32 overflow-hidden"
    >
      {/* Background image layer */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={HERO_BG}
          alt=""
          className="w-full h-full object-cover opacity-[0.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/80 to-white" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-12 gap-8 items-start">
        <div className="col-span-12 lg:col-span-9">
          <p
            data-testid="hero-eyebrow"
            className="text-sm tracking-[0.22em] uppercase text-slate-500 font-semibold mb-6"
          >
            Portfolio — MMXXV
          </p>
          <h1
            data-testid="hero-name"
            className="font-serif text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.05] text-slate-900"
          >
            {PROFILE.name}.
          </h1>
          <p
            data-testid="hero-title"
            className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl leading-relaxed"
          >
            {PROFILE.title}. {PROFILE.tagline}.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button
              data-testid="hero-view-work-btn"
              onClick={scrollTo("projects")}
              className="rounded-none h-11 px-6 bg-[#1E3A8A] hover:bg-[#1E40AF] text-white text-sm tracking-wide"
            >
              View Work
              <ArrowDown className="ml-1 h-4 w-4" />
            </Button>
            <a
              href="/resume.pdf"
              download
              data-testid="hero-resume-btn"
              className="inline-flex items-center gap-2 h-11 px-6 border border-slate-300 text-slate-900 text-sm tracking-wide hover:border-slate-900 transition-colors"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
            <Button
              data-testid="hero-contact-btn"
              variant="ghost"
              onClick={scrollTo("contact")}
              className="rounded-none h-11 px-6 text-slate-900 text-sm tracking-wide hover:bg-slate-100"
            >
              Contact
            </Button>
          </div>
        </div>

        <div className="hidden lg:flex col-span-3 justify-end items-start pt-4">
          <div className="text-right space-y-4">
            <div className="text-xs tracking-[0.22em] uppercase text-slate-500 font-semibold">
              Based in
            </div>
            <div className="font-serif text-2xl text-slate-900">Maharashtra, IN</div>
            <div className="w-16 h-px bg-slate-300 ml-auto" />
            <div className="text-xs tracking-[0.22em] uppercase text-slate-500 font-semibold">
              Focus
            </div>
            <div className="text-sm text-slate-700">
              Data Science · Full-Stack · IoT
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
