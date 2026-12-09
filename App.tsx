
import React, { useState } from 'react';
import { FLUIDS } from './constants';
import { FluidCard } from './components/FluidCard';
import { DecisionWizard } from './components/DecisionWizard';
import { InfoSection } from './components/InfoSection';
import { AIChat } from './components/AIChat';
import { 
  LayoutDashboard, 
  GitBranch, 
  BookOpen, 
  Bot,
  Droplet
} from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState<'library' | 'wizard' | 'info' | 'chat'>('library');

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Droplet className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">IV Fluids<span className="text-blue-600">Guide</span></h1>
          </div>
          <div className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full hidden sm:block">
            Based on Clinical Guidelines
          </div>
        </div>
      </header>

      {/* Mobile Navigation (Bottom) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-50 md:hidden">
        <div className="flex justify-around items-center h-16">
          <button 
            onClick={() => setActiveTab('library')}
            className={`flex flex-col items-center gap-1 w-full h-full justify-center ${activeTab === 'library' ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-[10px] font-medium">Library</span>
          </button>
          <button 
            onClick={() => setActiveTab('wizard')}
            className={`flex flex-col items-center gap-1 w-full h-full justify-center ${activeTab === 'wizard' ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <GitBranch className="w-5 h-5" />
            <span className="text-[10px] font-medium">Decide</span>
          </button>
          <button 
            onClick={() => setActiveTab('info')}
            className={`flex flex-col items-center gap-1 w-full h-full justify-center ${activeTab === 'info' ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <BookOpen className="w-5 h-5" />
            <span className="text-[10px] font-medium">Tips</span>
          </button>
          <button 
            onClick={() => setActiveTab('chat')}
            className={`flex flex-col items-center gap-1 w-full h-full justify-center ${activeTab === 'chat' ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <Bot className="w-5 h-5" />
            <span className="text-[10px] font-medium">AI Chat</span>
          </button>
        </div>
      </nav>

      {/* Desktop Navigation (Top) */}
      <div className="hidden md:block bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button 
              onClick={() => setActiveTab('library')}
              className={`py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'library' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Fluid Library
            </button>
            <button 
              onClick={() => setActiveTab('wizard')}
              className={`py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'wizard' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}
            >
              <GitBranch className="w-4 h-4" />
              Decision Wizard
            </button>
            <button 
              onClick={() => setActiveTab('info')}
              className={`py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'info' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}
            >
              <BookOpen className="w-4 h-4" />
              Cheatsheet & Safety
            </button>
            <button 
              onClick={() => setActiveTab('chat')}
              className={`py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'chat' ? 'border-blue-500 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}
            >
              <Bot className="w-4 h-4" />
              AI Assistant
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {activeTab === 'library' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
                Crystalloids
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {FLUIDS.filter(f => f.category === 'Crystalloid').map(fluid => (
                  <FluidCard key={fluid.id} fluid={fluid} />
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-2 h-8 bg-indigo-500 rounded-full"></span>
                Colloids
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {FLUIDS.filter(f => f.category === 'Colloid').map(fluid => (
                  <FluidCard key={fluid.id} fluid={fluid} />
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'wizard' && (
          <div className="animate-in fade-in zoom-in-95 duration-300">
             <DecisionWizard />
          </div>
        )}

        {activeTab === 'info' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <InfoSection />
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-2xl mx-auto">
            <AIChat />
          </div>
        )}

      </main>
    </div>
  );
}

export default App;
