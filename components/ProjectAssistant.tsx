
import React, { useState } from 'react';
import { getProjectEstimateAdvice } from '../services/geminiService';
import { Sparkles, MessageSquare, Send } from 'lucide-react';

export const ProjectAssistant: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const advice = await getProjectEstimateAdvice(input);
    setResponse(advice);
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-3xl border border-stone-200 p-8 shadow-sm hover:shadow-xl transition-shadow">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-700">
          <Sparkles size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-stone-900">Project Assistant</h3>
          <p className="text-stone-500 text-sm">Describe what you're building for instant timber advice.</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., I'm building a 12ft dining table and need live-edge walnut slabs..."
            className="w-full p-4 pr-12 rounded-2xl border border-stone-200 focus:ring-2 focus:ring-green-800 focus:border-transparent outline-none min-h-[100px] text-stone-700"
          />
          <button
            onClick={handleAsk}
            disabled={loading || !input}
            className="absolute bottom-4 right-4 p-2 bg-stone-900 text-white rounded-xl hover:bg-green-800 transition-colors disabled:opacity-50"
          >
            {loading ? <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" /> : <Send size={20} />}
          </button>
        </div>

        {response && (
          <div className="bg-stone-50 p-6 rounded-2xl border border-stone-100 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-start gap-3">
              <MessageSquare className="text-green-700 shrink-0 mt-1" size={18} />
              <p className="text-stone-700 leading-relaxed italic">{response}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
