import React, { useEffect, useState } from 'react';
// FIX: Changed 'FaCheckCircle' to 'FaCircleCheck'
import { FaCircleNotch, FaCircleCheck, FaRobot, FaFilter, FaMagnifyingGlass, FaListOl } from 'react-icons/fa6';

const AGENTS = [
  { name: "Repo Reader Agent", icon: <FaMagnifyingGlass /> },
  { name: "Static Analyzer", icon: <FaListOl /> },
  { name: "LLM Architect Review", icon: <FaRobot /> },
  { name: "Issue Categorizer", icon: <FaFilter /> },
  { name: "Priority Ranking", icon: <FaCircleCheck /> } // FIX: Updated icon usage here
];

export default function LoadingView({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (currentStep < AGENTS.length) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 800); 
      return () => clearTimeout(timer);
    } else {
      setTimeout(onComplete, 500); 
    }
  }, [currentStep, onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-80px)] bg-white">
      <div className="w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-8">Orchestrating AI Agents...</h2>
        <div className="space-y-3">
          {AGENTS.map((agent, index) => {
            const isCompleted = index < currentStep;
            const isActive = index === currentStep;
            
            return (
              <div key={index} className={`flex items-center justify-between p-3 rounded-lg border transition-all ${isActive ? 'bg-blue-50 border-blue-200' : 'border-slate-100'} ${isCompleted ? 'bg-green-50 border-green-100' : ''}`}>
                <div className="flex items-center gap-3">
                  <span className="text-slate-400">{agent.icon}</span>
                  <span className="text-sm font-medium text-slate-700">{agent.name}</span>
                </div>
                {isActive && <FaCircleNotch className="animate-spin text-blue-500" />}
                {/* FIX: Updated icon usage here */}
                {isCompleted && <FaCircleCheck className="text-green-500" />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}