import { EXPERIENCE } from "../lib/portfolioData";

export const Experience = () => {
  return (
    <section
      id="experience"
      data-testid="experience-section"
      className="py-24 sm:py-32 bg-slate-50 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-12 gap-10 mb-14">
          <div className="col-span-12 lg:col-span-4">
            <p className="text-sm tracking-[0.22em] uppercase text-slate-500 font-semibold mb-5">
              04 — Experience
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-tight leading-snug text-slate-900">
              A timeline of work.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8 flex items-end">
            <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
              Internships and engineering roles across full-stack, web, and IoT.
            </p>
          </div>
        </div>

        <ol className="relative border-l border-slate-200 ml-3">
          {EXPERIENCE.map((exp, i) => (
            <li
              key={`${exp.company}-${i}`}
              data-testid={`experience-item-${i}`}
              className="pl-10 pb-14 last:pb-0 relative"
            >
              <span
                className="absolute -left-[9px] top-1 w-4 h-4 bg-white border-2 border-[#1E3A8A] rounded-full"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="font-mono text-xs tracking-widest text-slate-500">
                  {exp.period}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl tracking-tight text-slate-900">
                  {exp.role}
                </h3>
                <span className="text-sm text-[#1E3A8A] font-medium">
                  · {exp.company}
                </span>
              </div>
              <p className="mt-3 text-slate-600 text-base leading-relaxed max-w-3xl">
                {exp.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
