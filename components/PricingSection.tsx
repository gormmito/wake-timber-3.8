
import React, { useEffect, useState } from 'react';
import { Info } from 'lucide-react';

interface SpeciesPricing {
  species: string;
  wet: string;
  dry: string;
  inStock: boolean;
}

export const PricingSection: React.FC = () => {
  const [pricingData, setPricingData] = useState<SpeciesPricing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPricing = async () => {
      try {
        const response = await fetch('https://docs.google.com/spreadsheets/d/e/2PACX-1vTAnJJRNVUgvfZEMRxFhjWen3xD4FOau962Or26ZL2wwixujfeQ18aBobigT2wGfW5a8ZM0vNgwlxWf/pub?gid=0&single=true&output=csv');
        const csvText = await response.text();
        
        // Basic CSV parsing (Species, Wet, Dry, In Stock)
        const rows = csvText.split('\n').filter(row => row.trim() !== '');
        // Skip the header row if it exists or if we know row[0] is header
        const dataRows = rows.slice(1);
        
        const parsed = dataRows.map(row => {
          const columns = row.split(',').map(col => col.trim());
          return {
            species: columns[0] || 'Unknown',
            wet: columns[1] || 'TBD',
            dry: columns[2] || 'TBD',
            inStock: (columns[3] || '').toLowerCase() !== 'no'
          };
        }).filter(item => item.species !== 'Unknown');

        setPricingData(parsed);
      } catch (error) {
        console.error('Error fetching pricing data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPricing();
  }, []);

  return (
    <section id="pricing" className="py-24 bg-[#1C1917] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-extrabold mb-6 leading-none tracking-tighter">
            Lumber <span className="text-[#85562E]">Pricing</span>
          </h2>
          <p className="text-stone-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Your Local Source for <strong>Affordable, High Quality</strong> Lumber. <br/>
            Serving Wake County with custom cuts, fair pricing, and flexible pickup.
          </p>
        </div>

        <div className="relative overflow-x-auto rounded-3xl border border-stone-800 bg-stone-900/30 backdrop-blur-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-stone-800 bg-stone-900/50">
                <th className="px-8 py-6 text-sm font-black uppercase tracking-[0.2em] text-[#85562E]">Species</th>
                <th className="px-8 py-6 text-sm font-black uppercase tracking-[0.2em] text-stone-400 text-center">Wet</th>
                <th className="px-8 py-6 text-sm font-black uppercase tracking-[0.2em] text-stone-400 text-center">Dry</th>
              </tr>
              <tr className="bg-stone-900/20 border-b border-stone-800/30">
                <th></th>
                <th className="px-8 py-2 text-[10px] font-bold uppercase tracking-widest text-stone-500 text-center">Price per board foot (BF)</th>
                <th className="px-8 py-2 text-[10px] font-bold uppercase tracking-widest text-stone-500 text-center">Price per board foot (BF)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-800/50">
              {loading ? (
                <tr>
                  <td colSpan={3} className="px-8 py-12 text-center text-stone-500 font-medium">Loading pricing data...</td>
                </tr>
              ) : (
                pricingData.map((row, idx) => (
                  <tr 
                    key={idx} 
                    className={`transition-colors group ${!row.inStock ? 'opacity-40' : 'hover:bg-stone-800/30'}`}
                  >
                    <td className="px-8 py-6 font-bold text-lg text-white group-hover:text-[#85562E] transition-colors">
                      <div className="flex items-center gap-3">
                        {row.species}
                        {!row.inStock && (
                          <span className="text-[10px] font-black tracking-tighter bg-stone-700 text-stone-400 px-2 py-0.5 rounded uppercase">Out of Stock</span>
                        )}
                      </div>
                    </td>
                    
                    {/* Wet Column */}
                    <td className="px-8 py-6 text-center">
                      <div className="flex flex-col items-center">
                        <span className="text-[10px] uppercase tracking-widest text-stone-600 font-black mb-0.5">starting at</span>
                        <span className="font-mono text-stone-300 text-lg">${row.wet}</span>
                      </div>
                    </td>
  
                    {/* Dry Column */}
                    <td className="px-8 py-6 text-center">
                      <div className="flex flex-col items-center">
                        <span className="text-[10px] uppercase tracking-widest text-stone-600 font-black mb-0.5">starting at</span>
                        <span className="font-mono text-stone-300 text-lg">${row.dry}</span>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-8 p-8 bg-[#85562E]/5 rounded-2xl border border-[#85562E]/20">
          <div className="flex items-start gap-4">
            <Info className="text-[#85562E] shrink-0 mt-1" size={24} />
            <div className="space-y-2">
              <p className="text-lg text-white font-bold">Base Rates & Customization</p>
              <p className="text-sm text-stone-300 leading-relaxed max-w-2xl">
                Please note that the listed prices are <strong>starting rates</strong> per board foot (BF). 
                We typically apply premiums for custom orders, specialty cuts, book-matched sets, or specific grain patterns. 
                Contact us for a precise quote tailored to your project's specifications.
              </p>
            </div>
          </div>
          <a href="#quote" className="whitespace-nowrap px-8 py-4 bg-[#85562E] text-white rounded-xl font-bold hover:bg-[#6b4525] transition-all hover:scale-105 shadow-xl shadow-[#85562E]/20">
            Request Precise Quote
          </a>
        </div>
      </div>
    </section>
  );
};
