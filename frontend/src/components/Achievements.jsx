import { ACHIEVEMENTS } from "../lib/portfolioData";

export const Achievements = () => {
  return (
    <section
      id="achievements"
      data-testid="achievements-section"
      className="py-24 sm:py-32 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-12 gap-10 mb-14">
          <div className="col-span-12 lg:col-span-4">
            <p className="text-sm tracking-[0.22em] uppercase text-slate-500 font-semibold mb-5">
              05 — Achievements
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-tight leading-snug text-slate-900">
              Beyond the classroom.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8 flex items-end">
            <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
              Hackathons, leadership, and sport — each one a lesson in shipping
              under constraints.
            </p>
          </div>
        </div>

        <ul className="divide-y divide-slate-200 border-y border-slate-200">
          {ACHIEVEMENTS.map((a, i) => (
            <li
              key={a.title}
              data-testid={`achievement-item-${i}`}
              className="grid grid-cols-12 gap-6 py-8 group"
            >
              <div className="col-span-2 sm:col-span-1 font-serif text-3xl text-slate-300 group-hover:text-[#1E3A8A] transition-colors">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="col-span-10 sm:col-span-4">
                <h3 className="font-sans font-semibold text-slate-900 text-base sm:text-lg">
                  {a.title}
                </h3>
              </div>
              <div className="col-span-12 sm:col-span-7 text-slate-600 text-base leading-relaxed">
                {a.detail}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Achievements;
