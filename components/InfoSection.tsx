import React from 'react';
import { MEMORY_TRICKS, SAFETY_PROTOCOL } from '../constants';
import { Lightbulb, ShieldAlert, Anchor, Expand, Shrink } from 'lucide-react';

export const InfoSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'anchor': return <Anchor className="w-6 h-6 text-blue-500" />;
      case 'expand': return <Expand className="w-6 h-6 text-orange-500" />;
      case 'shrink': return <Shrink className="w-6 h-6 text-red-500" />;
      default: return <Lightbulb className="w-6 h-6 text-yellow-500" />;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Memory Tricks */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-6 h-6 text-yellow-500" />
          <h2 className="text-xl font-bold text-slate-800">Easy Memory Tricks</h2>
        </div>
        <div className="grid gap-4">
          {MEMORY_TRICKS.map((trick, idx) => (
            <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex gap-4">
              <div className="shrink-0 p-3 bg-slate-50 rounded-lg h-fit">
                {getIcon(trick.icon)}
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">{trick.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{trick.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Safety Protocol */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <ShieldAlert className="w-6 h-6 text-rose-500" />
          <h2 className="text-xl font-bold text-slate-800">Safety Protocol Box</h2>
        </div>
        <div className="bg-rose-50 border-2 border-rose-200 rounded-xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <ShieldAlert className="w-40 h-40 text-rose-500" />
          </div>
          <ul className="space-y-3 relative z-10">
            {SAFETY_PROTOCOL.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-rose-900 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 shrink-0"></span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        
        {/* Additional Tip Box based on Image */}
        <div className="mt-6 bg-indigo-50 border border-indigo-200 rounded-xl p-5">
            <h3 className="font-bold text-indigo-900 mb-2 text-sm uppercase tracking-wide">Special Fluids Note</h3>
            <p className="text-sm text-indigo-800 mb-2">
                <span className="font-bold">Plasma-Lyte:</span> Balanced solution similar to plasma. "Closest to Plasma".
            </p>
            <p className="text-sm text-indigo-800">
                <span className="font-bold">TPN (Total Parenteral Nutrition):</span> Needs central line usually.
            </p>
        </div>
      </div>
    </div>
  );
};
