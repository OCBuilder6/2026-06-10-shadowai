"use client";

import { Check } from "lucide-react";

interface PricingProps {
  onTryClick: () => void;
}

export default function Pricing({ onTryClick }: PricingProps) {
  const plans = [
    {
      name: "Starter",
      price: "$79",
      period: "/mo",
      description: "Perfect for small IT teams who need immediate visibility.",
      cta: "Start free trial",
      primary: false,
      features: [
        "Up to 100 users monitored",
        "AI tool discovery & inventory",
        "Risk scoring for 500 tools",
        "Email alerts",
        "Monthly PDF reports",
        "Slack integration",
      ],
    },
    {
      name: "Growth",
      price: "$249",
      period: "/mo",
      description: "For growing companies with formal security requirements.",
      cta: "Start free trial",
      primary: true,
      badge: "Most popular",
      features: [
        "Up to 500 users monitored",
        "Everything in Starter",
        "Full vendor database (2,400+ tools)",
        "Real-time policy enforcement",
        "SOC 2 & ISO 27001 audit reports",
        "Okta / Azure AD / Google SSO",
        "Slack & Teams integration",
        "API access",
      ],
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For large orgs with complex compliance and governance needs.",
      cta: "Talk to sales",
      primary: false,
      features: [
        "Unlimited users",
        "Everything in Growth",
        "Custom policy rules engine",
        "SIEM & CASB integrations",
        "Dedicated customer success",
        "SLA guarantees",
        "On-prem deployment option",
        "Custom vendor intake workflows",
      ],
    },
  ];

  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Simple, predictable pricing</h2>
          <p className="text-lg text-slate-500">
            No per-user fees for tools discovered. Pay for users monitored, not for the problems we find.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map(({ name, price, period, description, cta, primary, badge, features }) => (
            <div
              key={name}
              className={`rounded-2xl p-8 border relative ${
                primary
                  ? "bg-indigo-600 border-indigo-600 text-white"
                  : "bg-white border-slate-200 text-slate-900"
              }`}
            >
              {badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-xs font-semibold px-3 py-1 rounded-full">
                  {badge}
                </div>
              )}
              <div className="mb-6">
                <div className={`text-sm font-semibold mb-1 ${primary ? "text-indigo-200" : "text-slate-500"}`}>
                  {name}
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold">{price}</span>
                  <span className={`text-sm ${primary ? "text-indigo-200" : "text-slate-500"}`}>{period}</span>
                </div>
                <p className={`text-sm ${primary ? "text-indigo-200" : "text-slate-500"}`}>{description}</p>
              </div>

              <button
                onClick={onTryClick}
                className={`w-full py-2.5 rounded-lg font-medium text-sm mb-8 transition-colors ${
                  primary
                    ? "bg-white text-indigo-600 hover:bg-indigo-50"
                    : "bg-indigo-600 text-white hover:bg-indigo-700"
                }`}
              >
                {cta}
              </button>

              <ul className="space-y-3">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${primary ? "text-indigo-200" : "text-indigo-600"}`} />
                    <span className={primary ? "text-indigo-100" : "text-slate-600"}>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-slate-500 mt-8">
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  );
}
