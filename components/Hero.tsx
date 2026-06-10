"use client";

import { ArrowRight, ShieldAlert, Eye, Lock } from "lucide-react";

interface HeroProps {
  onTryClick: () => void;
}

export default function Hero({ onTryClick }: HeroProps) {
  return (
    <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-sm font-medium px-3 py-1.5 rounded-full mb-8">
            <ShieldAlert className="w-3.5 h-3.5" />
            83% of employees use AI tools their IT team doesn't know about
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 leading-tight mb-6">
            Every AI tool in your org.{" "}
            <span className="text-indigo-600">Visible. Scored. Governed.</span>
          </h1>

          <p className="text-xl text-slate-500 leading-relaxed mb-10 max-w-2xl">
            ShadowAI discovers unauthorized AI tools across your organization, 
            scores each one for security and compliance risk, and gives you the 
            policy controls to stop shadow AI before it becomes a breach.
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-4 mb-16">
            <button
              onClick={onTryClick}
              className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-medium text-sm"
            >
              Run a Free Risk Assessment
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium">
              See how it works
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-6">
            {[
              { icon: Eye, label: "127 AI tools tracked", sub: "across the average mid-market org" },
              { icon: Lock, label: "3.2× faster compliance", sub: "for SOC 2 and ISO 27001 audits" },
              { icon: ShieldAlert, label: "91% risk reduction", sub: "in unauthorized data sharing" },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-slate-500" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">{label}</div>
                  <div className="text-xs text-slate-500">{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero visual */}
        <div className="mt-16 bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-200 bg-white">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
            <span className="ml-2 text-xs text-slate-400 font-mono">ShadowAI — AI Inventory Dashboard</span>
          </div>
          <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "AI Tools Detected", value: "94", change: "+12 this week", color: "text-slate-900" },
              { label: "High Risk Tools", value: "17", change: "Action required", color: "text-red-600" },
              { label: "Policy Violations", value: "8", change: "3 new today", color: "text-amber-600" },
              { label: "Compliance Score", value: "68%", change: "↑ from 54%", color: "text-indigo-600" },
            ].map(({ label, value, change, color }) => (
              <div key={label} className="bg-white rounded-xl p-4 border border-slate-200">
                <div className="text-xs text-slate-500 mb-1">{label}</div>
                <div className={`text-2xl font-bold mb-0.5 ${color}`}>{value}</div>
                <div className="text-xs text-slate-400">{change}</div>
              </div>
            ))}
          </div>
          <div className="px-6 pb-6">
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">Recent AI Tool Detections</span>
                <span className="text-xs text-indigo-600 font-medium">View all →</span>
              </div>
              <div className="divide-y divide-slate-50">
                {[
                  { name: "ChatGPT Plus", dept: "Marketing", risk: "High", users: 24, riskColor: "bg-red-100 text-red-700" },
                  { name: "Cursor AI", dept: "Engineering", risk: "Medium", users: 8, riskColor: "bg-amber-100 text-amber-700" },
                  { name: "Perplexity Pro", dept: "Sales", risk: "Low", users: 31, riskColor: "bg-green-100 text-green-700" },
                  { name: "Notion AI", dept: "Operations", risk: "Medium", users: 15, riskColor: "bg-amber-100 text-amber-700" },
                ].map(({ name, dept, risk, users, riskColor }) => (
                  <div key={name} className="px-4 py-3 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium text-slate-900">{name}</div>
                      <div className="text-xs text-slate-400">{dept} · {users} users</div>
                    </div>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${riskColor}`}>{risk}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
