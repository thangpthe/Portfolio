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
    <section
      id="about"
      className="bg-[#0d1422] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24 xl:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-12 max-w-3xl border-l-2 border-cyan-400 pl-5">
          <h2 className="text-4xl font-bold leading-tight tracking-tight text-slate-50 sm:text-6xl">
            {t("nav.about")}
          </h2>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-24">
          <div className="relative mx-auto w-full max-w-sm">
            <img
              className="aspect-square w-full rounded-xl border border-cyan-400/30 object-cover saturate-75 shadow-[18px_18px_0_rgba(0,217,245,.07)]"
              src={avatar}
              alt="Phung The Thang"
            />

            <div className="absolute -bottom-7 -left-8 w-64 rounded-xl border border-slate-700/60 bg-slate-900/95 p-4 font-mono text-[10px] leading-5 text-slate-300 shadow-2xl shadow-black/30 sm:-left-14 sm:w-72">
              <div>
                <strong className="text-cyan-300">const</strong> developer = &#123;
              </div>
              <div>
                &nbsp;&nbsp;focus: <em className="text-blue-300 not-italic">"Full-Stack"</em>,
              </div>
              <div>
                &nbsp;&nbsp;status: <em className="text-blue-300 not-italic">"building"</em>
              </div>
              <div>&#125;</div>
            </div>
          </div>

          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              {t("aboutRole")}
            </h3>

            <div className="mt-5 space-y-4 leading-8 text-slate-400">
              <p>{t("aboutText1")}</p>
              <p>{t("aboutText2")}</p>
            </div>

            <div className="my-6 grid grid-cols-1 gap-4 py-3 sm:grid-cols-2">
              {PERSONAL_INFO.map((item) => (
                <div key={item.label}>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                    {item.label}
                  </div>
                  <div className="mt-1 wrap-break-word text-sm text-slate-200">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
