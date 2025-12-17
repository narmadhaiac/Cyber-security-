import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, ShieldCheck, ShieldAlert, Lock, Info, Terminal, Zap } from 'lucide-react';
import { analyzePassword, formatTime } from './utils/passwordLogic';
import { Meter } from './components/Meter';
import { SecurityChat } from './components/SecurityChat';
import { PasswordAnalysis, ATTACK_SPEEDS, AttackScenario } from './types';

function App() {
  const [password, setPassword] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [analysis, setAnalysis] = useState<PasswordAnalysis | null>(null);
  const [showAi, setShowAi] = useState(false);

  useEffect(() => {
    setAnalysis(analyzePassword(password));
  }, [password]);

  const toggleVisibility = () => setIsVisible(!isVisible);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Header & Main Content - Left Column */}
        <div className="lg:col-span-7 space-y-6">
          <header className="space-y-2">
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <ShieldCheck className="text-indigo-500 w-8 h-8" />
              FortressKey
            </h1>
            <p className="text-slate-400">
              Interactive Password Strength Analyzer & Brute Force Simulator
            </p>
          </header>

          {/* Password Input Card */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl shadow-black/50">
            <div className="relative mb-6">
              <input
                type={isVisible ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Type a password to analyze..."
                className="w-full bg-slate-950 border-2 border-slate-700 hover:border-slate-600 focus:border-indigo-500 rounded-xl px-5 py-4 text-lg outline-none transition-all font-mono tracking-wider text-white"
              />
              <button
                onClick={toggleVisibility}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 p-1"
              >
                {isVisible ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Strength Meter */}
            <div className="mb-6">
              <Meter score={analysis?.score || 0} strength={analysis?.strength || 'Too Short'} />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-800">
                <div className="text-slate-500 text-xs uppercase font-bold mb-1">Length</div>
                <div className="text-xl font-mono text-white">{password.length} <span className="text-sm text-slate-500">chars</span></div>
              </div>
              <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-800">
                <div className="text-slate-500 text-xs uppercase font-bold mb-1">Entropy</div>
                <div className="text-xl font-mono text-white">{analysis?.entropy} <span className="text-sm text-slate-500">bits</span></div>
              </div>
            </div>

            {/* Requirements Checklist */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
              <RequirementItem label="Length (8+)" met={password.length >= 8} />
              <RequirementItem label="Lowercase" met={analysis?.hasLower || false} />
              <RequirementItem label="Uppercase" met={analysis?.hasUpper || false} />
              <RequirementItem label="Numbers" met={analysis?.hasNumber || false} />
              <RequirementItem label="Symbols" met={analysis?.hasSpecial || false} />
            </div>
          </div>

          {/* Tips Section */}
          {analysis && analysis.tips.length > 0 && (
            <div className="bg-indigo-950/30 border border-indigo-900/50 rounded-xl p-5">
              <h3 className="text-indigo-300 font-semibold mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4" /> Improvement Tips
              </h3>
              <ul className="space-y-2">
                {analysis.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-indigo-100/80 text-sm">
                    <span className="text-indigo-400 mt-1">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Simulator & Chat - Right Column */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Brute Force Simulator Card */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                <Lock className="w-32 h-32 text-slate-100" />
            </div>
            
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-rose-500" />
              Brute Force Simulator
            </h2>
            
            <div className="space-y-4">
               {/* Main Highlight */}
               <div className="bg-slate-950 border border-slate-700 rounded-xl p-5 text-center">
                 <div className="text-slate-500 text-sm mb-1">Time to crack with modern GPU Rig</div>
                 <div className={`text-2xl md:text-3xl font-bold font-mono ${
                   (analysis?.crackTimeSeconds || 0) < 60 ? 'text-rose-500' : 
                   (analysis?.crackTimeSeconds || 0) < 86400 * 30 ? 'text-yellow-500' : 'text-emerald-400'
                 }`}>
                   {formatTime(analysis?.crackTimeSeconds || 0)}
                 </div>
               </div>

               {/* Other Scenarios */}
               <div className="space-y-3">
                 <ScenarioRow 
                   label="Hacker with Laptop" 
                   speed={ATTACK_SPEEDS[AttackScenario.DESKTOP]} 
                   entropy={analysis?.entropy || 0} 
                 />
                 <ScenarioRow 
                   label="Fast GPU Farm" 
                   speed={ATTACK_SPEEDS[AttackScenario.GPU_RIG]} 
                   entropy={analysis?.entropy || 0} 
                   active
                 />
                 <ScenarioRow 
                   label="Supercomputer" 
                   speed={ATTACK_SPEEDS[AttackScenario.SUPERCOMPUTER]} 
                   entropy={analysis?.entropy || 0} 
                 />
               </div>
            </div>
          </div>

          {/* AI Toggle */}
          <button 
            onClick={() => setShowAi(!showAi)}
            className="w-full py-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-xl font-medium shadow-lg shadow-indigo-900/50 transition-all flex items-center justify-center gap-2"
          >
             {showAi ? 'Hide AI Advisor' : 'Ask AI Security Advisor'}
             <Info className="w-4 h-4" />
          </button>

          {/* AI Chat Widget */}
          <div className={`transition-all duration-500 ease-in-out ${showAi ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 h-0 overflow-hidden'}`}>
             <SecurityChat isVisible={showAi} />
          </div>

        </div>
      </div>
    </div>
  );
}

// Subcomponents for cleaner App.tsx
const RequirementItem = ({ label, met }: { label: string; met: boolean }) => (
  <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${
    met ? 'bg-emerald-950/30 border-emerald-900 text-emerald-300' : 'bg-slate-900 border-slate-800 text-slate-500'
  }`}>
    {met ? <ShieldCheck size={14} /> : <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-600" />}
    <span>{label}</span>
  </div>
);

const ScenarioRow = ({ label, speed, entropy, active = false }: { label: string; speed: number; entropy: number; active?: boolean }) => {
   const combinations = Math.pow(2, entropy);
   const seconds = entropy > 0 ? combinations / speed : 0;
   
   return (
     <div className={`flex justify-between items-center p-3 rounded-lg border text-sm ${
       active ? 'bg-slate-800 border-indigo-500/50' : 'border-slate-800 text-slate-400'
     }`}>
       <span>{label}</span>
       <span className={`font-mono ${active ? 'text-white font-bold' : ''}`}>
         {formatTime(seconds)}
       </span>
     </div>
   );
};

export default App;