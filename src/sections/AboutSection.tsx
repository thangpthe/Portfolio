import avatar from "../assets/avatar.jpg";
import { useLanguage } from "../i18n/LanguageContext";

const PERSONAL_INFO = [
  { label: "Name", value: "Phung The Thang" },
  { label: "Email", value: "phungthethang1607@gmail.com" },
  { label: "Location", value: "Ha Noi, Vietnam" },
];

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="border-b border-slate-700/30 bg-[#0d1422] px-5 py-24 sm:px-8 lg:px-16">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-10 max-w-3xl border-l-2 border-cyan-400 pl-5">
          <h2 className="text-4xl font-bold leading-tight tracking-tight text-slate-50 sm:text-6xl">{t("nav.about")}</h2>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-24">
          <div className="relative mx-auto w-full max-w-sm">
            <img className="aspect-square w-full rounded-xl border border-cyan-400/30 object-cover saturate-75 shadow-[18px_18px_0_rgba(0,217,245,.07)]" src={avatar} alt="Phung The Thang" />
            <span className="absolute -bottom-4 -right-3 rounded-md border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-[10px] font-semibold text-cyan-300">FULL-STACK / 2024</span>
          </div>

          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-4xl">{t("aboutRole")}</h3>
            <div className="mt-5 space-y-4 leading-8 text-slate-400">
              <p>{t("aboutText1")}</p>
              <p>{t("aboutText2")}</p>
            </div>
            <div className="my-7 grid grid-cols-1 gap-4 py-5 sm:grid-cols-2">
              {PERSONAL_INFO.map((item) => (
                <div key={item.label}>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">{item.label}</div>
                  <div className="mt-1 break-words text-sm text-slate-200">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
