import { LuArrowUpRight, LuGithub, LuLinkedin, LuMail, LuMapPin, LuSend } from "react-icons/lu";
import { useForm, ValidationError } from "@formspree/react";
import { useLanguage } from "../i18n/LanguageContext";

const CONTACT_ITEMS = [
  { key: "email", value: "phungthethang1607@gmail.com", href: "mailto:phungthethang1607@gmail.com", icon: LuMail },
  { key: "location", value: "Ha Noi, Vietnam", icon: LuMapPin },
];

export function ContactSection() {
  const { t } = useLanguage();
  const [state, handleSubmit] = useForm("xpprqyyw");
  return <section id="contact" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24 xl:px-16">
    <div className="mx-auto w-full max-w-7xl">
      <div className="mb-10 max-w-3xl border-l-2 border-cyan-400 pl-5"><h2 className="text-4xl font-bold leading-tight tracking-tight text-slate-50 sm:text-6xl">{t("nav.contact")}</h2></div>
      <div className="grid items-start gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <div className="space-y-3">
          {CONTACT_ITEMS.map(({ key, value, href, icon: Icon }) => <div key={key} className="group flex items-center gap-4 rounded-xl border border-slate-700/60 bg-slate-900/50 p-4 transition hover:border-cyan-400/40 hover:bg-slate-900"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-cyan-400/10 text-cyan-300"><Icon size={19} /></span><div className="min-w-0"><div className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">{t(key as "email" | "location")}</div>{href ? <a className="break-words text-sm text-slate-200 hover:text-cyan-300" href={href}>{value}</a> : <span className="text-sm text-slate-200">{value}</span>}</div></div>)}
          <div className="mt-5 pt-2"><p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">{t("social")}</p><div className="flex flex-wrap gap-3"><a className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300" href="https://github.com/thangpthe" target="_blank" rel="noreferrer"><LuGithub size={16} /> GitHub <LuArrowUpRight size={14} /></a><a className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300" href="https://www.linkedin.com/in/thang-phung-the-4a4179277" target="_blank" rel="noreferrer"><LuLinkedin size={16} /> LinkedIn <LuArrowUpRight size={14} /></a></div></div>
        </div>
        <form className="grid w-full gap-5 rounded-2xl border border-slate-700/70 bg-gradient-to-br from-slate-900 to-slate-950 p-5 shadow-2xl shadow-black/20 sm:p-8" onSubmit={handleSubmit}>
         
          <div className="flex items-center justify-between pb-1"><p className="text-lg font-semibold text-slate-100">{t("message")}</p><LuSend className="text-cyan-300" size={22} /></div>
          <div className="grid gap-5 sm:grid-cols-2"><label className="grid gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">{t("name")}<input className="min-h-14 rounded-lg border border-slate-700 bg-slate-950/70 px-4 text-sm font-sans font-normal normal-case tracking-normal text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10" id="name" name="name" placeholder={t("namePlaceholder")} required /></label><label className="grid gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">{t("email")}<input className="min-h-14 rounded-lg border border-slate-700 bg-slate-950/70 px-4 text-sm font-sans font-normal normal-case tracking-normal text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10" id="email" name="email" type="email" placeholder="you@example.com" required /></label></div>
          <label className="grid gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">{t("message")}<textarea className="min-h-48 resize-y rounded-lg border border-slate-700 bg-slate-950/70 px-4 py-4 text-sm font-sans font-normal normal-case tracking-normal text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10" id="message" name="message" placeholder={t("messagePlaceholder")} required /></label>
          <div className="grid gap-1"><ValidationError field="name" errors={state.errors} /><ValidationError field="email" errors={state.errors} /><ValidationError field="message" errors={state.errors} /></div>
          {state.succeeded && <p className="text-sm text-emerald-300" role="status">{t("formSuccess")}</p>}
          {state.errors && !state.succeeded && <p className="text-sm text-rose-300" role="alert">{t("formError")}</p>}
          <button className="inline-flex min-h-14 items-center justify-center gap-2 rounded-lg bg-cyan-400 px-5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60" type="submit" disabled={state.submitting}>{state.submitting ? t("sending") : t("sendEmail")} {!state.submitting && <LuArrowUpRight size={17} />}</button>
        </form>
      </div>
    </div>
  </section>;
}
