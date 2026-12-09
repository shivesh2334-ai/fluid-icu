import React, { useState } from 'react';
import { SCENARIOS, FLUIDS } from '../constants';
import { FluidCard } from './FluidCard';
import { Activity, AlertTriangle, ArrowRight, RotateCcw } from 'lucide-react';

export const DecisionWizard: React.FC = () => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(null);

  const handleScenarioChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedScenarioId(e.target.value);
  };

  const selectedScenario = SCENARIOS.find(s => s.id === selectedScenarioId);
  
  const recommendedFluids = selectedScenario 
    ? FLUIDS.filter(f => selectedScenario.recommendation.includes(f.id))
    : [];

  const handleReset = () => {
    setSelectedScenarioId(null);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-100 rounded-full text-blue-600">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Clinical Decision Flowchart</h2>
            <p className="text-slate-500">Select a patient condition to view recommended fluids.</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Patient Scenario / Condition
            </label>
            <div className="relative">
              <select
                value={selectedScenarioId || ''}
                onChange={handleScenarioChange}
                className="block w-full pl-4 pr-10 py-3 text-base border-slate-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg border bg-slate-50"
              >
                <option value="" disabled>Select a scenario...</option>
                {SCENARIOS.map(scenario => (
                  <option key={scenario.id} value={scenario.id}>
                    {scenario.condition}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {selectedScenario && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center gap-2 mb-4 text-slate-400">
                <ArrowRight className="w-5 h-5 mx-auto rotate-90 md:rotate-0 md:mx-0" />
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded-r-lg">
                <h3 className="font-bold text-blue-900 flex items-center gap-2">
                   Recommendation Logic
                </h3>
                <p className="text-blue-800 mt-1">{selectedScenario.notes}</p>
              </div>

              <h3 className="font-semibold text-slate-900 mb-4">Recommended Fluid(s):</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {recommendedFluids.map(fluid => (
                  <FluidCard key={fluid.id} fluid={fluid} />
                ))}
              </div>

              <button 
                onClick={handleReset}
                className="mt-8 flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors mx-auto"
              >
                <RotateCcw className="w-4 h-4" />
                Start Over
              </button>
            </div>
          )}

          {!selectedScenario && (
            <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-300">
              <AlertTriangle className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500">Select a scenario above to begin the decision tree.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
