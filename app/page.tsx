import { readFileSync } from "fs";
import { join } from "path";

type PainCard = { icon?: string; title: string; body?: string };
type Step = { number?: string; title: string; description?: string };
type KPI = { value: string; label: string };
type Testimonial = { name: string; role?: string; body?: string };
type Plan = {
  name: string;
  price: string;
  description?: string;
  features?: string[];
  recommended?: boolean;
  ctaText?: string;
  ctaUrl?: string;
};
type FaqItem = { question: string; answer: string };

type PageData = {
  title: string;
  description?: string;
  hero?: { headline?: string; subheadline?: string; ctaText?: string; ctaUrl?: string };
  pain?: { heading?: string; cards?: PainCard[] };
  features?: { heading?: string; steps?: Step[] };
  proof?: { heading?: string; kpis?: KPI[]; testimonials?: Testimonial[] };
  offer?: { heading?: string; plans?: Plan[] };
  faq?: { heading?: string; items?: FaqItem[] };
  ctaForm?: { heading?: string; subheading?: string; buttonText?: string; formAction?: string; privacyText?: string };
};

function getPageData(): PageData {
  const filePath = join(process.cwd(), "content", "pages", "home.json");
  return JSON.parse(readFileSync(filePath, "utf-8")) as PageData;
}

export default function HomePage() {
  const data = getPageData();
  const { hero, pain, features, proof, offer, faq, ctaForm } = data;

  return (
    <main style={{ fontFamily: '"Hiragino Sans","Yu Gothic","Meiryo",system-ui,sans-serif', background: "linear-gradient(180deg,#f7f4ed 0%,#ffffff 38%,#eef4f1 100%)", color: "#151719", lineHeight: "1.8" }}>

      {/* HERO */}
      {hero && (
        <section style={{ background: "#151719", color: "#f7f4ed" }} className="py-24 px-6">
          <div className="max-w-3xl mx-auto text-center">
            {hero.headline && <h1 className="text-3xl font-bold leading-tight mb-6" style={{ letterSpacing: "-0.02em" }}>{hero.headline}</h1>}
            {hero.subheadline && <p className="text-lg mb-10 opacity-80">{hero.subheadline}</p>}
            {hero.ctaText && (
              <a href={hero.ctaUrl || "#cta"} style={{ background: "#f5c842", color: "#151719" }} className="inline-block px-8 py-4 rounded-full font-bold text-lg hover:opacity-90 transition-opacity">
                {hero.ctaText}
              </a>
            )}
          </div>
        </section>
      )}

      {/* PAIN */}
      {pain && (
        <section className="py-16 px-6">
          <div className="max-w-3xl mx-auto">
            {pain.heading && <h2 className="text-2xl font-bold mb-10 text-center">{pain.heading}</h2>}
            <div className="grid gap-6 md:grid-cols-3">
              {pain.cards?.map((card, i) => (
                <div key={i} className="rounded-2xl p-6" style={{ background: "#fff", border: "1px solid #d8d0c1", boxShadow: "0 4px 20px rgba(21,23,25,0.08)" }}>
                  {card.icon && <div className="text-3xl mb-3">{card.icon}</div>}
                  <h3 className="font-bold text-lg mb-2">{card.title}</h3>
                  {card.body && <p className="text-sm opacity-70">{card.body}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FEATURES */}
      {features && (
        <section className="py-16 px-6" style={{ background: "#f7f4ed" }}>
          <div className="max-w-3xl mx-auto">
            {features.heading && <h2 className="text-2xl font-bold mb-10 text-center">{features.heading}</h2>}
            <div className="flex flex-col gap-8">
              {features.steps?.map((step, i) => (
                <div key={i} className="flex gap-6 items-start">
                  {step.number && <div className="text-3xl font-black shrink-0 w-14 text-center" style={{ color: "#f5c842" }}>{step.number}</div>}
                  <div>
                    <h3 className="font-bold text-xl mb-2">{step.title}</h3>
                    {step.description && <p className="opacity-70">{step.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PROOF */}
      {proof && (
        <section className="py-16 px-6">
          <div className="max-w-3xl mx-auto">
            {proof.heading && <h2 className="text-2xl font-bold mb-10 text-center">{proof.heading}</h2>}
            {proof.kpis && proof.kpis.length > 0 && (
              <div className="grid grid-cols-3 gap-6 mb-12">
                {proof.kpis.map((kpi, i) => (
                  <div key={i} className="text-center">
                    <div className="text-4xl font-black" style={{ color: "#f5c842" }}>{kpi.value}</div>
                    <div className="text-sm mt-1 opacity-70">{kpi.label}</div>
                  </div>
                ))}
              </div>
            )}
            {proof.testimonials?.map((t, i) => (
              <div key={i} className="rounded-2xl p-6 mb-4" style={{ background: "#fff", border: "1px solid #d8d0c1" }}>
                <p className="mb-4 opacity-80">{t.body}</p>
                <div className="font-bold">{t.name}</div>
                {t.role && <div className="text-sm opacity-60">{t.role}</div>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* OFFER */}
      {offer && (
        <section className="py-16 px-6" style={{ background: "#f7f4ed" }}>
          <div className="max-w-3xl mx-auto">
            {offer.heading && <h2 className="text-2xl font-bold mb-10 text-center">{offer.heading}</h2>}
            <div className="grid gap-6 md:grid-cols-2">
              {offer.plans?.map((plan, i) => (
                <div key={i} className="rounded-2xl p-8" style={{ background: plan.recommended ? "#151719" : "#fff", color: plan.recommended ? "#f7f4ed" : "#151719", border: plan.recommended ? "none" : "1px solid #d8d0c1", boxShadow: plan.recommended ? "0 24px 80px rgba(21,23,25,0.16)" : "none" }}>
                  {plan.recommended && <div className="text-xs font-bold px-3 py-1 rounded-full inline-block mb-4" style={{ background: "#f5c842", color: "#151719" }}>おすすめ</div>}
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="text-3xl font-black mb-4" style={{ color: plan.recommended ? "#f5c842" : "#151719" }}>{plan.price}</div>
                  {plan.description && <p className="text-sm mb-6 opacity-70">{plan.description}</p>}
                  {plan.features && plan.features.length > 0 && (
                    <ul className="text-sm mb-6 space-y-2">
                      {plan.features.map((f, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <span style={{ color: "#f5c842" }}>✓</span><span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {plan.ctaText && (
                    <a href={plan.ctaUrl || "#cta"} className="block text-center px-6 py-3 rounded-full font-bold transition-opacity hover:opacity-80" style={{ background: plan.recommended ? "#f5c842" : "#151719", color: plan.recommended ? "#151719" : "#f7f4ed" }}>
                      {plan.ctaText}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {faq && (
        <section className="py-16 px-6">
          <div className="max-w-3xl mx-auto">
            {faq.heading && <h2 className="text-2xl font-bold mb-10 text-center">{faq.heading}</h2>}
            <div className="space-y-4">
              {faq.items?.map((item, i) => (
                <details key={i} className="rounded-xl p-6" style={{ background: "#fff", border: "1px solid #d8d0c1" }}>
                  <summary className="font-bold cursor-pointer list-none flex justify-between items-center">
                    {item.question}
                    <span className="ml-4 text-xl opacity-40">+</span>
                  </summary>
                  <p className="mt-4 opacity-70">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA FORM */}
      {ctaForm && (
        <section id="cta" className="py-20 px-6" style={{ background: "#151719", color: "#f7f4ed" }}>
          <div className="max-w-xl mx-auto text-center">
            {ctaForm.heading && <h2 className="text-2xl font-bold mb-4">{ctaForm.heading}</h2>}
            {ctaForm.subheading && <p className="mb-8 opacity-70">{ctaForm.subheading}</p>}
            <a href={ctaForm.formAction || "#"} target="_blank" rel="noopener noreferrer" style={{ background: "#f5c842", color: "#151719" }} className="inline-block px-10 py-4 rounded-full font-bold text-lg hover:opacity-90 transition-opacity">
              {ctaForm.buttonText || "申し込む"}
            </a>
            {ctaForm.privacyText && <p className="mt-6 text-xs opacity-40">{ctaForm.privacyText}</p>}
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="py-8 px-6 text-center text-sm opacity-40" style={{ background: "#f7f4ed" }}>
        <p>{data.title} — Powered by Next.js + TinaCMS</p>
      </footer>
    </main>
  );
}
