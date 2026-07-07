import React, { useState } from 'react';
import { Sparkles, RefreshCw, AlertCircle, CheckCircle, Info, Activity } from 'lucide-react';

export default function AISkincareHelper() {
  const [skinType, setSkinType] = useState('Oily');
  const [concerns, setConcerns] = useState('Acne & Breakouts');
  const [sensitivity, setSensitivity] = useState('Low');
  const [preferredSteps, setPreferredSteps] = useState('3');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [routine, setRoutine] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const skinTypes = ['Oily', 'Dry', 'Combination', 'Normal'];
  const primaryConcerns = [
    'Acne & Breakouts',
    'Dullness & Dark Spots',
    'Dehydration & Tightness',
    'Fine Lines & Aging',
    'Redness & Irritation'
  ];
  
  const loadingMessages = [
    "Analyzing cellular hydration metrics...",
    "Querying local climate databases for Siliguri humidity levels...",
    "Optimizing ingredient pairings (Vitamin C, Niacinamide, BHA)...",
    "Validating clinical barrier-first safety guidelines...",
    "Formatting custom routine structure..."
  ];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setRoutine(null);
    setDataSource(null);
    setLoadingStep(0);

    // Dynamic loading text cycle
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev < loadingMessages.length - 1 ? prev + 1 : prev));
    }, 1200);

    try {
      const res = await fetch('/api/skincare-routine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skinType,
          concerns,
          sensitivity,
          preferredSteps
        }),
      });

      clearInterval(interval);
      
      if (!res.ok) {
        throw new Error("Could not connect to the skin analysis engine.");
      }

      const data = await res.json();
      setRoutine(data.routine);
      setDataSource(data.source);
    } catch (err: any) {
      clearInterval(interval);
      setError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Safe client-side markdown formatter
  const formatMarkdown = (text: string) => {
    return text.split('\n').map((line, index) => {
      let trimmed = line.trim();
      
      // Horizontal rules
      if (trimmed === '---') {
        return <hr key={index} className="my-6 border-t border-gray-200" />;
      }
      
      // Headings
      if (trimmed.startsWith('#### ')) {
        return (
          <h5 key={index} className="text-sm font-semibold text-teal-800 uppercase tracking-wider mt-4 mb-2">
            {trimmed.replace('#### ', '')}
          </h5>
        );
      }
      if (trimmed.startsWith('### ')) {
        return (
          <h4 key={index} className="text-base font-medium text-gray-950 font-sans tracking-tight mt-6 mb-3 border-l-4 border-teal-500 pl-3">
            {trimmed.replace('### ', '')}
          </h4>
        );
      }
      if (trimmed.startsWith('## ')) {
        return (
          <h3 key={index} className="text-xl font-medium text-gray-900 tracking-tight mt-8 mb-4 border-b border-gray-100 pb-2">
            {trimmed.replace('## ', '')}
          </h3>
        );
      }

      // Unordered lists
      if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
        const itemContent = trimmed.substring(2);
        return (
          <li key={index} className="ml-5 list-disc text-sm text-gray-700 mb-2 leading-relaxed">
            {renderBoldText(itemContent)}
          </li>
        );
      }

      // Ordered list numbered
      const numMatch = trimmed.match(/^(\d+)\.\s(.*)/);
      if (numMatch) {
        return (
          <div key={index} className="flex items-start gap-3 my-3">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-50 text-[11px] font-bold text-teal-700 border border-teal-100">
              {numMatch[1]}
            </span>
            <p className="text-sm text-gray-700 leading-relaxed">
              {renderBoldText(numMatch[2])}
            </p>
          </div>
        );
      }

      // Normal paragraphs
      if (trimmed === '') return <div key={index} className="h-2" />;
      
      return (
        <p key={index} className="text-sm text-gray-700 leading-relaxed mb-3">
          {renderBoldText(trimmed)}
        </p>
      );
    });
  };

  // Helper to highlight **bold** text in markdown lines
  const renderBoldText = (text: string) => {
    const parts = text.split(/\*\*(.*?)\*\*/g);
    if (parts.length === 1) return text;
    
    return parts.map((part, i) => {
      // Odd indices represent the captured matches between ** **
      if (i % 2 === 1) {
        return <strong key={i} className="font-semibold text-gray-900">{part}</strong>;
      }
      return part;
    });
  };

  return (
    <div id="ai-skincare-assistant" className="bg-slate-50/50 rounded-2xl border border-gray-100 p-6 md:p-8 shadow-xs">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-teal-100 text-teal-800 rounded-lg">
          <Activity className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-sans font-semibold text-gray-900">Kiwi Skin Lab: Routine Assistant</h3>
          <p className="text-xs text-gray-500 font-mono">POWERED BY CLIENT INTEGRATION & CLOUD RUN PLATFORM</p>
        </div>
      </div>

      <div className="grid md:grid-cols-5 gap-8">
        {/* Form Controls - Left */}
        <form onSubmit={handleGenerate} className="md:col-span-2 space-y-5 bg-white p-5 rounded-xl border border-gray-100">
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Skin Type</label>
            <div className="grid grid-cols-2 gap-2">
              {skinTypes.map((t) => (
                <button
                  type="button"
                  key={t}
                  id={`skin-type-${t.toLowerCase()}`}
                  onClick={() => setSkinType(t)}
                  className={`py-2 px-3 text-xs rounded-lg border text-center transition-all ${
                    skinType === t
                      ? 'bg-teal-600 text-white border-teal-600 font-medium'
                      : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Primary Skin Concern</label>
            <select
              id="skin-concern-select"
              value={concerns}
              onChange={(e) => setConcerns(e.target.value)}
              className="w-full text-xs bg-gray-50 border border-gray-200 text-gray-700 rounded-lg p-2.5 outline-hidden focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
            >
              {primaryConcerns.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Sensitivity</label>
              <div className="flex gap-1.5 bg-gray-50 p-1 rounded-lg border border-gray-200">
                {['Low', 'High'].map((s) => (
                  <button
                    type="button"
                    key={s}
                    id={`sensitivity-${s.toLowerCase()}`}
                    onClick={() => setSensitivity(s)}
                    className={`flex-1 py-1.5 text-[10px] uppercase tracking-wider rounded-md text-center transition-all ${
                      sensitivity === s
                        ? 'bg-white text-teal-800 shadow-xs font-semibold'
                        : 'text-gray-500 hover:text-gray-800'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Routine Complexity</label>
              <div className="flex gap-1.5 bg-gray-50 p-1 rounded-lg border border-gray-200">
                {['3', '4'].map((st) => (
                  <button
                    type="button"
                    key={st}
                    id={`steps-${st}`}
                    onClick={() => setPreferredSteps(st)}
                    className={`flex-1 py-1.5 text-[10px] uppercase tracking-wider rounded-md text-center transition-all ${
                      preferredSteps === st
                        ? 'bg-white text-teal-800 shadow-xs font-semibold'
                        : 'text-gray-500 hover:text-gray-800'
                    }`}
                  >
                    {st} Steps
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="submit"
            id="generate-routine-btn"
            disabled={loading}
            className="w-full bg-teal-700 text-white hover:bg-teal-800 py-3 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Analyzing Skin Profile...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Generate Curated Guide
              </>
            )}
          </button>
          
          <p className="text-[10px] text-gray-400 leading-tight text-center">
            🔒 Fully local client proxy. No personal diagnostic data is stored.
          </p>
        </form>

        {/* Output Area - Right */}
        <div className="md:col-span-3 flex flex-col min-h-[350px]">
          <div className="flex-1 bg-white border border-gray-100 rounded-xl p-5 md:p-6 shadow-2xs relative overflow-hidden flex flex-col">
            {loading && (
              <div className="flex-1 flex flex-col items-center justify-center py-12 animate-pulse text-center">
                <RefreshCw className="h-10 w-10 text-teal-600 animate-spin mb-4" />
                <span className="text-xs font-mono text-teal-700 uppercase tracking-widest font-bold mb-2">
                  [Processing Matrix]
                </span>
                <p className="text-sm font-sans text-gray-600 italic px-6 max-w-sm">
                  "{loadingMessages[loadingStep]}"
                </p>
              </div>
            )}

            {!loading && !routine && !error && (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
                <div className="h-12 w-12 bg-teal-50 text-teal-700 rounded-full flex items-center justify-center mb-4 border border-teal-100">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h4 className="text-base font-medium text-gray-900 mb-1">Skincare Guide Ready</h4>
                <p className="text-xs text-gray-500 max-w-xs leading-relaxed">
                  Select your skin type and concerns, then click generate. You'll receive a detailed science-backed active ingredient guide.
                </p>
              </div>
            )}

            {error && (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-red-50/50 rounded-lg border border-red-100">
                <AlertCircle className="h-10 w-10 text-red-500 mb-2" />
                <h4 className="text-sm font-semibold text-gray-900 mb-1">Could not run skincare assistant</h4>
                <p className="text-xs text-gray-600 max-w-xs">{error}</p>
                <button
                  onClick={handleGenerate}
                  className="mt-4 px-3 py-1.5 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg text-xs font-semibold text-gray-700"
                >
                  Retry analysis
                </button>
              </div>
            )}

            {!loading && routine && (
              <div className="flex-1 overflow-y-auto max-h-[450px] pr-2 scrollbar-thin scrollbar-thumb-gray-200">
                {/* Source marker */}
                <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-teal-800 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-100">
                    <CheckCircle className="h-3 w-3" />
                    <span>{dataSource}</span>
                  </div>
                  <span className="text-[10px] font-mono text-gray-400">Siliguri Skincare Matrix</span>
                </div>

                <div className="prose prose-sm max-w-none text-left">
                  {formatMarkdown(routine)}
                </div>
              </div>
            )}
          </div>
          
          <div className="mt-3 flex items-start gap-2 bg-teal-50/40 border border-teal-100/60 rounded-xl p-3">
            <Info className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
            <p className="text-[11px] text-teal-900 leading-relaxed font-sans">
              <strong>Education Focus:</strong> This tool assists your skincare ingredient exploration. It does not replace prescription consultations. Visit our pharmacy in Saktigarh for personal support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
