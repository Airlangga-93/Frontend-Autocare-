import React, { useState, useEffect } from 'react';
import axios from '../../api/axios';
import { 
  History, 
  Search, 
  RefreshCw, 
  Eye, 
  Trash2, 
  User, 
  Clock, 
  ShieldCheck, 
  AlertCircle,
  CheckCircle2,
  Activity
} from 'lucide-react';

export default function ManageServices() {
  const [allData, setAllData] = useState([]); 
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("queue"); 
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Protokol: Mengambil data master services
      const response = await axios.get('/services');
      // Pastikan data adalah array untuk menghindari error .filter
      setAllData(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Protokol Gagal: Koneksi basis data terputus.");
    } finally {
      setLoading(false);
    }
  };

  // --- FUNGSI EKSEKUSI: PINDAH KE HISTORY ---
  const handleComplete = async (id) => {
    if (window.confirm("Konfirmasi: Apakah unit ini sudah selesai service?")) {
      try {
        await axios.put(`/services/${id}/complete`);
        fetchData(); // Refresh data agar otomatis pindah tab
      } catch (error) {
        alert("Gagal memperbarui status protokol.");
      }
    }
  };

  // --- FUNGSI EKSEKUSI: HAPUS DATA ---
  const handleDelete = async (id) => {
    if (window.confirm("Peringatan: Data akan dihapus permanen dari core database!")) {
      try {
        await axios.delete(`/services/${id}`);
        fetchData();
      } catch (error) {
        alert("Gagal menghapus data.");
      }
    }
  };

  // --- PROTOKOL FILTER KETAT AHS93 ---
  const filteredData = allData.filter((item) => {
    // 1. Logika Search (Nama & Nopol)
    const searchLower = searchQuery.toLowerCase();
    const matchSearch = (item.nama_pemilik || "").toLowerCase().includes(searchLower) || 
                       (item.nopol || "").toLowerCase().includes(searchLower);

    if (!matchSearch) return false;

    // 2. Logika Status (Membersihkan spasi & case sensitive)
    const currentStatus = (item.status || "MENUNGGU").trim().toUpperCase();

    if (activeTab === "queue") {
      // Tab Antrean: Apapun yang statusnya BUKAN 'SELESAI'
      return currentStatus !== "SELESAI"; 
    } else {
      // Tab History: HANYA yang statusnya 'SELESAI'
      return currentStatus === "SELESAI";
    }
  });

  const isExpired = (date) => {
    const created = new Date(date);
    const now = new Date();
    return (Math.abs(now - created) / 36e5) > 24; // Cek jika lebih dari 24 jam
  };

  return (
    <div className="max-w-7xl animate-in fade-in duration-700 text-gray-300 p-6">
      
      {/* HEADER COMMAND CENTER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-5">
          <div className="bg-blue-600/10 p-4 rounded-2xl border border-blue-500/20 shadow-[0_0_20px_rgba(37,99,235,0.1)]">
            {activeTab === 'queue' ? <Activity className="text-blue-500 w-8 h-8 animate-pulse" /> : <History className="text-emerald-500 w-8 h-8" />}
          </div>
          <div>
            <h1 className="text-3xl font-black text-white italic uppercase tracking-tighter leading-none">
              TERMINAL <span className={activeTab === 'queue' ? 'text-blue-600' : 'text-emerald-600'}>{activeTab === 'queue' ? 'LIVE QUEUE' : 'LOG ARCHIVE'}</span>
            </h1>
            <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.4em] mt-2">Workshop Management Protocol</p>
          </div>
        </div>

        <div className="relative w-full md:w-96 group">
          <input 
            type="text" 
            placeholder="SEARCH IDENTITY / PLATE..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#0a0c12] border border-white/10 px-14 py-4 rounded-2xl text-sm font-bold text-white outline-none focus:border-blue-600/50 transition-all shadow-inner"
          />
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-700 group-focus-within:text-blue-500 transition-colors" size={20} />
          <button onClick={fetchData} className="absolute right-5 top-1/2 -translate-y-1/2 text-blue-500 hover:text-blue-400 transition-colors">
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      {/* TAB SYSTEM */}
      <div className="flex gap-4 mb-10 bg-white/5 p-2 rounded-[2rem] w-fit border border-white/5 shadow-inner">
        <button 
          onClick={() => setActiveTab("queue")}
          className={`flex items-center gap-3 px-10 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all duration-300 ${
            activeTab === "queue" 
            ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40" 
            : "text-gray-500 hover:text-white"
          }`}
        >
          <Clock size={16} /> Live Queue ({allData.filter(i => (i.status || "").trim().toUpperCase() !== "SELESAI").length})
        </button>
        <button 
          onClick={() => setActiveTab("history")}
          className={`flex items-center gap-3 px-10 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all duration-300 ${
            activeTab === "history" 
            ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/40" 
            : "text-gray-500 hover:text-white"
          }`}
        >
          <History size={16} /> History ({allData.filter(i => (i.status || "").trim().toUpperCase() === "SELESAI").length})
        </button>
      </div>

      {/* DATA TABLE */}
      <div className="bg-[#0a0c12]/80 backdrop-blur-2xl rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-white/[0.02] border-b border-white/5 text-[10px] font-black text-gray-600 uppercase tracking-widest">
              <th className="p-8 w-24 text-center">ID</th>
              <th className="p-8">Identitas</th>
              <th className="p-8">Unit / Paket</th>
              <th className="p-8">Timestamp</th>
              <th className="p-8 text-center">Status</th>
              <th className="p-8 text-right italic">Action Protocol</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredData.length > 0 ? filteredData.map((item, index) => (
              <tr key={item.id} className={`hover:bg-white/[0.01] transition-colors group ${activeTab === 'history' && isExpired(item.created_at) ? 'opacity-30' : ''}`}>
                <td className="p-8 text-center text-gray-700 font-mono text-xs">#{index + 1}</td>
                <td className="p-8">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-blue-600/10 rounded-lg text-blue-500"><User size={16} /></div>
                    <span className="font-black text-white italic uppercase tracking-wider">{item.nama_pemilik}</span>
                  </div>
                </td>
                <td className="p-8">
                   <div className="flex flex-col">
                      {/* Tampilkan model (dari checkout) atau nama_layanan (dari admin) */}
                      <span className="text-[10px] font-black text-gray-400 uppercase leading-none mb-1">{item.model || item.nama_layanan}</span>
                      <span className="text-[11px] font-mono font-bold text-blue-400 uppercase tracking-tighter">{item.nopol}</span>
                   </div>
                </td>
                <td className="p-8">
                   <div className="text-[10px] font-mono font-bold text-gray-500 italic uppercase">
                      {new Date(item.created_at).toLocaleString('id-ID')}
                   </div>
                </td>
                <td className="p-8 text-center">
                   <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                     (item.status || "").trim().toUpperCase() === "SELESAI" 
                     ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-500" 
                     : "border-orange-500/20 bg-orange-500/5 text-orange-500 animate-pulse"
                   }`}>
                      {item.status || 'MENUNGGU'}
                   </span>
                </td>
                <td className="p-8 text-right">
                  <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    {/* TOMBOL SELESAI: Hanya muncul di tab Queue */}
                    {activeTab === 'queue' && (
                      <button 
                        onClick={() => handleComplete(item.id)}
                        className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-500 hover:bg-emerald-500 hover:text-white transition-all active:scale-90"
                        title="Complete Protocol"
                      >
                        <CheckCircle2 size={16} />
                      </button>
                    )}

                    {activeTab === 'history' && isExpired(item.created_at) && <AlertCircle size={16} className="text-red-500 animate-bounce" />}
                    
                    <button className="p-3 bg-white/5 rounded-xl border border-white/5 hover:text-blue-500 transition-all active:scale-90"><Eye size={16} /></button>
                    
                    <button 
                      onClick={() => handleDelete(item.id)}
                      className="p-3 bg-white/5 rounded-xl border border-white/5 hover:text-red-500 transition-all active:scale-90"
                      title="Destroy Record"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="6" className="p-32 text-center">
                   <div className="flex flex-col items-center gap-4 opacity-10">
                      <ShieldCheck size={64} />
                      <p className="text-[10px] font-black uppercase tracking-[0.5em]">No Active Protocol Found</p>
                   </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}