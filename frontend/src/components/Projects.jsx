import { useEffect, useState } from "react";
import axios from "axios";
import { ArrowUpRight, Github } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    axios
      .get(`${API}/projects`)
      .then((res) => {
        if (mounted) {
          setProjects(res.data || []);
          setLoading(false);
        }
      })
      .catch((e) => {
        if (mounted) {
          setError("Unable to load projects.");
          setLoading(false);
        }
        console.error(e);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section
      id="projects"
      data-testid="projects-section"
      className="py-24 sm:py-32 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-12 gap-10 mb-14">
          <div className="col-span-12 lg:col-span-4">
            <p className="text-sm tracking-[0.22em] uppercase text-slate-500 font-semibold mb-5">
              03 — Selected Work
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-tight leading-snug text-slate-900">
              Projects.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8 flex items-end">
            <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
              A curated set of academic, professional, and personal builds —
              fetched live from the portfolio backend.
            </p>
          </div>
        </div>

        {loading && (
          <div data-testid="projects-loading" className="py-16 text-slate-500 text-sm">
            Loading projects…
          </div>
        )}
        {error && (
          <div data-testid="projects-error" className="py-16 text-red-600 text-sm">
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-12 gap-8 lg:gap-12">
            {projects.map((p, i) => {
              // Alternate spans for editorial feel
              const span = i % 3 === 0 ? "lg:col-span-7" : "lg:col-span-5";
              const offset = i % 3 === 2 ? "lg:col-start-5" : "";
              return (
                <article
                  key={p.id}
                  data-testid={`project-card-${p.id}`}
                  className={`col-span-12 ${span} ${offset} group`}
                >
                  {p.image_url && (
                    <div className="overflow-hidden border border-slate-200 mb-6">
                      <img
                        src={p.image_url}
                        alt={p.title}
                        className="w-full h-64 sm:h-80 object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="flex items-baseline justify-between gap-4">
                    <h3
                      data-testid={`project-title-${p.id}`}
                      className="font-serif text-2xl sm:text-3xl tracking-tight text-slate-900"
                    >
                      {p.title}
                    </h3>
                    {p.github_link && (
                      <a
                        href={p.github_link}
                        target="_blank"
                        rel="noreferrer"
                        data-testid={`project-github-${p.id}`}
                        aria-label={`${p.title} GitHub`}
                        className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 text-sm transition-colors"
                      >
                        <Github className="h-4 w-4" />
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <p className="mt-3 text-slate-600 text-base leading-relaxed max-w-2xl">
                    {p.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {(p.tech_stack || []).map((t) => (
                      <span
                        key={t}
                        className="font-mono text-xs text-slate-600 border-b border-slate-300 pb-0.5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
