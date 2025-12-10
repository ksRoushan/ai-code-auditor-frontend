import React, { useState } from 'react';
import { FaFileZipper, FaGithub, FaCloudArrowUp } from 'react-icons/fa6';

export default function LandingView({ onStartScan }) {
  const [activeTab, setActiveTab] = useState('zip');

  return (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-80px)] p-4">
      <div className="text-center mb-10 max-w-2xl">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Autonomous Code Security</h1>
        <p className="text-lg text-slate-500">Deploy AI agents to audit your code in seconds.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-2 w-full max-w-lg">
        {/* Tabs */}
        <div className="flex bg-slate-100 rounded-xl p-1 mb-6">
          <button 
            onClick={() => setActiveTab('zip')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all ${activeTab === 'zip' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
          >
            <FaFileZipper className="inline mr-2"/> Upload Zip
          </button>
          <button 
            onClick={() => setActiveTab('git')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all ${activeTab === 'git' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
          >
            <FaGithub className="inline mr-2"/> Git Repo
          </button>
        </div>

        {/* Input Area */}
        <div 
          onClick={onStartScan}
          className="p-8 border-2 border-dashed border-slate-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition cursor-pointer text-center group"
        >
          <FaCloudArrowUp className="text-4xl text-slate-300 group-hover:text-blue-500 mb-4 mx-auto transition" />
          <p className="font-medium text-slate-700">Click to start AI Audit</p>
        </div>
      </div>
    </div>
  );
}