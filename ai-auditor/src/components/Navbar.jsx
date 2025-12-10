import React from 'react';
import { FaShieldHalved } from 'react-icons/fa6'; // Using React Icons

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 text-white p-2 rounded-lg">
          <FaShieldHalved className="text-xl" />
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-900">
          AI Code<span className="text-blue-600">Auditor</span>
        </span>
      </div>
      <div className="text-sm text-slate-500">
        <span className="mr-4">System Operational</span>
      </div>
    </nav>
  );
}