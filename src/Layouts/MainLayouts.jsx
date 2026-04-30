import { Link, useNavigate, Outlet, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  CarFront, 
  Settings, 
  ExternalLink, 
  LogOut, 
  ShieldCheck,
  ChevronRight,
  Terminal,
  Database
} from "lucide-react";

export default function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    if (window.confirm("Sistem Keamanan: Putuskan koneksi dari terminal admin?")) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  const menuItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Data Service", path: "/admin/cars", icon: <CarFront size={20} /> },
    { name: "Data Kendaraan", path: "/admin/data-kendaraan", icon: <Database size={20} /> },
    { name: "Pengaturan", path: "/admin/settings", icon: <Settings size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-[#0a0c12] font-sans overflow-hidden text-gray-200">
      
      {/* === SIDEBAR PREMIUM === */}
      <aside className="w-72 bg-[#05070a] border-r border-white/5 flex flex-col fixed h-full z-30 transition-all duration-300 shadow-2xl">
        
        {/* Brand/Logo Area */}
        <div className="p-8 mb-4">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute -inset-1 bg-blue-600 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
              <div className="relative bg-[#0a0c12] border border-white/10 p-2.5 rounded-xl shadow-lg transform group-hover:scale-110 transition-transform duration-500">
                <ShieldCheck className="w-6 h-6 text-blue-500" strokeWidth={2.5} />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-black text-xl text-white italic tracking-tighter leading-none">
                AHS<span className="text-blue-500">93</span>
              </span>
              <span className="text-[9px] font-black text-gray-600 uppercase tracking-[0.4em] mt-1.5 leading-none">
                Terminal v3.0
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto custom-scrollbar">
          <p className="px-4 text-[9px] font-black text-gray-700 uppercase tracking-[0.2em] mb-4">Main Protocol</p>
          
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path}
                to={item.path} 
                className={`flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-300 group relative overflow-hidden ${
                  isActive 
                  ? "bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]" 
                  : "text-gray-500 hover:bg-white/[0.03] hover:text-white"
                }`}
              >
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-transparent"></div>
                )}
                
                <span className={`${isActive ? "text-white" : "text-gray-600 group-hover:text-blue-500"} transition-colors`}>
                  {item.icon}
                </span>
                <span className="font-bold text-[13px] uppercase tracking-wider relative z-10">{item.name}</span>
                
                {isActive && (
                  <div className="absolute right-4 w-1.5 h-6 bg-white rounded-full"></div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* === BOTTOM ACTIONS BOX === */}
        <div className="p-6">
          <div className="bg-[#0a0c12] border border-white/5 rounded-[2.5rem] p-5 space-y-2">
            <a 
              href="/" 
              target="_blank" 
              className="flex items-center justify-between gap-3 px-4 py-3 bg-white/5 text-gray-400 hover:text-white rounded-xl transition-all group"
            >
              <div className="flex items-center gap-3">
                <ExternalLink size={16} className="group-hover:text-blue-400" />
                <span className="text-[10px] font-black uppercase tracking-widest">Live Site</span>
              </div>
              <ChevronRight size={12} className="opacity-30 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </a>

            <button 
              onClick={handleLogout} 
              className="w-full flex items-center gap-3 px-4 py-3 text-red-500/70 hover:bg-red-500/10 hover:text-red-500 rounded-xl transition-all group"
            >
              <LogOut size={16} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-[10px] font-black uppercase tracking-widest">Disconnect</span>
            </button>
          </div>
          
          <div className="flex items-center justify-center gap-2 mt-6">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.8)]"></div>
              <span className="text-[8px] font-black text-gray-700 uppercase tracking-widest">System Operational</span>
          </div>
        </div>
      </aside>

      {/* === MAIN CONTENT AREA === */}
      <main className="ml-72 flex-1 overflow-y-auto h-full scroll-smooth bg-[#05070a]">
        {/* Top Header Section */}
        <header className="bg-[#05070a]/80 backdrop-blur-md px-10 py-6 border-b border-white/5 flex justify-between items-center sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-blue-600/10 border border-blue-500/20 rounded-lg">
                <Terminal size={18} className="text-blue-500" />
            </div>
            <div>
                <h2 className="text-xl font-black text-white italic uppercase tracking-tighter">
                  System <span className="text-blue-600">Protocol</span> Overview
                </h2>
                <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mt-1">Status: Master Administrator Access</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex flex-col text-right">
                <span className="text-xs font-black text-white uppercase tracking-tight">Administrator</span>
                <span className="text-[9px] font-bold text-blue-500 uppercase tracking-widest">admin@ahs93.com</span>
            </div>
            <div className="relative group cursor-pointer">
                <div className="absolute -inset-1 bg-blue-600 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-300"></div>
                <div className="relative w-12 h-12 bg-[#0a0c12] border border-white/10 rounded-2xl flex items-center justify-center font-black text-blue-500 shadow-xl group-hover:border-blue-500/50 transition-all">
                  MA
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-[#05070a] rounded-full"></div>
            </div>
          </div>
        </header>

        {/* Dynamic Content Outlet */}
        <div className="p-10 max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Outlet />
        </div>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(37, 99, 235, 0.5);
        }
      `}</style>
    </div>
  );
}