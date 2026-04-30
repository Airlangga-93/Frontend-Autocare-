import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { Cpu, ShieldCheck, ArrowLeft } from "lucide-react";
import axios from "../../api/axios";

export default function DigitalScan() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nama: "",
    wa: "",
    nopol: "",
    tanggal: "",
    keluhan: "Permintaan Full Digital Scan Gratis",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/bookings", {
        ...formData,
        jenis_servis: "[FREE SCAN] Digital Diagnostic",
      });
      alert("✅ Slot Berhasil Diamankan! Silakan datang sesuai jadwal.");
      navigate("/");
    } catch (err) {
      alert("❌ Gagal mengirim permintaan.");
    }
  };

  return (
    <div className="min-h-screen bg-[#05070a] text-white">
      <Navbar />
      <div className="container mx-auto px-6 pt-32 pb-20">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-red-500 mb-10 transition-all uppercase text-[10px] font-black tracking-widest">
          <ArrowLeft size={16} /> Kembali
        </button>

        <div className="max-w-4xl mx-auto bg-[#0a0c10] border border-red-900/20 rounded-[3rem] overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-1/3 bg-gradient-to-b from-red-600 to-red-900 p-12 flex flex-col justify-between">
            <div>
              <Cpu size={48} className="mb-6 text-white" />
              <h1 className="text-3xl font-black italic uppercase leading-none mb-4">Secure Your <br /> Digital Slot</h1>
              <p className="text-red-100 text-sm font-medium leading-relaxed">
                Dapatkan akurasi diagnosa hingga 99.8% dengan teknologi scanner AHS93 terbaru.
              </p>
            </div>
            <div className="flex items-center gap-2 bg-black/20 p-3 rounded-xl border border-white/10">
              <ShieldCheck size={16} />
              <span className="text-[10px] font-bold uppercase tracking-tighter">Verified Protocol</span>
            </div>
          </div>

          <div className="md:w-2/3 p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Nama Pemilik</label>
                  <input type="text" required className="w-full bg-white/[0.03] border border-white/10 p-4 rounded-xl focus:border-red-500 outline-none transition-all" 
                    onChange={(e) => setFormData({...formData, nama: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Nomor WhatsApp</label>
                  <input type="number" required className="w-full bg-white/[0.03] border border-white/10 p-4 rounded-xl focus:border-red-500 outline-none transition-all" 
                    onChange={(e) => setFormData({...formData, wa: e.target.value})} />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Nomor Polisi</label>
                  <input type="text" required className="w-full bg-white/[0.03] border border-white/10 p-4 rounded-xl focus:border-red-500 outline-none transition-all uppercase" 
                    onChange={(e) => setFormData({...formData, nopol: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Rencana Kedatangan</label>
                  <input type="date" required className="w-full bg-white/[0.03] border border-white/10 p-4 rounded-xl focus:border-red-500 outline-none transition-all [color-scheme:dark]" 
                    onChange={(e) => setFormData({...formData, tanggal: e.target.value})} />
                </div>
              </div>
              <button type="submit" className="w-full bg-red-600 hover:bg-red-500 text-white font-black text-xs uppercase tracking-[0.3em] py-5 rounded-2xl transition-all shadow-[0_10px_30px_rgba(220,38,38,0.3)]">
                Amankan Slot Scan Gratis
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}