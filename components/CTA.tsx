"use client";

interface CTAProps {
  onTryClick: () => void;
}

export default function CTA({ onTryClick }: CTAProps) {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
          Your employees are using AI tools right now.{" "}
          <span className="text-indigo-600">Do you know which ones?</span>
        </h2>
        <p className="text-lg text-slate-500 mb-10 max-w-2xl mx-auto">
          The average company has 94 AI tools in active use. Only 12 are sanctioned.
          ShadowAI closes that gap in hours.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onTryClick}
            className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
          >
            Run a free risk assessment
          </button>
          <button className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium underline underline-offset-4">
            Schedule a demo
          </button>
        </div>
      </div>
    </section>
  );
}
