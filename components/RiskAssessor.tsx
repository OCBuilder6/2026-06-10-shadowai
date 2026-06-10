"use client";

import { useState } from "react";
import { X, ShieldAlert, Shield, ShieldCheck, AlertTriangle, ChevronRight } from "lucide-react";

interface RiskAssessorProps {
  open: boolean;
  onClose: () => void;
}

// Risk scoring logic
type DataSensitivity = "none" | "internal" | "confidential" | "restricted";
type UsageScope = "personal" | "team" | "department" | "company";
type AuthMethod = "personal_account" | "sso" | "shared_account" | "no_auth";
type VendorCertification = "soc2" | "iso27001" | "gdpr" | "hipaa" | "none_known";
type DataCategory =
  | "customer_data"
  | "financial_data"
  | "source_code"
  | "legal_docs"
  | "hr_data"
  | "internal_docs"
  | "public_info";

interface FormState {
  toolName: string;
  vendor: string;
  dataSensitivity: DataSensitivity | "";
  usageScope: UsageScope | "";
  authMethod: AuthMethod | "";
  certifications: VendorCertification[];
  dataCategories: DataCategory[];
  trainsOnData: boolean | null;
  hasVendorDPA: boolean | null;
  dataResidency: "eu" | "us" | "unknown" | "";
}

const defaultForm: FormState = {
  toolName: "",
  vendor: "",
  dataSensitivity: "",
  usageScope: "",
  authMethod: "",
  certifications: [],
  dataCategories: [],
  trainsOnData: null,
  hasVendorDPA: null,
  dataResidency: "",
};

interface RiskResult {
  score: number;
  level: "low" | "medium" | "high" | "critical";
  factors: { label: string; impact: number; description: string }[];
  recommendations: string[];
}

function calcRisk(form: FormState): RiskResult {
  let score = 20; // baseline
  const factors: { label: string; impact: number; description: string }[] = [];
  const recommendations: string[] = [];

  // Data sensitivity
  const sensitivityScore: Record<DataSensitivity, number> = {
    none: 0,
    internal: 5,
    confidential: 15,
    restricted: 25,
  };
  if (form.dataSensitivity) {
    const s = sensitivityScore[form.dataSensitivity];
    if (s > 0) {
      score += s;
      factors.push({
        label: "Data sensitivity",
        impact: s,
        description: `${form.dataSensitivity.charAt(0).toUpperCase() + form.dataSensitivity.slice(1)} data in scope`,
      });
    }
  }

  // Usage scope
  const scopeScore: Record<UsageScope, number> = {
    personal: 0,
    team: 5,
    department: 10,
    company: 18,
  };
  if (form.usageScope) {
    const s = scopeScore[form.usageScope];
    if (s > 0) {
      score += s;
      factors.push({
        label: "Usage breadth",
        impact: s,
        description: `${form.usageScope.charAt(0).toUpperCase() + form.usageScope.slice(1)}-wide usage increases blast radius`,
      });
    }
  }

  // Auth method
  if (form.authMethod === "personal_account") {
    score += 12;
    factors.push({
      label: "Personal accounts",
      impact: 12,
      description: "Employees using personal accounts — no offboarding control",
    });
    recommendations.push("Enforce SSO login to regain access control on employee departure.");
  } else if (form.authMethod === "shared_account") {
    score += 8;
    factors.push({ label: "Shared accounts", impact: 8, description: "Shared credentials cannot be attributed or revoked individually" });
    recommendations.push("Migrate to individual or SSO accounts for auditability.");
  } else if (form.authMethod === "no_auth") {
    score += 18;
    factors.push({ label: "No authentication", impact: 18, description: "Unauthenticated usage — no data boundary" });
    recommendations.push("Block unauthenticated usage via network policy or browser extension.");
  }

  // Certifications
  const hasSoc2 = form.certifications.includes("soc2");
  const hasISO = form.certifications.includes("iso27001");
  const hasGDPR = form.certifications.includes("gdpr");
  const noCerts = form.certifications.includes("none_known") || form.certifications.length === 0;

  if (noCerts && !hasSoc2 && !hasISO) {
    score += 15;
    factors.push({ label: "No vendor certifications", impact: 15, description: "Vendor has no known SOC 2 or ISO 27001" });
    recommendations.push("Request SOC 2 Type II report from vendor or replace with certified alternative.");
  } else {
    let certReduction = 0;
    if (hasSoc2) certReduction += 5;
    if (hasISO) certReduction += 3;
    if (hasGDPR) certReduction += 2;
    score = Math.max(0, score - certReduction);
  }

  // Trains on data
  if (form.trainsOnData === true) {
    score += 20;
    factors.push({ label: "Vendor trains on your data", impact: 20, description: "High IP and confidentiality risk — data used to train models" });
    recommendations.push("Opt out of training data usage in vendor settings, or prohibit this tool for confidential work.");
  } else if (form.trainsOnData === null || form.trainsOnData === false) {
    // no extra penalty for false/unknown
  }

  // DPA
  if (form.hasVendorDPA === false) {
    score += 8;
    factors.push({ label: "No Data Processing Agreement", impact: 8, description: "Required for GDPR compliance when processing EU personal data" });
    recommendations.push("Execute a DPA before using this tool with any EU personal data.");
  }

  // Data residency
  if (form.dataResidency === "unknown") {
    score += 5;
    factors.push({ label: "Unknown data residency", impact: 5, description: "Cannot confirm where data is stored or processed" });
    recommendations.push("Request data processing location documentation from vendor.");
  }

  // Data categories
  const highRiskCategories: DataCategory[] = ["customer_data", "financial_data", "source_code", "hr_data", "legal_docs"];
  const foundHighRisk = form.dataCategories.filter((c) => highRiskCategories.includes(c));
  if (foundHighRisk.length > 0) {
    const impact = Math.min(foundHighRisk.length * 5, 20);
    score += impact;
    factors.push({
      label: "High-risk data categories",
      impact,
      description: `${foundHighRisk.length} high-risk data type(s) in scope: ${foundHighRisk.join(", ").replace(/_/g, " ")}`,
    });
    if (foundHighRisk.includes("customer_data")) {
      recommendations.push("Ensure customer data is explicitly excluded from AI inputs via access controls or content filtering.");
    }
    if (foundHighRisk.includes("source_code")) {
      recommendations.push("Review vendor IP ownership clause — some AI coding tools claim licenses on generated/processed code.");
    }
    if (foundHighRisk.includes("hr_data") || foundHighRisk.includes("financial_data")) {
      recommendations.push("Run a DPIA (Data Protection Impact Assessment) for this tool before enterprise rollout.");
    }
  }

  const clampedScore = Math.min(100, Math.max(0, score));

  let level: RiskResult["level"] = "low";
  if (clampedScore >= 75) level = "critical";
  else if (clampedScore >= 50) level = "high";
  else if (clampedScore >= 25) level = "medium";

  if (recommendations.length === 0) {
    recommendations.push("This tool appears low-risk for its current usage context. Document it in your AI tool registry.");
  }

  return { score: clampedScore, level, factors, recommendations };
}

const levelConfig = {
  low: { label: "Low Risk", color: "text-green-700", bg: "bg-green-50", border: "border-green-200", bar: "bg-green-500", Icon: ShieldCheck },
  medium: { label: "Medium Risk", color: "text-amber-700", bg: "bg-amber-50", border: "border-amber-200", bar: "bg-amber-400", Icon: AlertTriangle },
  high: { label: "High Risk", color: "text-orange-700", bg: "bg-orange-50", border: "border-orange-200", bar: "bg-orange-500", Icon: ShieldAlert },
  critical: { label: "Critical Risk", color: "text-red-700", bg: "bg-red-50", border: "border-red-200", bar: "bg-red-600", Icon: ShieldAlert },
};

export default function RiskAssessor({ open, onClose }: RiskAssessorProps) {
  const [form, setForm] = useState<FormState>(defaultForm);
  const [step, setStep] = useState(1);
  const [result, setResult] = useState<RiskResult | null>(null);

  const totalSteps = 3;

  function reset() {
    setForm(defaultForm);
    setStep(1);
    setResult(null);
  }

  function handleClose() {
    reset();
    onClose();
  }

  function toggleCert(cert: VendorCertification) {
    setForm((f) => ({
      ...f,
      certifications: f.certifications.includes(cert)
        ? f.certifications.filter((c) => c !== cert)
        : [...f.certifications, cert],
    }));
  }

  function toggleDataCategory(cat: DataCategory) {
    setForm((f) => ({
      ...f,
      dataCategories: f.dataCategories.includes(cat)
        ? f.dataCategories.filter((c) => c !== cat)
        : [...f.dataCategories, cat],
    }));
  }

  function assess() {
    const r = calcRisk(form);
    setResult(r);
    setStep(4);
  }

  if (!open) return null;

  const cfg = result ? levelConfig[result.level] : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 sticky top-0 bg-white rounded-t-2xl z-10">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Shield className="w-3.5 h-3.5 text-white" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900">AI Tool Risk Assessor</div>
              {step <= totalSteps && (
                <div className="text-xs text-slate-400">Step {step} of {totalSteps}</div>
              )}
            </div>
          </div>
          <button onClick={handleClose} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        {/* Progress bar */}
        {step <= totalSteps && (
          <div className="h-1 bg-slate-100">
            <div
              className="h-1 bg-indigo-600 transition-all duration-300"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        )}

        <div className="p-6">
          {/* Step 1 — Tool basics */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-1">Tell us about the AI tool</h2>
                <p className="text-sm text-slate-500">We'll score its risk based on how it's being used in your org.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Tool name *</label>
                <input
                  type="text"
                  placeholder="e.g. ChatGPT, Cursor, Perplexity, Notion AI"
                  value={form.toolName}
                  onChange={(e) => setForm((f) => ({ ...f, toolName: e.target.value }))}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Vendor / Company</label>
                <input
                  type="text"
                  placeholder="e.g. OpenAI, Anthropic, Notion Labs"
                  value={form.vendor}
                  onChange={(e) => setForm((f) => ({ ...f, vendor: e.target.value }))}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">How sensitive is the data employees input into this tool?</label>
                <div className="grid grid-cols-2 gap-2">
                  {(["none", "internal", "confidential", "restricted"] as DataSensitivity[]).map((v) => {
                    const labels: Record<DataSensitivity, string> = {
                      none: "No sensitive data",
                      internal: "Internal / general business",
                      confidential: "Confidential (contracts, IP)",
                      restricted: "Restricted (PII, financials)",
                    };
                    return (
                      <button
                        key={v}
                        onClick={() => setForm((f) => ({ ...f, dataSensitivity: v }))}
                        className={`text-left p-3 rounded-lg border text-sm transition-all ${
                          form.dataSensitivity === v
                            ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-medium"
                            : "border-slate-200 text-slate-600 hover:border-slate-300"
                        }`}
                      >
                        {labels[v]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">How widely is it used?</label>
                <div className="grid grid-cols-2 gap-2">
                  {(["personal", "team", "department", "company"] as UsageScope[]).map((v) => {
                    const labels: Record<UsageScope, string> = {
                      personal: "1–2 individuals",
                      team: "A single team",
                      department: "Multiple departments",
                      company: "Company-wide",
                    };
                    return (
                      <button
                        key={v}
                        onClick={() => setForm((f) => ({ ...f, usageScope: v }))}
                        className={`text-left p-3 rounded-lg border text-sm transition-all ${
                          form.usageScope === v
                            ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-medium"
                            : "border-slate-200 text-slate-600 hover:border-slate-300"
                        }`}
                      >
                        {labels[v]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!form.toolName || !form.dataSensitivity || !form.usageScope}
                className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-2.5 rounded-lg font-medium text-sm hover:bg-indigo-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Continue <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Step 2 — Access & vendor */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-1">Access & vendor security</h2>
                <p className="text-sm text-slate-500">How employees access the tool and what the vendor has in place.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">How do employees log in?</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {([
                    ["personal_account", "Personal accounts (no SSO)"],
                    ["sso", "Company SSO / Okta / Azure AD"],
                    ["shared_account", "Shared team account"],
                    ["no_auth", "No authentication / open access"],
                  ] as [AuthMethod, string][]).map(([v, label]) => (
                    <button
                      key={v}
                      onClick={() => setForm((f) => ({ ...f, authMethod: v }))}
                      className={`text-left p-3 rounded-lg border text-sm transition-all ${
                        form.authMethod === v
                          ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-medium"
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Vendor certifications (select all that apply)</label>
                <div className="flex flex-wrap gap-2">
                  {([
                    ["soc2", "SOC 2 Type II"],
                    ["iso27001", "ISO 27001"],
                    ["gdpr", "GDPR compliant"],
                    ["hipaa", "HIPAA"],
                    ["none_known", "None known"],
                  ] as [VendorCertification, string][]).map(([v, label]) => (
                    <button
                      key={v}
                      onClick={() => toggleCert(v)}
                      className={`px-3 py-1.5 rounded-full border text-sm transition-all ${
                        form.certifications.includes(v)
                          ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-medium"
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Does the vendor train AI models on your data?</label>
                <div className="flex gap-2">
                  {([
                    [true, "Yes"],
                    [false, "No / Opted out"],
                    [null, "Unknown"],
                  ] as [boolean | null, string][]).map(([v, label]) => (
                    <button
                      key={label}
                      onClick={() => setForm((f) => ({ ...f, trainsOnData: v }))}
                      className={`flex-1 py-2.5 rounded-lg border text-sm transition-all ${
                        form.trainsOnData === v
                          ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-medium"
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Is there a signed Data Processing Agreement (DPA)?</label>
                <div className="flex gap-2">
                  {([
                    [true, "Yes"],
                    [false, "No"],
                    [null, "Unknown"],
                  ] as [boolean | null, string][]).map(([v, label]) => (
                    <button
                      key={label}
                      onClick={() => setForm((f) => ({ ...f, hasVendorDPA: v }))}
                      className={`flex-1 py-2.5 rounded-lg border text-sm transition-all ${
                        form.hasVendorDPA === v
                          ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-medium"
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 py-2.5 rounded-lg border border-slate-200 text-slate-600 font-medium text-sm hover:bg-slate-50 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!form.authMethod || form.trainsOnData === undefined}
                  className="flex-[2] flex items-center justify-center gap-2 bg-indigo-600 text-white py-2.5 rounded-lg font-medium text-sm hover:bg-indigo-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Continue <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3 — Data types */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-1">What data goes in?</h2>
                <p className="text-sm text-slate-500">Select all data types employees are inputting into this tool.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Data categories (select all that apply)</label>
                <div className="grid grid-cols-2 gap-2">
                  {([
                    ["customer_data", "Customer / user data"],
                    ["financial_data", "Financial / billing data"],
                    ["source_code", "Source code / IP"],
                    ["legal_docs", "Legal documents"],
                    ["hr_data", "HR / employee data"],
                    ["internal_docs", "Internal documents"],
                    ["public_info", "Public / non-sensitive info"],
                  ] as [DataCategory, string][]).map(([v, label]) => (
                    <button
                      key={v}
                      onClick={() => toggleDataCategory(v)}
                      className={`text-left p-3 rounded-lg border text-sm transition-all ${
                        form.dataCategories.includes(v)
                          ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-medium"
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Data residency</label>
                <div className="flex gap-2">
                  {([
                    ["us", "US"],
                    ["eu", "EU / EEA"],
                    ["unknown", "Unknown"],
                  ] as ["us" | "eu" | "unknown", string][]).map(([v, label]) => (
                    <button
                      key={v}
                      onClick={() => setForm((f) => ({ ...f, dataResidency: v }))}
                      className={`flex-1 py-2.5 rounded-lg border text-sm transition-all ${
                        form.dataResidency === v
                          ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-medium"
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 py-2.5 rounded-lg border border-slate-200 text-slate-600 font-medium text-sm hover:bg-slate-50 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={assess}
                  className="flex-[2] flex items-center justify-center gap-2 bg-indigo-600 text-white py-2.5 rounded-lg font-medium text-sm hover:bg-indigo-700 transition-colors"
                >
                  Get Risk Score <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 4 — Results */}
          {step === 4 && result && cfg && (
            <div className="space-y-6">
              <div className="text-center">
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${cfg.bg} ${cfg.border} border mb-4`}>
                  <cfg.Icon className={`w-4 h-4 ${cfg.color}`} />
                  <span className={`text-sm font-semibold ${cfg.color}`}>{cfg.label}</span>
                </div>

                <div className="text-6xl font-bold text-slate-900 mb-1">{result.score}</div>
                <div className="text-sm text-slate-500 mb-4">Risk score for {form.toolName || "this tool"}</div>

                <div className="w-full bg-slate-100 rounded-full h-3 mb-2">
                  <div
                    className={`h-3 rounded-full transition-all ${cfg.bar}`}
                    style={{ width: `${result.score}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Low risk (0)</span>
                  <span>Critical (100)</span>
                </div>
              </div>

              {result.factors.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">Risk breakdown</h3>
                  <div className="space-y-2">
                    {result.factors.map(({ label, impact, description }) => (
                      <div key={label} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                        <div className="w-8 h-5 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-bold text-red-600">+{impact}</span>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-900">{label}</div>
                          <div className="text-xs text-slate-500">{description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {result.recommendations.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">Recommendations</h3>
                  <ul className="space-y-2">
                    {result.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
                <div className="text-sm font-semibold text-indigo-900 mb-1">Want to track 90+ tools like this?</div>
                <div className="text-xs text-indigo-700 mb-3">
                  ShadowAI discovers and scores every AI tool in your org automatically — no manual assessments required.
                </div>
                <button className="w-full bg-indigo-600 text-white text-sm font-medium py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                  Start your free trial
                </button>
              </div>

              <button
                onClick={reset}
                className="w-full py-2.5 rounded-lg border border-slate-200 text-slate-600 font-medium text-sm hover:bg-slate-50 transition-colors"
              >
                Assess another tool
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
