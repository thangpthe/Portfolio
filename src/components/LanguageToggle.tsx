import { useLanguage } from "../i18n/LanguageContext";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  const nextLanguage = language === "vi" ? "en" : "vi";
  return (
    <button
      className="rounded-lg border border-slate-700/60 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-slate-400 transition hover:border-cyan-400/40 hover:text-slate-100"
      type="button"
      aria-label={`Switch language to ${nextLanguage === "vi" ? "Vietnamese" : "English"}`}
      onClick={() => setLanguage(nextLanguage)}
    >
      <span className={language === "vi" ? "text-cyan-300" : ""}>VI</span><span className="mx-1 text-slate-600">/</span><span className={language === "en" ? "text-cyan-300" : ""}>EN</span>
    </button>
  );
}
