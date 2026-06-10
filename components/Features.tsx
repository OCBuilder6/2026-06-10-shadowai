import { Search, BarChart3, Bell, FileCheck, Users, Globe } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Search,
      title: "AI Tool Discovery",
      description:
        "Automatically surface every AI tool employees are using — from browser extensions to SaaS subscriptions — without installing agents on every device.",
    },
    {
      icon: BarChart3,
      title: "Instant Risk Scoring",
      description:
        "Each tool gets a risk score based on data handling, vendor certifications, third-party training, and compliance coverage. Know your exposure in seconds.",
    },
    {
      icon: Bell,
      title: "Real-Time Alerts",
      description:
        "Get notified the moment a new high-risk AI tool appears in your org. Slack, Teams, and email integrations keep your security team in the loop.",
    },
    {
      icon: FileCheck,
      title: "Policy Enforcement",
      description:
        "Define your AI acceptable use policy once. ShadowAI maps every tool against it and flags violations, so audits take hours — not weeks.",
    },
    {
      icon: Users,
      title: "Usage Analytics",
      description:
        "See which departments and individuals are using which tools, how often, and for what purposes. Build an accurate AI inventory for procurement and security.",
    },
    {
      icon: Globe,
      title: "Vendor Intelligence",
      description:
        "Continuously updated database of 2,400+ AI tools with compliance status, data residency, and training data policies. No more manual vendor questionnaires.",
    },
  ];

  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Complete visibility into your AI attack surface
          </h2>
          <p className="text-lg text-slate-500">
            Shadow AI is the new shadow IT — and it moves faster. ShadowAI gives security 
            and IT teams the tooling to discover, assess, and govern AI usage at enterprise speed.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-indigo-200 hover:shadow-sm transition-all"
            >
              <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-indigo-600" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">{title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
