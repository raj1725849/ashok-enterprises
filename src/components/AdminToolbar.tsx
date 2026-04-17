/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Settings, BookOpen, LogOut, Wrench } from "lucide-react";

interface AdminToolbarProps {
  onLogout: () => void;
  onManageListings: () => void;
  onManageBlog: () => void;
}

export default function AdminToolbar({ onLogout, onManageListings, onManageBlog }: AdminToolbarProps) {
  return (
    <div className="bg-[#C9A84C] h-11 flex items-center justify-between px-10 text-brand-darkest z-[10001] sticky top-0 border-b border-black/10">
      <div className="flex items-center gap-2 font-bold text-[11px] uppercase tracking-widest">
        <Wrench size={14} className="stroke-[3px]" />
        Admin Mode Active
      </div>

      <div className="flex items-center gap-6">
        <button 
          onClick={onManageListings}
          className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider hover:text-black transition-colors"
        >
          <Settings size={14} />
          Manage Listings
        </button>
        <button 
          onClick={onManageBlog}
          className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider hover:text-black transition-colors"
        >
          <BookOpen size={14} />
          Manage Blog
        </button>
        <div className="w-[1px] h-4 bg-black/20 mx-2" />
        <button 
          onClick={onLogout}
          className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider hover:text-red-800 transition-colors"
        >
          <LogOut size={14} />
          Logout
        </button>
      </div>
    </div>
  );
}
