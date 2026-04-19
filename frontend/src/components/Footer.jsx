import { PROFILE } from "../lib/portfolioData";

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer
      data-testid="site-footer"
      className="border-t border-slate-200 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="font-serif text-lg text-slate-900">
            {PROFILE.name}<span className="text-[#1E3A8A]">.</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            © {year} — Designed &amp; built with clarity.
          </p>
        </div>
        <div className="flex items-center gap-6 text-sm text-slate-600">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="link-underline">
            GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="link-underline">
            LinkedIn
          </a>
          <a href={`mailto:${PROFILE.email}`} className="link-underline">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
