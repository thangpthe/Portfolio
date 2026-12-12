import { useLanguage } from "../i18n/LanguageContext";
import { GB, VN } from "country-flag-icons/react/3x2";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex gap-2">
      <button className={`inline-flex h-10 w-11 items-center justify-center rounded-xl border transition ${language === "vi" ? "border-cyan-400/70 bg-cyan-400/10" : "border-slate-700/60 bg-slate-900/70 opacity-60 hover:border-cyan-400/40 hover:opacity-100"}`} type="button" aria-label="Chuyển sang tiếng Việt" aria-pressed={language === "vi"} onClick={() => setLanguage("vi")} title="Tiếng Việt"><VN aria-hidden="true" className="h-4 w-6 rounded-sm" /></button>
      <button className={`inline-flex h-10 w-11 items-center justify-center rounded-xl border transition ${language === "en" ? "border-cyan-400/70 bg-cyan-400/10" : "border-slate-700/60 bg-slate-900/70 opacity-60 hover:border-cyan-400/40 hover:opacity-100"}`} type="button" aria-label="Switch to English" aria-pressed={language === "en"} onClick={() => setLanguage("en")} title="English"><GB aria-hidden="true" className="h-4 w-6 rounded-sm" /></button>
    </div>
  );
}
