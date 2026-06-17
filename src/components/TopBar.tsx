import { ShieldCheck, Phone, User, LogOut, LayoutDashboard, UserCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface TopBarProps {
  onOpenLogin: () => void;
  onOpenProfile: () => void;
  onOpenAdmin: () => void;
}

export default function TopBar({ onOpenLogin, onOpenProfile, onOpenAdmin }: TopBarProps) {
  const { user, profile, logout } = useAuth();

  return (
    <div id="topbar-container" className="w-full bg-[#1b2a47] text-gray-200 text-xs py-2 px-4 border-b border-gray-700">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between items-center gap-2">
        {/* Left Side: ISO badge */}
        <div id="iso-certified-badge" className="flex items-center gap-1.5 font-medium text-amber-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>ISO 9001:2015 Certified Organization</span>
        </div>

        {/* Middle: Phone Number */}
        <div id="support-phone-number" className="flex items-center gap-2">
          <span className="text-gray-400">24/7 Support:</span>
          <a 
            href="tel:08069029400" 
            className="flex items-center gap-1 text-white hover:text-amber-300 font-bold tracking-wider transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            08069029400
          </a>
        </div>

        {/* Right Side: Auth status & buttons */}
        <div id="topbar-auth-section" className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <button 
                onClick={onOpenProfile} 
                className="flex items-center gap-1.5 text-white hover:text-amber-300 font-medium transition-colors cursor-pointer"
              >
                <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Hi, {profile?.displayName || user.displayName || "Client"}</span>
                <span className="text-[10px] bg-amber-500 text-slate-900 px-1 rounded uppercase font-bold text-center">
                  {profile?.role || "client"}
                </span>
              </button>

              {profile?.role === "admin" && (
                <button
                  onClick={onOpenAdmin}
                  className="flex items-center gap-1 bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-semibold px-2 py-0.5 rounded text-[11px] transition-all cursor-pointer"
                >
                  <LayoutDashboard className="w-3 h-3" />
                  <span>Admin</span>
                </button>
              )}

              <button 
                onClick={logout} 
                className="flex items-center gap-1 text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                title="Logout"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <span>Already registered?</span>
              <button 
                onClick={onOpenLogin} 
                className="text-amber-400 hover:text-amber-300 font-bold underline transition-colors cursor-pointer focus:outline-none"
              >
                Login now
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
