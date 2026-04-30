import { useState, useEffect } from "react";
import axios from "../api/axios";
import { 
  User, 
  ShieldCheck, 
  Lock, 
  Mail, 
  Save, 
  UserCog, 
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  Eye,
  EyeOff
} from "lucide-react";

export default function Settings() {
    const [user, setUser] = useState({
        name: "",
        email: "",
        password: "",
        password_confirmation: ""
    });
    
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState({ type: "", text: "" });
    const [activeTab, setActiveTab] = useState("profile");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    useEffect(() => {
        const savedUser = JSON.parse(localStorage.getItem("user"));
        if (savedUser) {
            setUser((prev) => ({ ...prev, name: savedUser.name, email: savedUser.email }));
        }
    }, []);

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        setMessage({ type: "", text: "" });

        try {
            const response = await axios.put("/user/profile", user);
            localStorage.setItem("user", JSON.stringify(response.data.user));
            
            setMessage({ type: "success", text: "Protokol update berhasil! Data profil telah diperbarui." });
            setUser({ ...user, password: "", password_confirmation: "" });
        } catch (error) {
            setMessage({ 
                type: "error", 
                text: error.response?.data?.message || "Koneksi terputus: Gagal memperbarui profil" 
            });
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="max-w-5xl animate-in fade-in slide-in-from-bottom-4 duration-700 text-gray-300">
            {/* Header Settings */}
            <div className="flex items-center gap-5 mb-12">
                <div className="bg-blue-600/10 p-4 rounded-2xl border border-blue-500/20 shadow-[0_0_20px_rgba(37,99,235,0.1)]">
                    <UserCog className="text-blue-500 w-8 h-8" />
                </div>
                <div>
                    <h1 className="text-3xl font-black text-white italic uppercase tracking-tighter leading-none">
                        Account <span className="text-blue-500">Protocol</span>
                    </h1>
                    <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em] mt-2">
                        Security & Identity Configuration
                    </p>
                </div>
            </div>

            {/* Alert Message */}
            {message.text && (
                <div className={`mb-8 p-6 rounded-[2rem] border flex items-center gap-4 animate-in zoom-in duration-300 backdrop-blur-md ${
                    message.type === 'success' 
                    ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400' 
                    : 'bg-red-500/5 border-red-500/20 text-red-400'
                }`}>
                    {message.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                    <span className="text-[11px] font-black uppercase tracking-widest">{message.text}</span>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                
                {/* Sidebar Navigation */}
                <div className="lg:col-span-1 space-y-2">
                    <p className="px-4 text-[9px] font-black text-gray-600 uppercase tracking-[0.2em] mb-4">Configurations</p>
                    <button 
                        onClick={() => setActiveTab("profile")}
                        className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all duration-300 border ${
                            activeTab === "profile" 
                            ? "bg-blue-600 border-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]" 
                            : "bg-white/[0.02] border-white/5 text-gray-500 hover:bg-white/[0.05] hover:text-gray-300"
                        }`}
                    >
                        <User size={18} />
                        Admin Profile
                    </button>
                    <button 
                        onClick={() => setActiveTab("security")}
                        className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all duration-300 border ${
                            activeTab === "security" 
                            ? "bg-blue-600 border-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]" 
                            : "bg-white/[0.02] border-white/5 text-gray-500 hover:bg-white/[0.05] hover:text-gray-300"
                        }`}
                    >
                        <ShieldCheck size={18} />
                        Security Level
                    </button>
                </div>

                {/* Form Area - DIMMED VERSION */}
                <div className="lg:col-span-3">
                    <div className="bg-[#0a0c12]/80 backdrop-blur-2xl p-10 rounded-[3rem] shadow-3xl border border-white/5 relative overflow-hidden">
                        {/* Dimmed Background Icon */}
                        <UserCog className="absolute -right-10 -bottom-10 w-64 h-64 text-blue-600/[0.02] pointer-events-none" />

                        <form onSubmit={handleUpdateProfile} className="relative z-10 space-y-10">
                            <div className="flex items-center justify-between border-b border-white/5 pb-8">
                                <h3 className="text-xl font-black text-white italic uppercase tracking-tight">Identity Information</h3>
                                <div className="flex items-center gap-3 bg-blue-600/5 px-4 py-1.5 rounded-full border border-blue-500/10">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse shadow-[0_0_10px_#2563eb]"></div>
                                    <span className="text-[9px] font-black text-blue-500/80 uppercase tracking-widest">AHS-93 Encrypted</span>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="space-y-4">
                                    <label className="flex items-center gap-3 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-2">
                                        <User size={14} className="text-blue-500/50" /> Full Name
                                    </label>
                                    <input 
                                        type="text" 
                                        className="w-full bg-black/40 border border-white/5 px-6 py-4 rounded-2xl text-sm font-bold text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500/50 outline-none transition-all placeholder:text-gray-700 shadow-inner"
                                        placeholder="Admin Name"
                                        value={user.name}
                                        onChange={(e) => setUser({...user, name: e.target.value})}
                                        required
                                    />
                                </div>

                                <div className="space-y-4">
                                    <label className="flex items-center gap-3 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-2">
                                        <Mail size={14} className="text-blue-500/50" /> Email Endpoint
                                    </label>
                                    <input 
                                        type="email" 
                                        className="w-full bg-black/40 border border-white/5 px-6 py-4 rounded-2xl text-sm font-bold text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500/50 outline-none transition-all shadow-inner"
                                        value={user.email}
                                        onChange={(e) => setUser({...user, email: e.target.value})}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-4">
                                <div className="space-y-4">
                                    <label className="flex items-center gap-3 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-2">
                                        <Lock size={14} className="text-red-500/50" /> New Access Key
                                    </label>
                                    <div className="relative">
                                        <input 
                                            type={showPassword ? "text" : "password"} 
                                            placeholder="••••••••"
                                            className="w-full bg-black/40 border border-white/5 px-6 py-5 rounded-2xl text-sm font-bold text-white focus:ring-4 focus:ring-red-500/10 focus:border-red-500/50 outline-none transition-all shadow-inner"
                                            value={user.password}
                                            onChange={(e) => setUser({...user, password: e.target.value})}
                                        />
                                        <button 
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-5 top-1/2 -translate-y-1/2 p-2 text-gray-600 hover:text-blue-500 transition-colors"
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="flex items-center gap-3 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-2">
                                        <ShieldCheck size={14} className="text-red-500/50" /> Confirm Key
                                    </label>
                                    <div className="relative">
                                        <input 
                                            type={showConfirmPassword ? "text" : "password"} 
                                            placeholder="••••••••"
                                            className="w-full bg-black/40 border border-white/5 px-6 py-5 rounded-2xl text-sm font-bold text-white focus:ring-4 focus:ring-red-500/10 focus:border-red-500/50 outline-none transition-all shadow-inner"
                                            value={user.password_confirmation}
                                            onChange={(e) => setUser({...user, password_confirmation: e.target.value})}
                                        />
                                        <button 
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute right-5 top-1/2 -translate-y-1/2 p-2 text-gray-600 hover:text-blue-500 transition-colors"
                                        >
                                            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-12 flex flex-col md:flex-row items-center justify-between gap-8 border-t border-white/5">
                                <p className="text-[10px] font-bold text-gray-600 italic leading-relaxed max-w-xs uppercase tracking-tight">
                                    * Protocol: Leave fields empty to retain existing encryption keys.
                                </p>
                                <button 
                                    type="submit"
                                    disabled={isSaving}
                                    className={`flex items-center gap-4 px-12 py-5 rounded-[1.5rem] font-black text-[11px] uppercase tracking-[0.3em] text-white transition-all shadow-2xl active:scale-95 ${
                                        isSaving 
                                        ? 'bg-gray-800 cursor-not-allowed opacity-50' 
                                        : 'bg-blue-600 hover:bg-blue-500 shadow-blue-600/20'
                                    }`}
                                >
                                    {isSaving ? (
                                        <RefreshCw size={16} className="animate-spin" />
                                    ) : (
                                        <Save size={16} />
                                    )}
                                    {isSaving ? "Encrypting..." : "Execute Update"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}