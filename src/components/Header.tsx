import { Search, Bell, Settings, User } from 'lucide-react';

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (val: string) => void;
}

export default function Header({ searchTerm, onSearchChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/50 h-16 w-full px-6 flex justify-between items-center max-w-7xl mx-auto">
      {/* Brand Logo & Title */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg shadow-sm">
          🩺
        </div>
        <div className="flex flex-col">
          <h1 className="font-sans text-lg font-bold text-slate-900 tracking-tight leading-tight">
            Healthcare AI Agent Portal
          </h1>
          <p className="font-mono text-[10px] uppercase tracking-wider font-semibold text-slate-500/80">
            Collaborative AI Workspace
          </p>
        </div>
      </div>

      {/* Global Interactive Elements */}
      <div className="flex items-center gap-6">
        {/* Search Field */}
        <div className="hidden md:flex items-center bg-slate-50 border border-slate-200/60 px-4 py-2 rounded-full gap-2 w-72 focus-within:border-blue-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100 transition-all">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            className="bg-transparent border-none focus:outline-none text-xs w-full text-slate-700 placeholder:text-slate-400"
            placeholder="Search clinical issues or agents..."
            type="text"
            value={searchTerm}
            onInput={(e) => onSearchChange((e.target as HTMLInputElement).value)}
          />
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 text-slate-600">
          <button className="p-2 hover:bg-slate-100 rounded-full transition-colors relative" title="Notifications">
            <Bell className="w-4.5 h-4.5" />
            <span className="absolute top-1.5 right-1.5 w-2.0 h-2.0 bg-red-500 rounded-full ring-2 ring-white"></span>
          </button>
          
          <button className="p-2 hover:bg-slate-100 rounded-full transition-colors" title="Workspace Settings">
            <Settings className="w-4.5 h-4.5" />
          </button>

          <div className="h-6 w-px bg-slate-200 mx-1"></div>

          {/* Profile Onboarding */}
          <div className="flex items-center gap-3.5 pl-1">
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs ring-4 ring-blue-50">
              JD
            </div>
            <div className="hidden lg:flex flex-col text-left">
              <span className="font-sans text-xs font-semibold text-slate-800 leading-none">
                Dr. Jane Doe
              </span>
              <span className="text-[10px] font-mono text-slate-400 font-medium">
                Chief Medical Officer
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
