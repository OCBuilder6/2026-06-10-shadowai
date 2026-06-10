export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Connect your identity provider",
      description:
        "ShadowAI integrates with Okta, Azure AD, Google Workspace, and your SSO in minutes. We passively observe OAuth grants and browser usage to build your AI tool inventory — no endpoint agents required.",
    },
    {
      number: "02",
      title: "Automated discovery & risk scoring",
      description:
        "Every AI tool surfaces automatically. Our engine cross-references your vendor database, checks for SOC 2 / ISO 27001 / GDPR certifications, and assigns a risk score (0–100) with a full breakdown.",
    },
    {
      number: "03",
      title: "Set your policy guardrails",
      description:
        "Define which tools are approved, conditional, or blocked. Attach data sensitivity rules (no customer PII in ChatGPT, for example) and ShadowAI will flag policy drift in real time.",
    },
    {
      number: "04",
      title: "Enforce, report, and audit",
      description:
        "Export board-ready AI risk reports, respond to auditor requests in minutes, and push approved tool lists back to your SSO for automated access provisioning.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            From blind spot to full control in one afternoon
          </h2>
          <p className="text-lg text-slate-500">
            ShadowAI is designed to go live in hours, not months. No infrastructure changes, 
            no employee disruption, no big implementation project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {steps.map(({ number, title, description }) => (
            <div key={number} className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-bold text-sm">
                {number}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2 text-lg">{title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">{description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-indigo-50 rounded-2xl p-8 border border-indigo-100">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {[
              { value: "< 2 hours", label: "Average time to first inventory" },
              { value: "2,400+", label: "AI tools in our vendor database" },
              { value: "Zero", label: "Endpoint agents required" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-3xl font-bold text-indigo-600 mb-1">{value}</div>
                <div className="text-sm text-slate-600">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
