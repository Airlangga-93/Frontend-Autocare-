import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail, ChevronRight, ShieldCheck, Cpu } from "lucide-react";
import api from "../api/axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simulasi Proses Login Profesional
    setTimeout(() => {
      if (email === "admin@bengkel.com" && password === "admin123") {
        localStorage.setItem("token", "dummy-token-12345");
        localStorage.setItem("role", "admin");
        navigate("/admin/dashboard");
      } else {
        setError("Otentikasi Gagal: Kredensial tidak ditemukan dalam sistem.");
        setLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden font-sans select-none">
      
      {/* === BACKGROUND IMAGE: ELEGANT GARAGE === */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070" 
          alt="Elegant Garage"
          className="w-full h-full object-cover scale-105 animate-subtle-zoom"
        />
        {/* Dark Overlay to make form readable */}
        <div className="absolute inset-0 bg-[#05070a]/80 backdrop-blur-sm"></div>
        {/* Gradient Overlay for extra depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05070a] via-transparent to-[#05070a]/50"></div>
      </div>

      {/* Decorative Glow Elements (Subtle on Top of Image) */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-600/10 blur-[120px] rounded-full z-0"></div>

      {/* Main Glass Card */}
      <div className="w-full max-w-[450px] relative z-10 group">
        
        {/* Animated Border Glow */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-[2.5rem] opacity-20 group-hover:opacity-40 blur transition duration-1000"></div>
        
        <div className="relative bg-[#0a0c12]/70 backdrop-blur-xl border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl">
          
          {/* Top Decorative Bar */}
          <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-600"></div>

          <div className="p-10 md:p-12">
            {/* Logo & Brand */}
            <div className="flex flex-col items-center mb-10">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(37,99,235,0.3)] transform -rotate-6 group-hover:rotate-0 transition-transform duration-500 border border-white/20">
                <Cpu className="w-9 h-9 text-white" />
              </div>
              <h1 className="text-3xl font-black text-white italic tracking-tighter uppercase leading-none">
                AUTO<span className="text-blue-500">CARE</span>
              </h1>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.4em] mt-2 border-t border-white/5 pt-2 w-full text-center">
                Terminal Terminal Access v3.0
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 animate-shake relative overflow-hidden">
                <div className="absolute inset-y-0 left-0 w-1.5 bg-red-500"></div>
                <p className="text-red-400 text-xs font-bold uppercase tracking-tight ml-2">{error}</p>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email Field */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Admin Identity</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
                    <Mail size={18} />
                  </div>
                  <input
                    type="email"
                    className="w-full pl-12 pr-4 py-4 bg-white/[0.03] border border-white/5 rounded-xl focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.05] transition-all text-sm text-white placeholder:text-gray-700"
                    placeholder="Contoh: admin@bengkel.com"
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Access Key</label>
                  <a href="#" className="text-[9px] font-bold text-blue-500 uppercase hover:underline">Forgot Key?</a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
                    <Lock size={18} />
                  </div>
                  <input
                    type="password"
                    className="w-full pl-12 pr-4 py-4 bg-white/[0.03] border border-white/5 rounded-xl focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.05] transition-all text-sm text-white placeholder:text-gray-700"
                    placeholder="••••••••"
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full relative group/btn overflow-hidden py-4 bg-blue-600 rounded-xl font-black text-white text-xs uppercase tracking-[0.3em] transition-all duration-500 hover:shadow-[0_0_40px_rgba(37,99,235,0.4)] disabled:opacity-50 mt-4 active:scale-[0.98]"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-500 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500"></div>
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      Verify Access <ChevronRight size={16} />
                    </>
                  )}
                </span>
              </button>
            </form>

            {/* Status Footer */}
            <div className="mt-10 pt-8 border-t border-white/5 flex justify-center items-center gap-6 text-center">
               <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">System Online</span>
               </div>
               <div className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-gray-500" />
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">TLS 1.3 Certified</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Brand Text */}
      <div className="fixed bottom-10 left-10 text-[120px] font-black italic text-white/[0.015] select-none pointer-events-none leading-none tracking-tighter">
        AHS<span className="text-blue-500">93</span>
      </div>

      {/* Shake & Subtle Zoom Animations */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        @keyframes subtleZoom {
          0%, 100% { transform: scale(1.05); }
          50% { transform: scale(1.1); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 0s 2;
        }
        .animate-subtle-zoom {
          animation: subtleZoom 20s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}