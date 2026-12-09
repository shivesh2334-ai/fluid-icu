import React from 'react';
import { Fluid } from '../types';
import { Droplet, Ban, CheckCircle, FlaskConical } from 'lucide-react';

interface FluidCardProps {
  fluid: Fluid;
}

export const FluidCard: React.FC<FluidCardProps> = ({ fluid }) => {
  const bgColor = `bg-${fluid.color}/10`;
  const borderColor = `border-${fluid.color}`;
  const textColor = `text-${fluid.color}`;
  
  // Tailwind color classes mapping for dynamic usage (Tailwind needs full strings to purge correctly, 
  // but for this example assume safe list or standard palette. 
  // We'll use style objects for border/text to be safe if classes aren't pre-scanned, 
  // but strictly using Tailwind classes requires them to be static. 
  // To keep it simple and robust, we map the color prop to concrete classes.)
  
  const getColorClasses = (color: string) => {
    switch(color) {
      case 'blue-500': return { border: 'border-blue-500', text: 'text-blue-700', bg: 'bg-blue-50', badge: 'bg-blue-100 text-blue-800' };
      case 'teal-500': return { border: 'border-teal-500', text: 'text-teal-700', bg: 'bg-teal-50', badge: 'bg-teal-100 text-teal-800' };
      case 'yellow-500': return { border: 'border-yellow-500', text: 'text-yellow-700', bg: 'bg-yellow-50', badge: 'bg-yellow-100 text-yellow-800' };
      case 'purple-500': return { border: 'border-purple-500', text: 'text-purple-700', bg: 'bg-purple-50', badge: 'bg-purple-100 text-purple-800' };
      case 'orange-400': return { border: 'border-orange-400', text: 'text-orange-700', bg: 'bg-orange-50', badge: 'bg-orange-100 text-orange-800' };
      case 'red-500': return { border: 'border-red-500', text: 'text-red-700', bg: 'bg-red-50', badge: 'bg-red-100 text-red-800' };
      case 'indigo-400': return { border: 'border-indigo-400', text: 'text-indigo-700', bg: 'bg-indigo-50', badge: 'bg-indigo-100 text-indigo-800' };
      default: return { border: 'border-slate-300', text: 'text-slate-700', bg: 'bg-white', badge: 'bg-slate-100 text-slate-800' };
    }
  };

  const classes = getColorClasses(fluid.color);

  return (
    <div className={`rounded-xl border-l-4 ${classes.border} shadow-sm bg-white overflow-hidden hover:shadow-md transition-shadow duration-200`}>
      <div className={`p-4 ${classes.bg} border-b border-slate-100 flex justify-between items-start`}>
        <div>
          <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
             <FlaskConical className={`w-5 h-5 ${classes.text}`} />
             {fluid.name}
          </h3>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-1">{fluid.tonicityDetail || fluid.tonicity} {fluid.category}</p>
        </div>
        {fluid.shortName && (
          <span className={`text-xs font-bold px-2 py-1 rounded-md ${classes.badge}`}>
            {fluid.shortName}
          </span>
        )}
      </div>
      
      <div className="p-4 space-y-4">
        {/* Contents */}
        <div className="text-sm text-slate-600">
           <span className="font-semibold text-slate-900 block mb-1">Contains:</span>
           {fluid.contents.join(', ')}
        </div>

        {/* Uses & Avoids Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-sm font-bold text-emerald-700 mb-2">
              <CheckCircle className="w-4 h-4" />
              USES
            </div>
            <ul className="text-sm text-slate-600 space-y-1">
              {fluid.uses.map((use, i) => (
                <li key={i} className="flex items-start gap-1">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-emerald-400 shrink-0"></span>
                  {use}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <div className="flex items-center gap-1.5 text-sm font-bold text-rose-700 mb-2">
              <Ban className="w-4 h-4" />
              AVOID IN
            </div>
            {fluid.avoids.length > 0 ? (
              <ul className="text-sm text-slate-600 space-y-1">
                {fluid.avoids.map((avoid, i) => (
                  <li key={i} className="flex items-start gap-1">
                     <span className="mt-1.5 w-1 h-1 rounded-full bg-rose-400 shrink-0"></span>
                    {avoid}
                  </li>
                ))}
              </ul>
            ) : (
               <span className="text-sm text-slate-400 italic">None listed</span>
            )}
          </div>
        </div>

        {/* Tip */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-900 flex gap-2">
          <Droplet className="w-5 h-5 text-amber-500 shrink-0" />
          <div>
            <span className="font-bold">TIP: </span>
            {fluid.tip}
          </div>
        </div>
      </div>
    </div>
  );
};
