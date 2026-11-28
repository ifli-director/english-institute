"use client";
import { Check, Crown, MessageCircle, ShieldCheck, Sparkles, X, Zap } from "lucide-react";
import { COURSE, SAMPLE_CLASSROOM_URL } from "@/lib/site";

const plans = [
  {
    key: "free",
    name: "Free Taster",
    price: "Free",
    subtitle: "All levels • No payment needed",
    description: "Get a feel for IFLI and take your first steps",
    icon: Zap,
    cta: "Get Started",
    href: SAMPLE_CLASSROOM_URL,
    features: [
      { name: "Level assessment & feedback", included: true },
      { name: "Sample Google Classroom", included: true },
      { name: "Sample class recordings", included: true },
      { name: "Sample digital library", included: true },
      { name: "WhatsApp Community", included: true },
    ],
  },
  {
    key: "full",
    name: "Full Experience",
    price: `€${COURSE.onlinePrice}`,
    subtitle: "All levels • 1 year access",
    description: "The complete online live learning experience",
    icon: MessageCircle,
    cta: "Enrol Now",
    popular: true,
    features: [
      { name: "Level assessment & feedback", included: true },
      { name: "50hs of live online sessions", included: true },
      { name: "50hs of session recordings", included: true },
      { name: "Full Digital Library", included: true },
      { name: "Exclusive WhatsApp Community", included: true },
      { name: "Additional 1-1 support included", included: false },
    ],
  },
  {
    key: "premium",
    name: "Premium Experience",
    price: `€${COURSE.premiumPrice}`,
    subtitle: "All levels • 1 year access",
    description: "Maximum results with 1-on-1 support",
    icon: Crown,
    cta: "Go Premium",
    features: [
      { name: "Level assessment & feedback", included: true },
      { name: "50hs of live online sessions", included: true },
      { name: "50hs of session recordings", included: true },
      { name: "Full Digital Library", included: true },
      { name: "Exclusive WhatsApp Community", included: true },
      { name: "Additional 1-1 support included*", included: true, note: "*4 × 30-min or 2 × 1-hour private sessions included" },
    ],
  },
];

export default function PricingSection({ onSelectPlan }) {
  return (
    <section id="pricing" className="bg-brand-blue-dark px-5 py-20 text-white sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="inline-flex flex-col items-center gap-1 rounded-full bg-brand-red px-5 py-2 text-sm font-bold text-white sm:flex-row sm:gap-2">
            <span className="inline-flex items-center gap-2"><Sparkles className="size-4" aria-hidden="true" />Limited Seats Available</span>
            <span className="hidden sm:inline" aria-hidden="true">-</span>
            <span>{COURSE.displayDates}</span>
          </p>
          <h2 className="mt-6 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">Choose Your Learning Path</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/75">Paid plans include 1 year access to materials.</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const button = `relative mt-auto inline-flex min-h-12 w-full items-center justify-center rounded-full px-5 font-bold text-white transition-colors ${plan.popular ? "bg-brand-red hover:bg-brand-red-dark" : "bg-brand-blue hover:bg-brand-blue-dark"}`;
            return (
              <article key={plan.key} className={`relative flex flex-col rounded-2xl bg-white p-7 text-brand-blue-dark shadow-2xl ${plan.popular ? "ring-4 ring-brand-red" : ""}`}>
                {plan.popular && <span className="absolute right-5 top-5 rounded-full bg-brand-red px-3 py-1 text-xs font-bold text-white">Most popular</span>}
                <div className="text-center">
                  <span className={`mx-auto grid size-14 place-items-center rounded-2xl text-white ${plan.popular ? "bg-brand-red" : "bg-brand-blue"}`}><Icon className="size-7" aria-hidden="true" /></span>
                  <h3 className="mt-4 text-2xl font-extrabold">{plan.name}</h3>
                  <p className="mt-2 min-h-12 text-sm text-brand-blue-muted">{plan.description}</p>
                  <p className={`mt-4 text-5xl font-extrabold ${plan.popular ? "text-brand-red" : "text-brand-blue"}`}>{plan.price}</p>
                  <p className="mt-2 text-sm text-brand-blue-muted">{plan.subtitle}</p>
                </div>
                <ul className="mb-8 mt-7 flex-1 space-y-3.5">
                  {plan.features.map((feature) => (
                    <li key={feature.name} className="flex items-start gap-3 text-sm">
                      {feature.included
                        ? <span className={`mt-0.5 inline-grid size-6 shrink-0 place-items-center rounded-full text-white ${plan.popular ? "bg-brand-red" : "bg-brand-blue"}`}><Check className="size-4" aria-hidden="true" /></span>
                        : <span className="mt-0.5 inline-grid size-6 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-300"><X className="size-4" aria-hidden="true" /></span>}
                      <span className={feature.included ? "font-semibold" : "text-slate-400"}>
                        {feature.name}
                        {feature.note && <span className="mt-1 block text-xs font-normal text-brand-blue-muted">{feature.note}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
                {plan.href
                  ? <a href={plan.href} target="_blank" rel="noopener noreferrer" className={button}><span className="font-bold">{plan.cta}</span></a>
                  : <button onClick={() => onSelectPlan?.(plan.name)} className={button}><span className="font-bold">{plan.cta}</span></button>}
              </article>
            );
          })}
        </div>

        <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-white/20 bg-white/10 p-6 text-center">
          <p className="text-lg font-bold">Multiple Payment Options Available</p>
          <p className="mt-2 text-sm text-white/75">We accept credit cards, MBWAY (Portugal), Bizum (Spain), and Revolut for your convenience. Choose your preferred payment method during checkout.</p>
        </div>

        <div className="mt-10 text-center">
          <div className="inline-flex items-center gap-3 rounded-2xl border-2 border-white bg-white px-6 py-4 text-brand-blue-dark shadow-lg">
            <ShieldCheck className="size-8 shrink-0 text-brand-blue" aria-hidden="true" />
            <p className="text-lg font-extrabold">5-day money-back guarantee</p>
          </div>
          <p className="mt-5 text-sm text-white/75">🔒 Secure payment • 🌟 Join 200+ happy learners</p>
        </div>
      </div>
    </section>
  );
}
