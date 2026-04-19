import { SKILLS } from "../lib/portfolioData";

export const Skills = () => {
  return (
    <section
      id="skills"
      data-testid="skills-section"
      className="py-24 sm:py-32 bg-slate-50 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-12 gap-10 mb-14">
          <div className="col-span-12 lg:col-span-4">
            <p className="text-sm tracking-[0.22em] uppercase text-slate-500 font-semibold mb-5">
              02 — Skills
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-tight leading-snug text-slate-900">
              A practical toolkit.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8 flex items-end">
            <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
              Selected technologies, languages, and competencies used across
              academic projects, internships, and community work.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 border border-slate-200">
          {SKILLS.map((group) => (
            <div
              key={group.category}
              data-testid={`skill-group-${group.category.toLowerCase().replace(/\s+/g, "-")}`}
              className="bg-white p-8"
            >
              <div className="flex items-baseline justify-between mb-6">
                <h3 className="font-serif text-xl tracking-tight text-slate-900">
                  {group.category}
                </h3>
                <span className="font-mono text-xs text-slate-400">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    data-testid={`skill-tag-${item.toLowerCase().replace(/\s+/g, "-")}`}
                    className="inline-flex items-center border border-slate-200 bg-white text-slate-700 text-sm px-3 py-1.5 hover:border-slate-900 hover:text-slate-900 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
