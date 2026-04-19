import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Mail, Phone, Linkedin, Github } from "lucide-react";
import { PROFILE } from "../lib/portfolioData";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    setSubmitting(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success("Message sent. Thank you — I’ll be in touch shortly.");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      const rawDetail = err?.response?.data?.detail;
      const firstErr = Array.isArray(rawDetail) ? rawDetail[0] : null;
      let msg = "Something went wrong. Please try again.";
      if (firstErr && typeof firstErr === "object") {
        const loc = (firstErr.loc || []).join(".");
        if (loc.includes("email")) msg = "Please enter a valid email address.";
        else if (loc.includes("name")) msg = "Please enter your name.";
        else if (loc.includes("message")) msg = "Please enter a message.";
      } else if (typeof rawDetail === "string") {
        msg = rawDetail;
      }
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="py-24 sm:py-32 bg-slate-50 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-12 gap-10 lg:gap-16">
        <div className="col-span-12 lg:col-span-5">
          <p className="text-sm tracking-[0.22em] uppercase text-slate-500 font-semibold mb-5">
            06 — Contact
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-tight leading-snug text-slate-900">
            Let’s build something meaningful.
          </h2>
          <p className="mt-6 text-base text-slate-600 leading-relaxed max-w-md">
            Open to internships, research collaborations, and full-time
            opportunities starting 2026. Feel free to write a note.
          </p>

          <div className="mt-10 space-y-4 text-sm">
            <a
              href={`mailto:${PROFILE.email}`}
              data-testid="contact-email"
              className="flex items-center gap-3 text-slate-700 hover:text-[#1E3A8A] transition-colors"
            >
              <Mail className="h-4 w-4" /> {PROFILE.email}
            </a>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              data-testid="contact-phone"
              className="flex items-center gap-3 text-slate-700 hover:text-[#1E3A8A] transition-colors"
            >
              <Phone className="h-4 w-4" /> {PROFILE.phone}
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              data-testid="contact-linkedin"
              className="flex items-center gap-3 text-slate-700 hover:text-[#1E3A8A] transition-colors"
            >
              <Linkedin className="h-4 w-4" /> linkedin.com/in/bhumika-samarth
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              data-testid="contact-github"
              className="flex items-center gap-3 text-slate-700 hover:text-[#1E3A8A] transition-colors"
            >
              <Github className="h-4 w-4" /> github.com/bhumika299
            </a>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          data-testid="contact-form"
          className="col-span-12 lg:col-span-7 bg-white border border-slate-200 p-8 sm:p-10"
          noValidate
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="name"
                className="block text-xs tracking-[0.22em] uppercase text-slate-500 font-semibold mb-2"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                data-testid="contact-input-name"
                value={form.name}
                onChange={onChange}
                required
                className="w-full bg-transparent border-0 border-b border-slate-300 focus:border-[#1E3A8A] outline-none py-2 text-slate-900 placeholder-slate-400"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-xs tracking-[0.22em] uppercase text-slate-500 font-semibold mb-2"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                data-testid="contact-input-email"
                value={form.email}
                onChange={onChange}
                required
                className="w-full bg-transparent border-0 border-b border-slate-300 focus:border-[#1E3A8A] outline-none py-2 text-slate-900 placeholder-slate-400"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="mt-6">
            <label
              htmlFor="message"
              className="block text-xs tracking-[0.22em] uppercase text-slate-500 font-semibold mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              data-testid="contact-input-message"
              value={form.message}
              onChange={onChange}
              required
              className="w-full bg-transparent border border-slate-200 focus:border-[#1E3A8A] outline-none p-3 text-slate-900 placeholder-slate-400 resize-none"
              placeholder="Tell me about the opportunity, project, or question…"
            />
          </div>

          <div className="mt-8 flex items-center justify-between">
            <p className="text-xs text-slate-500">
              I typically reply within 24 hours.
            </p>
            <button
              type="submit"
              data-testid="contact-submit-btn"
              disabled={submitting}
              className="h-11 px-8 bg-[#1E3A8A] hover:bg-[#1E40AF] disabled:opacity-60 text-white text-sm tracking-wide transition-colors"
            >
              {submitting ? "Sending…" : "Send Message"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
