import { 
  LayoutDashboard, 
  Car, 
  Wrench, 
  Users, 
  Settings, 
  LogOut, 
  Database 
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { 
      text: "Dashboard", 
      icon: <LayoutDashboard size={20} />, 
      path: "/admin/dashboard" 
    },
    { 
      text: "Data Service", 
      icon: <Car size={20} />, 
      path: "/admin/cars" 
    },
    { 
      text: "Data Kendaraan", 
      icon: <Database size={20} />, 
      path: "/admin/data-kendaraan" 
    },
    { 
      text: "Servis", 
      icon: <Wrench size={20} />, 
      path: "/admin/services" 
    },
    { 
      text: "Pelanggan", 
      icon: <Users size={20} />, 
      path: "/admin/customers" 
    },
    { 
      text: "Pengaturan", 
      icon: <Settings size={20} />, 
      path: "/admin/settings" 
    },
  ];

  const handleLogout = () => {
    // Hapus data sesi
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/"); // Kembali ke login
  };

  return (
    <div className="w-64 h-screen bg-slate-900 text-white fixed left-0 top-0 flex flex-col shadow-xl z-50">
      {/* Logo Area */}
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg">
            <Car size={24} className="text-white" />
        </div>
        <div>
            <h1 className="text-xl font-bold tracking-tight">AUTOCARE</h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider">Admin Panel</p>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 space-y-2 mt-4 overflow-y-auto custom-scrollbar">
        {menuItems.map((item, index) => {
          const isActive = location.pathname === item.path;
          return (
            <div
              key={index}
              onClick={() => navigate(item.path)}
              className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {item.icon}
              <span className="text-sm font-medium">{item.text}</span>
            </div>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full p-3 text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-xl transition-all"
        >
          <LogOut size={20} />
          <span className="text-sm font-medium">Keluar Aplikasi</span>
        </button>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(37, 99, 235, 0.5);
        }
      `}</style>
    </div>
  );
}