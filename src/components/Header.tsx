import { Menu, Scale, Shield } from "lucide-react";

interface HeaderProps {
  onToggleDrawer: () => void;
  onOpenRegister: () => void;
}

export default function Header({ onToggleDrawer, onOpenRegister }: HeaderProps) {
  return (
    <header 
      id="main-navigation-header" 
      className="sticky top-0 z-40 bg-[#f3df9c] text-slate-900 shadow-md py-3 px-4 transition-all"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo & Subtitle */}
        <a href="/" className="flex items-center gap-2.5 hover:opacity-95 transition-opacity">
          <div className="bg-[#1b2a47] text-amber-300 p-2 rounded-xl shadow-inner flex items-center justify-center">
            <Scale className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl md:text-2xl font-black tracking-tight text-[#1b2a47] flex items-center gap-1 leading-none">
              Online Legal India<span className="text-orange-500 font-extrabold text-xs">™</span>
            </h1>
            <p className="text-[10px] md:text-xs text-slate-800 font-semibold tracking-wide">
              ODR • TM • Registrations & Compliance
            </p>
          </div>
        </a>

        {/* Action Buttons & Hamburger Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenRegister}
            className="hidden md:flex items-center gap-1.5 bg-orange-600 hover:bg-orange-500 text-white font-bold px-4 py-2 rounded-lg text-sm transition-all transform hover:-translate-y-0.5 shadow-md hover:shadow-lg cursor-pointer"
          >
            <span>Register Now</span>
          </button>
          
          <button
            onClick={onToggleDrawer}
            className="p-2 rounded-lg hover:bg-amber-200 text-slate-900 transition-colors cursor-pointer"
            aria-label="Open menu"
            id="toggle-menu-drawer-button"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
