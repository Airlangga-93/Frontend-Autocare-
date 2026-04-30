import React, { useState, useEffect } from "react";
import axios from "../api/axios";
import { 
  Activity, Droplets, Wrench, Zap, Settings, 
  ClipboardCheck, RefreshCw, BarChart3, Clock, 
  CheckCircle2, AlertCircle, Layers
} from "lucide-react";

const Dashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    oli: 0,
    rutin: 0,
    mesin: 0,
    tuneup: 0,
    diagnosa: 0,
    done: 0,
    pending: 0,
    proses: 0,
  });
  const [loading, setLoading] = useState(true);

  // Endpoint URLs
  const SERVICE_API = "http://localhost:8000/api/services";
  const BOOKING_API = "http://localhost:8000/api/bookings";

  const fetchUnifiedStats = async () => {
    try {
      setLoading(true);
      
      // Ambil data dari kedua tabel sekaligus
      const [resServices, resBookings] = await Promise.all([
        axios.get(SERVICE_API),
        axios.get(BOOKING_API)
      ]);

      const combinedData = [...resServices.data, ...resBookings.data];

      // Kalkulasi Statistik Real-time
      const newStats = {
        total: combinedData.length,
        oli: 0,
        rutin: 0,
        mesin: 0,
        tuneup: 0,
        diagnosa: 0,
        done: 0,
        pending: 0,
        proses: 0,
      };

      combinedData.forEach(item => {
        const status = item.status?.toUpperCase();
        const model = (item.model || item.jenis_servis || "").toLowerCase();

        // 1. Hitung Berdasarkan Status
        if (status === 'SELESAI') newStats.done++;
        else if (status === 'DIKERJAKAN') newStats.proses++;
        else newStats.pending++;

        // 2. Hitung Berdasarkan Kategori (Keyword Matching)
        if (model.includes('oli')) newStats.oli++;
        else if (model.includes('rutin') || model.includes('silver') || model.includes('gold')) newStats.rutin++;
        else if (model.includes('tune') || model.includes('race')) newStats.tuneup++;
        else if (model.includes('mesin') || model.includes('berat')) newStats.mesin++;
        else newStats.diagnosa++;
      });

      setStats(newStats);
    } catch (err) {
      console.error("AHS93 SYSTEM ERROR: Gagal sinkronisasi dashboard:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUnifiedStats();
    const interval = setInterval(fetchUnifiedStats, 30000); // Auto-refresh 30 detik
    return () => clearInterval(interval);
  }, []);

  const donePercentage = stats.total > 0 ? (stats.done / stats.total) * 100 : 0;
  const prosesPercentage = stats.total > 0 ? (stats.proses / stats.total) * 100 : 0;

  return (
    <div className="p-8 bg-[#05070a] min-h-screen font-sans text-gray-200 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Header Dashboard */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 relative z-10">
        <div className="flex items-center gap-5">
          <div className="bg-gradient-to-br from-blue-600 to-blue-400 p-4 rounded-2xl shadow-[0_0_30px_rgba(37,99,235,0.3)] transform -rotate-3">
            <Activity className="w-8 h-8 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white tracking-tighter italic uppercase leading-none">
              AHS93 <span className="text-blue-500">CONTROL CENTER</span>
            </h1>
            <div className="flex items-center gap-2 mt-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.4em]">
                    Unified System Monitor (Services + Bookings)
                </p>
            </div>
          </div>
        </div>

        <button
            onClick={fetchUnifiedStats}
            disabled={loading}
            className="group flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all duration-500"
        >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-700'}`} />
            Sync Global Stats
        </button>
      </div>

      {/* Grid Statistik Kategori */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12 relative z-10">
        {[
          { label: "Ganti Oli", icon: <Droplets className="text-yellow-500" />, val: stats.oli, desc: "Total Oil Change" },
          { label: "Servis Rutin", icon: <Wrench className="text-purple-500" />, val: stats.rutin, desc: "Maintenance Plans" },
          { label: "Tune Up", icon: <Zap className="text-sky-500" />, val: stats.tuneup, desc: "Performance Upgrades" },
          { label: "Perbaikan Mesin", icon: <Settings className="text-red-500" />, val: stats.mesin, desc: "Heavy Repair Work" },
          { label: "Diagnosa & Umum", icon: <ClipboardCheck className="text-teal-500" />, val: stats.diagnosa, desc: "General Checkups" },
        ].map((item, idx) => (
          <div key={idx} className="relative bg-white/[0.03] backdrop-blur-md p-8 rounded-[2rem] border border-white/5 hover:border-blue-500/30 transition-all duration-500 group overflow-hidden shadow-2xl">
            <div className="relative z-10">
                <div className="mb-6">{item.icon}</div>
                <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">{item.label}</h3>
                <p className="text-5xl font-black text-white italic group-hover:text-blue-500 transition-colors">
                  {loading ? ".." : item.val}
                </p>
                <p className="text-[9px] mt-6 font-bold text-gray-600 uppercase tracking-tighter border-t border-white/5 pt-4">
                  {item.desc}
                </p>
            </div>
          </div>
        ))}
      </div>

      {/* PANEL PROGRESS KERJA */}
      <div className="bg-[#0a0c12]/50 backdrop-blur-2xl p-10 rounded-[3rem] border border-white/10 shadow-3xl relative z-10 mb-10">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="flex items-center gap-4">
            <BarChart3 className="text-blue-500 w-6 h-6" />
            <h2 className="text-xl font-black text-white uppercase italic tracking-tighter">
              Live Workload Status <span className="text-blue-600 ml-2">Monitor</span>
            </h2>
          </div>
          <div className="px-4 py-2 bg-white/5 border border-white/5 rounded-xl flex items-center gap-3">
              <Clock className="w-3 h-3 text-gray-500" />
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Global Feed Active</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="flex flex-col items-center">
            <div className="p-3 bg-blue-500/10 rounded-full mb-4 border border-blue-500/20">
                <AlertCircle className="w-5 h-5 text-blue-500" />
            </div>
            <p className="text-gray-500 font-black text-[10px] uppercase mb-4 tracking-[0.3em]">Antrean (Combined)</p>
            <p className="text-7xl font-black text-white italic tracking-tighter leading-none">{stats.pending}</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="p-3 bg-yellow-500/10 rounded-full mb-4 border border-yellow-500/20">
                <Settings className="w-5 h-5 text-yellow-500 animate-spin-slow" />
            </div>
            <p className="text-gray-500 font-black text-[10px] uppercase mb-4 tracking-[0.3em]">Sedang Eksekusi</p>
            <p className="text-7xl font-black text-white italic tracking-tighter leading-none">{stats.proses}</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="p-3 bg-green-500/10 rounded-full mb-4 border border-green-500/20">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-gray-500 font-black text-[10px] uppercase mb-4 tracking-[0.3em]">Total Selesai</p>
            <p className="text-7xl font-black text-white italic tracking-tighter leading-none">{stats.done}</p>
          </div>
        </div>

        {/* PROGRESS BAR VISUAL */}
        <div className="mt-16 bg-[#05070a] p-8 rounded-[2rem] border border-white/5">
          <div className="flex justify-between items-center mb-5 px-2">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Efficiency Index</span>
            <span className="bg-blue-600/20 text-blue-400 border border-blue-500/20 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
              {stats.total > 0 ? Math.round(donePercentage) : 0}% Protocol Success
            </span>
          </div>
          
          <div className="w-full bg-[#111] h-10 rounded-2xl overflow-hidden flex p-1.5 border border-white/5 shadow-inner">
            <div
              className="bg-gradient-to-r from-green-600 to-green-400 h-full transition-all duration-1000 ease-out rounded-l-xl rounded-r-sm shadow-[0_0_20px_rgba(34,197,94,0.3)]"
              style={{ width: `${donePercentage}%` }}
            ></div>
            <div
              className="bg-gradient-to-r from-yellow-500 to-yellow-300 h-full transition-all duration-1000 ease-out mx-1 rounded-sm shadow-[0_0_20px_rgba(234,179,8,0.2)]"
              style={{ width: `${prosesPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Total Display */}
      <div className="relative p-8 bg-[#0a0c12] rounded-2xl text-center border border-white/5 flex flex-col md:flex-row items-center justify-center gap-6 shadow-2xl max-w-2xl mx-auto">
          <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.4em]">
              Combined Operational Units:
          </p>
          <span className="text-4xl font-black text-white italic tracking-tighter leading-none">
              {stats.total} <span className="text-blue-500 text-sm not-italic uppercase ml-1">Entries</span>
          </span>
      </div>

      <style>{`
        .animate-spin-slow {
          animation: spin 6s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;