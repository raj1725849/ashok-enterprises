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
    <div className="bg-[#C9A84C] h-auto min-h-11 py-2 md:py-0 md:h-11 flex flex-col md:flex-row items-center justify-between px-4 md:px-10 text-brand-darkest z-[10001] sticky top-0 border-b border-black/10 gap-2 md:gap-0">
      <div className="flex items-center gap-2 font-bold text-[10px] md:text-[11px] uppercase tracking-widest">
        <Wrench size={14} className="stroke-[3px]" />
        Admin Mode Active
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <button 
          onClick={onManageListings}
          className="flex items-center gap-1.5 md:gap-2 text-[9px] md:text-[10px] font-bold uppercase tracking-wider hover:text-black transition-colors"
        >
          <Settings size={14} />
          <span className="hidden xs:inline">Manage Listings</span>
          <span className="xs:hidden">Listings</span>
        </button>
        <button 
          onClick={onManageBlog}
          className="flex items-center gap-1.5 md:gap-2 text-[9px] md:text-[10px] font-bold uppercase tracking-wider hover:text-black transition-colors"
        >
          <BookOpen size={14} />
          <span className="hidden xs:inline">Manage Blog</span>
          <span className="xs:hidden">Blog</span>
        </button>
        <div className="w-[1px] h-4 bg-black/20 mx-1 md:mx-2" />
        <button 
          onClick={onLogout}
          className="flex items-center gap-1.5 md:gap-2 text-[9px] md:text-[10px] font-bold uppercase tracking-wider hover:text-red-800 transition-colors"
        >
          <LogOut size={14} />
          Logout
        </button>
      </div>
    </div>
  );
}
