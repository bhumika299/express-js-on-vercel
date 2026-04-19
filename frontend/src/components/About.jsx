import { ABOUT, PROFILE_IMG } from "../lib/portfolioData";

export const About = () => {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="py-24 sm:py-32 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-12 gap-10 lg:gap-16">
        <div className="col-span-12 lg:col-span-4">
          <p className="text-sm tracking-[0.22em] uppercase text-slate-500 font-semibold mb-5">
            01 — About
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-tight leading-snug text-slate-900">
            A student engineer with a bias toward shipping.
          </h2>
          <div className="mt-8 hidden lg:block">
            <img
              src={PROFILE_IMG}
              alt="Bhumika Samarth"
              data-testid="about-profile-image"
              className="w-full h-[420px] object-cover"
            />
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <p
            data-testid="about-summary"
            className="text-lg text-slate-700 leading-relaxed"
          >
            {ABOUT.summary}
          </p>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-0 border-t border-slate-200">
            {ABOUT.highlights.map((h, i) => (
              <div
                key={h.label}
                data-testid={`about-highlight-${i}`}
                className={`py-8 sm:py-10 sm:px-6 ${
                  i !== 0 ? "sm:border-l border-slate-200" : ""
                } ${i !== 0 ? "border-t sm:border-t-0 border-slate-200" : ""}`}
              >
                <div className="font-serif text-5xl text-[#1E3A8A] leading-none">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="mt-4 text-xs tracking-[0.22em] uppercase text-slate-500 font-semibold">
                  {h.label}
                </div>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {h.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 lg:hidden">
            <img
              src={PROFILE_IMG}
              alt="Bhumika Samarth"
              className="w-full h-80 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
