import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import { Search, Car, Bike, Trash2, RefreshCw, Database, ShieldCheck } from 'lucide-react';

export default function ManageCars() {
  const [vehicles, setVehicles] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchVehicles = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`/cars?search=${searchQuery}`);
      setVehicles(response.data);
    } catch (error) {
      console.error("Protokol Gagal: Data tidak ditemukan.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, [searchQuery]);

  const handleDelete = async (id) => {
    if (window.confirm("Sistem AHS93: Hapus unit ini dari database master?")) {
      try {
        await axios.delete(`/cars/${id}`);
        fetchVehicles();
      } catch (error) {
        alert("Gagal menghapus unit.");
      }
    }
  };

  return (
    <div className="max-w-7xl animate-in fade-in duration-700 text-gray-300 font-sans">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-b border-white/5 pb-8">
        <div className="flex items-center gap-5">
          <div className="bg-blue-600/10 p-4 rounded-2xl border border-blue-500/20 shadow-lg shadow-blue-900/10">
            <Database className="text-blue-500 w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white italic uppercase tracking-tighter leading-none">
              VEHICLE <span className="text-blue-600">DATABASE</span>
            </h1>
            <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em] mt-2">
              Registered Units / Master List
            </p>
          </div>
        </div>

        <div className="relative w-full md:w-96 group">
          <input 
            type="text" 
            placeholder="Search Plate Identity..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#0a0c12]/80 backdrop-blur-xl border border-white/10 px-14 py-4 rounded-2xl text-sm font-bold text-white outline-none focus:border-blue-500/50 transition-all placeholder:text-gray-800 shadow-inner"
          />
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-700 group-focus-within:text-blue-500 transition-colors" size={20} />
          {loading && <RefreshCw className="absolute right-5 top-1/2 -translate-y-1/2 text-blue-500 animate-spin" size={16} />}
        </div>
      </div>

      {/* TABLE DATA */}
      <div className="bg-[#0a0c12]/80 backdrop-blur-2xl rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-white/[0.02] border-b border-white/5">
              <th className="p-8 text-[10px] font-black text-gray-600 uppercase tracking-widest text-center w-24">Type</th>
              <th className="p-8 text-[10px] font-black text-gray-600 uppercase tracking-widest">Plate Identity</th>
              <th className="p-8 text-[10px] font-black text-gray-600 uppercase tracking-widest">Model Specification</th>
              <th className="p-8 text-[10px] font-black text-gray-600 uppercase tracking-widest text-center">Status</th>
              <th className="p-8 text-[10px] font-black text-gray-600 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {vehicles.length > 0 ? vehicles.map((unit) => (
              <tr key={unit.id} className="hover:bg-white/[0.01] transition-colors group">
                <td className="p-8">
                  <div className="flex justify-center">
                    {unit.category === 'MOBIL' ? 
                      <Car className="text-blue-500/50 group-hover:text-blue-500 transition-colors" size={24} /> : 
                      <Bike className="text-emerald-500/50 group-hover:text-emerald-500 transition-colors" size={24} />
                    }
                  </div>
                </td>
                <td className="p-8">
                  <div className="bg-black/40 border border-white/5 px-4 py-2 rounded-lg inline-block font-mono font-black text-blue-400 tracking-wider text-sm shadow-inner uppercase">
                    {unit.plat_nomor}
                  </div>
                </td>
                <td className="p-8">
                  <p className="text-sm font-black text-white italic uppercase tracking-tight">{unit.model}</p>
                  <p className="text-[10px] text-gray-600 font-bold uppercase mt-1 tracking-tighter">Registered: {new Date(unit.created_at).toLocaleDateString()}</p>
                </td>
                <td className="p-8">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_8px_#10b981] animate-pulse"></div>
                    <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">{unit.status}</span>
                  </div>
                </td>
                <td className="p-8 text-right">
                  <button 
                    onClick={() => handleDelete(unit.id)}
                    className="p-3 bg-white/5 rounded-xl border border-white/5 text-gray-500 hover:text-red-500 hover:border-red-500/50 transition-all hover:bg-red-500/5"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="5" className="p-32 text-center opacity-10">
                  <ShieldCheck size={64} className="mx-auto mb-4" />
                  <p className="text-sm font-black uppercase tracking-[0.4em]">No Registered Units Found</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}