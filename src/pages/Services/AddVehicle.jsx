import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import axios from '../../api/axios'; // Konfigurasi axios.js Tuan
import { 
  Car, 
  Bike, 
  Fingerprint, 
  PlusCircle, 
  PenTool, 
  Hash, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle 
} from 'lucide-react';

export default function AddVehicle() {
  // 1. STATE UNTUK FORM DATA (Lengkap dengan Initial Status)
  const [formData, setFormData] = useState({
    category: 'MOBIL',
    model: '',
    plat_nomor: '',
    status: 'PEAK PERFORMANCE', // Protokol: Memberikan status awal unit
    last_service: new Date().toISOString().split('T')[0] // Set tanggal hari ini sebagai servis awal
  });

  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });

  // 2. FUNGSI SUBMIT KE LARAVEL
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMsg({ type: '', text: '' });

    try {
      // Eksekusi POST ke endpoint /cars
      const response = await axios.post('/cars', formData);
      
      setStatusMsg({ 
        type: 'success', 
        text: 'PROTOKOL BERHASIL: Unit telah terdaftar di database master.' 
      });

      // Reset form ke kondisi awal
      setFormData({ 
        category: 'MOBIL', 
        model: '', 
        plat_nomor: '',
        status: 'PEAK PERFORMANCE',
        last_service: new Date().toISOString().split('T')[0]
      });

      // Hilangkan pesan sukses setelah 3 detik
      setTimeout(() => setStatusMsg({ type: '', text: '' }), 4000);

    } catch (error) {
      setStatusMsg({ 
        type: 'error', 
        text: error.response?.data?.message || 'Gagal mengeksekusi pendaftaran unit ke core system.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#05070a] font-sans text-gray-200">
      <Navbar />

      {/* --- BACKGROUND AMBIENT --- */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="pt-32 pb-20 relative z-10 container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          
          {/* HEADER SECTION */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
              <PlusCircle className="w-3 h-3 text-blue-500" />
              <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.4em]">Unit Registration</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white italic uppercase tracking-tighter leading-none mb-4">
              TAMBAH <span className="text-blue-600">KENDARAAN</span>
            </h1>
            <p className="text-gray-500 text-sm font-medium uppercase tracking-widest">
              Daftarkan unit ke dalam Garage System AHS93
            </p>
          </div>

          {/* NOTIFIKASI STATUS */}
          {statusMsg.text && (
            <div className={`mb-6 p-4 rounded-2xl border flex items-center gap-3 animate-in fade-in zoom-in duration-300 ${
              statusMsg.type === 'success' ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-500' : 'bg-red-500/5 border-red-500/20 text-red-500'
            }`}>
              {statusMsg.type === 'success' ? <CheckCircle2 size={18} /> : <AlertTriangle size={18} />}
              <span className="text-[10px] font-black uppercase tracking-widest leading-none">{statusMsg.text}</span>
            </div>
          )}

          {/* FORM CONTAINER */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[2.5rem] blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
            
            <form onSubmit={handleSubmit} className="relative p-10 md:p-14 bg-[#0a0f1d]/80 backdrop-blur-xl border border-white/5 rounded-[2.5rem] space-y-8">
              
              {/* JENIS KENDARAAN */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 bg-blue-500/10 rounded-lg"><Car className="w-4 h-4 text-blue-500" /></div>
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Vehicle Category</label>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    type="button" 
                    onClick={() => setFormData({...formData, category: 'MOBIL'})}
                    className={`flex items-center justify-center gap-3 py-4 rounded-2xl font-bold transition-all border ${
                      formData.category === 'MOBIL' 
                      ? 'bg-blue-600/20 border-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.2)]' 
                      : 'bg-white/[0.03] border-white/5 text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    <Car className="w-5 h-5" /> MOBIL
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setFormData({...formData, category: 'MOTOR'})}
                    className={`flex items-center justify-center gap-3 py-4 rounded-2xl font-bold transition-all border ${
                      formData.category === 'MOTOR' 
                      ? 'bg-blue-600/20 border-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.2)]' 
                      : 'bg-white/[0.03] border-white/5 text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    <Bike className="w-5 h-5" /> MOTOR
                  </button>
                </div>
              </div>

              {/* MERK & TIPE */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 bg-blue-500/10 rounded-lg"><PenTool className="w-4 h-4 text-blue-500" /></div>
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Brand & Model Specification</label>
                </div>
                <div className="relative">
                  <input 
                    type="text" 
                    required
                    value={formData.model}
                    onChange={(e) => setFormData({...formData, model: e.target.value})}
                    placeholder="Contoh: Honda Civic Turbo / Vario 150" 
                    className="w-full bg-white/[0.03] border border-white/10 p-5 rounded-2xl text-white placeholder:text-gray-700 focus:border-blue-600 focus:bg-blue-600/5 outline-none transition-all font-bold italic uppercase tracking-wider" 
                  />
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 opacity-20"><Fingerprint className="w-5 h-5" /></div>
                </div>
              </div>

              {/* PLAT NOMOR */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 bg-blue-500/10 rounded-lg"><Hash className="w-4 h-4 text-blue-500" /></div>
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">License Plate Number</label>
                </div>
                <input 
                  type="text" 
                  required
                  value={formData.plat_nomor}
                  onChange={(e) => setFormData({...formData, plat_nomor: e.target.value.toUpperCase()})}
                  placeholder="F 93 AIR" 
                  className="w-full bg-white/[0.03] border border-white/10 p-6 rounded-2xl text-center text-3xl font-mono font-black text-blue-400 placeholder:text-gray-800 focus:border-blue-600 focus:bg-blue-600/5 outline-none transition-all tracking-[0.3em] uppercase" 
                />
              </div>

              {/* SUBMIT BUTTON */}
              <div className="pt-6">
                <button 
                  type="submit" 
                  disabled={loading}
                  className="group/btn relative w-full overflow-hidden py-5 bg-blue-600 rounded-2xl transition-all duration-500 hover:shadow-[0_0_40px_rgba(37,99,235,0.4)] disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-blue-900/10"
                >
                  <div className="absolute inset-0 bg-white translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500"></div>
                  <span className="relative z-10 text-white group-hover/btn:text-blue-600 font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3">
                    {loading ? (
                      <>Processing <RefreshCw className="w-5 h-5 animate-spin" /></>
                    ) : (
                      <>Deploy to System <PlusCircle className="w-5 h-5" /></>
                    )}
                  </span>
                </button>
                <p className="text-center text-[9px] text-gray-600 mt-6 uppercase tracking-[0.5em] font-mono">
                  Encryption Secured / Core Database v1.93
                </p>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}