import { Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Shield className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-semibold text-slate-900">ShadowAI</span>
        </div>
        <nav className="flex items-center gap-6">
          {["Privacy", "Terms", "Security", "Blog", "Docs"].map((item) => (
            <a key={item} href="#" className="text-sm text-slate-500 hover:text-slate-900 transition-colors">
              {item}
            </a>
          ))}
        </nav>
        <p className="text-xs text-slate-400">© 2026 ShadowAI, Inc. All rights reserved.</p>
      </div>
    </footer>
  );
}
