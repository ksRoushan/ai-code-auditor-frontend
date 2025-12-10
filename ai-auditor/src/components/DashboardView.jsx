import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { FaFile, FaListOl, FaDownload, FaRotateRight, FaTriangleExclamation, FaRobot, FaCheck, FaArrowRight } from 'react-icons/fa6';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function DashboardView() {
  // --- MOCK DATA ---
  const chartData = {
    labels: ['Security', 'Bug', 'Style', 'Perf'],
    datasets: [{
      data: [40, 25, 20, 15],
      backgroundColor: ['#ef4444', '#f97316', '#3b82f6', '#10b981'],
      borderWidth: 0,
      hoverOffset: 4
    }]
  };

  const issues = [
    { 
      id: 'SQL-INJ-001', 
      priority: 'critical', 
      title: 'Potential SQL Injection in User Service', 
      desc: 'Raw SQL query constructed using f-strings detected in `get_user_by_id`. This allows attackers to manipulate database queries.', 
      file: 'services/user.py', 
      line: 42 
    },
    { 
      id: 'SEC-CFG-002', 
      priority: 'critical', 
      title: 'Debug Mode Enabled in Production', 
      desc: 'Flask application initialized with `debug=True`. This exposes the interactive debugger and sensitive environment details.', 
      file: 'app.py', 
      line: 8 
    },
    { 
      id: 'AUTH-003', 
      priority: 'high', 
      title: 'Weak Password Hashing Algorithm', 
      desc: 'MD5 is used for password hashing. It is cryptographically broken and susceptible to collision attacks.', 
      file: 'utils/auth.py', 
      line: 115 
    }
  ];

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto font-sans text-slate-800">
      {/* --- HEADER --- */}
      <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b border-slate-200 pb-6">
        
        {/* LEFT SIDE */}
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-slate-900">Audit Report</h1>
            <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded uppercase">Ready</span>
          </div>
          <p className="text-slate-500">
            Project: <span className="font-mono font-semibold text-slate-700">payment-gateway-v2</span> • 
            Branch: <span className="font-mono">main</span>
          </p>
        </div>

        {/* RIGHT SIDE BUTTONS */}
        <div className="flex gap-3 mt-4 md:mt-0">
          <button className="flex items-center bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2 rounded-lg text-sm font-semibold shadow-sm transition">
            <FaDownload className="mr-2" /> PDF
          </button>

          <button
            onClick={() => window.location.reload()}
            className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm transition"
          >
            <FaRotateRight className="mr-2" /> New Scan
          </button>
        </div>

      </div>



      {/* --- TOP KPI CARDS --- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        
        {/* Score Card */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 md:col-span-1 flex flex-col justify-between">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Quality Score</p>
          <div className="mt-4 flex items-end gap-2">
            <span className="text-5xl font-black text-slate-900">4.2</span>
            <span className="text-xl text-slate-400 font-medium mb-1">/ 10</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2 mt-4 overflow-hidden">
            <div className="bg-red-500 h-2 rounded-full" style={{ width: '42%' }}></div>
          </div>
          <p className="text-xs text-red-500 mt-2 font-medium flex items-center">
            <FaTriangleExclamation className="mr-1" /> Critical vulnerabilities found
          </p>
        </div>

        {/* Breakdown Cards */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 md:col-span-3 grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-red-50 rounded-lg border border-red-100 flex flex-col justify-center">
            <div className="text-red-600 text-3xl font-bold mb-1">2</div>
            <div className="text-xs font-bold text-red-400 uppercase">Critical</div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-100 flex flex-col justify-center">
            <div className="text-orange-600 text-3xl font-bold mb-1">5</div>
            <div className="text-xs font-bold text-orange-400 uppercase">High</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-100 flex flex-col justify-center">
            <div className="text-blue-600 text-3xl font-bold mb-1">12</div>
            <div className="text-xs font-bold text-blue-400 uppercase">Low/Info</div>
          </div>
        </div>
      </div>

      {/* --- MAIN GRID --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: ISSUES LIST (2/3 Width) */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            
            {/* Table Header */}
            <div className="p-5 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
              <h3 className="font-bold text-slate-800">Prioritized Issues</h3>
              <div className="flex gap-2 text-xs">
                <span className="px-3 py-1 bg-white border border-slate-200 rounded-md cursor-pointer hover:border-blue-500 text-slate-600 shadow-sm">All</span>
                <span className="px-3 py-1 bg-transparent border border-transparent rounded-md cursor-pointer hover:bg-slate-200 text-slate-500">Security</span>
              </div>
            </div>
            
            {/* List Items */}
            <div className="divide-y divide-slate-100">
              {issues.map((issue) => (
                <div key={issue.id} className="p-6 hover:bg-slate-50 transition group cursor-pointer">
                  
                  {/* Top Row: Badge & ID */}
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase border 
                        ${issue.priority === 'critical' ? 'bg-red-100 text-red-700 border-red-200' : 
                          issue.priority === 'high' ? 'bg-orange-100 text-orange-700 border-orange-200' : 
                          'bg-blue-100 text-blue-700 border-blue-200'}`}>
                        {issue.priority}
                      </span>
                      <span className="text-xs font-mono text-slate-400">{issue.id}</span>
                    </div>
                    <span className="text-xs font-bold text-slate-300 group-hover:text-blue-500 transition flex items-center">
                      View Fix <FaArrowRight className="ml-1" />
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h4 className="font-bold text-slate-800 text-sm mb-1">{issue.title}</h4>
                  <p className="text-sm text-slate-500 mb-3 leading-relaxed">
                    {issue.desc}
                  </p>

                  {/* Footer: File & Line */}
                  <div className="flex items-center gap-4 text-xs text-slate-400 font-mono mt-2">
                    <span className="flex items-center"><FaFile className="mr-1.5"/> {issue.file}</span>
                    <span className="flex items-center"><FaListOl className="mr-1.5"/> Line {issue.line}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: AI INSIGHTS & CHART (1/3 Width) */}
        <div className="space-y-6">
          
          {/* AI Insights Card (Dark) */}
          <div className="bg-slate-900 rounded-xl shadow-lg p-6 text-white relative overflow-hidden">
             {/* Subtle Glow Effect */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>
            
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2 relative z-10">
              <FaRobot className="text-blue-400" /> AI Insights
            </h3>
            <ul className="space-y-4 relative z-10">
              <li className="flex gap-3 text-sm text-slate-300">
                <FaCheck className="mt-1 text-green-400 flex-shrink-0" />
                <span>Switch to an ORM (like SQLAlchemy) to eliminate SQL injection risks entirely.</span>
              </li>
              <li className="flex gap-3 text-sm text-slate-300">
                <FaCheck className="mt-1 text-green-400 flex-shrink-0" />
                <span>Implement environment variables for configuration instead of hardcoding flags.</span>
              </li>
              <li className="flex gap-3 text-sm text-slate-300">
                <FaCheck className="mt-1 text-green-400 flex-shrink-0" />
                <span>Add a `requirements.txt` to ensure reproducible builds.</span>
              </li>
            </ul>
          </div>

          {/* Chart Card */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h4 className="font-bold text-slate-800 text-sm mb-4">Issues by Category</h4>
            <div className="h-48 flex justify-center">
               <Doughnut 
                 data={chartData} 
                 options={{ 
                   maintainAspectRatio: false, 
                   cutout: '70%', 
                   plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 20 } } } 
                 }} 
               />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}