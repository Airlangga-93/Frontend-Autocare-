import React, { useState } from 'react';
import axios from '../../api/axios';
import Navbar from '../../components/Navbar';
// IMPORT SEMUA IKON YANG DIBUTUHKAN - JANGAN ADA YANG KURANG
import { 
  Car, 
  Calendar, 
  Fuel, 
  Zap, 
  Clock, 
  ShieldCheck, 
  Search, 
  RefreshCw, 
  AlertTriangle,
  Timer,
  FileText, // Ikon ini tadi yang bikin error karena lupa di-import
  ClipboardList,
  Package
} from 'lucide-react';

export default function Profile() {
  const [searchNopol, setSearchNopol] = useState("");
  const [vehicleData, setVehicleData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // FUNGSI ANALISIS STATUS & ESTIMASI SERVIS (PROTOKOL AHS93)
  const calculateAnalysis = (lastServiceDate) => {
    if (!lastServiceDate) return { 
      text: "NO RECORD", 
      color: "text-gray-500", 
      next: "Register First", 
      icon: <AlertTriangle className="w-4 h-4" /> 
    };

    const last = new Date(lastServiceDate);
    const today = new Date();
    const diffTime = Math.abs(today - last);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    const nextService = new Date(last);
    nextService.setMonth(nextService.getMonth() + 6);
    const nextFormatted = nextService.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });

    if (diffDays > 180) {
      return { 
        text: "SERVICE OVERDUE", 
        color: "text-red-500", 
        next: "IMMEDIATELY",
        icon: <AlertTriangle className="w-4 h-4 text-red-500 shadow-[0_0_10px_#ef4444]" />
      };
    } else if (diffDays > 150) {
      return { 
        text: "NEEDS INSPECTION", 
        color: "text-yellow-500", 
        next: `${180 - diffDays} Days Left`,
        icon: <Timer className="w-4 h-4 text-yellow-500 shadow-[0_0_10px_#eab308]" />
      };
    } else {
      return { 
        text: "PEAK PERFORMANCE", 
        color: "text-emerald-500", 
        next: nextFormatted,
        icon: <ShieldCheck className="w-4 h-4 text-emerald-500 shadow-[0_0_10px_#10b981]" />
      };
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchNopol) return;

    setLoading(true);
    setError("");
    setVehicleData(null);

    try {
      const response = await axios.get(`/cars?search=${searchNopol}`);
      
      if (response.data && response.data.length > 0) {
        const data = response.data[0];
        const analysis = calculateAnalysis(data.last_service);

        setVehicleData({
          model: data.model,
          nopol: data.plat_nomor,
          lastService: data.last_service ? new Date(data.last_service).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : "No Record",
          status: analysis.text,
          statusColor: analysis.color,
          statusIcon: analysis.icon,
          nextSchedule: analysis.next,
          specs: [
            { label: "Engine Type", value: "1.5L VTEC Turbo", icon: <Zap className="w-4 h-4" /> },
            { label: "Fuel System", value: "PGM-FI", icon: <Fuel className="w-4 h-4" /> },
            { label: "Year", value: "2023", icon: <Calendar className="w-4 h-4" /> },
          ]
        });
      } else {
        setError("IDENTITAS TIDAK DITEMUKAN: Silakan cek kembali plat nomor Anda.");
      }
    } catch (err) {
      setError("SYSTEM ERROR: Gagal menghubungi master database.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#05070a] font-sans text-gray-200">
      <Navbar />

      <div className="absolute top-0 right-0 w-full h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="pt-32 pb-20 container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          
          {/* SEARCH SECTION */}
          <div className="max-w-2xl mx-auto mb-20 text-center">
            <h1 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter leading-none mb-4">
              SCAN <span className="text-blue-600">IDENTITY</span>
            </h1>
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.4em] mb-8">Input Plate Number to Access Vehicle Profile</p>

            <form onSubmit={handleSearch} className="relative group flex flex-col md:flex-row gap-4">
                <input 
                  type="text" 
                  placeholder="CONTOH: F 93 AIR"
                  value={searchNopol}
                  onChange={(e) => setSearchNopol(e.target.value.toUpperCase())}
                  className="flex-1 bg-[#0a0c12] border border-white/10 p-5 rounded-2xl text-center text-xl font-mono font-black text-blue-400 placeholder:text-gray-800 focus:border-blue-600 outline-none transition-all tracking-widest"
                />
                <button 
                  type="submit" 
                  disabled={loading}
                  className="px-8 py-5 bg-blue-600 hover:bg-blue-500 text-white font-black text-xs uppercase tracking-widest rounded-2xl transition-all shadow-lg flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {loading ? <RefreshCw className="animate-spin" /> : <Search size={18} />}
                  SCAN
                </button>
            </form>

            {error && (
              <div className="mt-6 flex items-center justify-center gap-2 text-red-500 animate-pulse">
                <AlertTriangle size={14} />
                <span className="text-[10px] font-black uppercase tracking-widest">{error}</span>
              </div>
            )}
          </div>

          {/* PROFILE SECTION - HANYA MUNCUL JIKA ADA DATA */}
          {vehicleData && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-[#0a0c12] border border-white/5 p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
                    <div className="flex flex-col md:flex-row gap-10 items-center">
                      <div className="relative w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center border-4 border-white/10 shadow-2xl">
                        <Car className="w-16 h-16 text-white" />
                      </div>
                      <div className="text-center md:text-left flex-grow">
                        <h2 className="text-3xl md:text-4xl font-black text-white italic uppercase mb-2 leading-tight">
                          {vehicleData.model}
                        </h2>
                        <div className="inline-block px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-xl font-mono font-bold text-blue-400 tracking-widest text-2xl">
                          {vehicleData.nopol}
                        </div>
                        
                        <div className="mt-8 space-y-3">
                          <div className="flex items-center justify-center md:justify-start gap-3 text-xs text-gray-500 uppercase font-bold tracking-widest">
                            <Clock className="w-4 h-4 text-blue-500" />
                            Last Service: <span className="text-gray-300">{vehicleData.lastService}</span>
                          </div>
                          <div className="flex items-center justify-center md:justify-start gap-3 text-xs font-bold uppercase tracking-widest">
                            {vehicleData.statusIcon}
                            <span className="text-gray-500">Status:</span> 
                            <span className={`${vehicleData.statusColor} font-black`}>{vehicleData.status}</span>
                          </div>
                          <div className="flex items-center justify-center md:justify-start gap-3 text-xs text-gray-500 uppercase font-bold tracking-widest">
                            <Calendar className="w-4 h-4 text-blue-500" />
                            Next Schedule: <span className="text-blue-400">{vehicleData.nextSchedule}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                </div>

                <div className="lg:col-span-1 bg-white/[0.02] border border-white/5 p-8 rounded-[2.5rem] h-full shadow-xl">
                  <h3 className="text-sm font-black text-white uppercase italic tracking-widest mb-8 border-b border-white/5 pb-4">
                    Tech Specifications
                  </h3>
                  <div className="space-y-6">
                    {vehicleData.specs.map((spec, index) => (
                      <div key={index} className="flex justify-between items-center p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-blue-600/5 transition-all">
                        <div className="flex items-center gap-4">
                          <div className="text-blue-500">{spec.icon}</div>
                          <span className="text-[10px] text-gray-500 uppercase font-black tracking-wider">{spec.label}</span>
                        </div>
                        <span className="text-xs font-bold text-white uppercase">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* QUICK ACTIONS */}
              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "Service History", icon: <Clock size={14}/> },
                    { label: "Booking List", icon: <ClipboardList size={14}/> },
                    { label: "Parts Inventory", icon: <Package size={14}/> },
                    { label: "Technical PDF", icon: <FileText size={14}/> }
                  ].map((btn, i) => (
                    <button key={i} className="py-4 px-6 bg-[#0a0c12] border border-white/5 rounded-2xl text-[9px] font-black text-gray-400 uppercase tracking-widest hover:text-blue-500 hover:border-blue-500/30 transition-all flex items-center justify-center gap-2">
                      {btn.icon} {btn.label}
                    </button>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}