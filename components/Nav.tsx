"use client";

import { useState } from "react";
import { Menu, X, Shield } from "lucide-react";

interface NavProps {
  onTryClick: () => void;
}

export default function Nav({ onTryClick }: NavProps) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-slate-900 text-lg">ShadowAI</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">How It Works</a>
            <a href="#pricing" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Pricing</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Sign in</button>
            <button
              onClick={onTryClick}
              className="text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
            >
              Try Risk Assessor
            </button>
          </div>

          <button
            className="md:hidden p-2 text-slate-600"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-100 bg-white">
          <div className="px-4 py-4 space-y-3">
            <a href="#features" className="block text-sm text-slate-600 hover:text-slate-900" onClick={() => setOpen(false)}>Features</a>
            <a href="#how-it-works" className="block text-sm text-slate-600 hover:text-slate-900" onClick={() => setOpen(false)}>How It Works</a>
            <a href="#pricing" className="block text-sm text-slate-600 hover:text-slate-900" onClick={() => setOpen(false)}>Pricing</a>
            <button
              onClick={() => { onTryClick(); setOpen(false); }}
              className="w-full text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
            >
              Try Risk Assessor
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
