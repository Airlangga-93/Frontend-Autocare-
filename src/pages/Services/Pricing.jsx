import React from 'react';
import Navbar from '../../components/Navbar';
import { Calculator, Car, Bike, Info, ShieldCheck, BadgeDollarSign, ChevronRight } from 'lucide-react';

export default function Pricing() {
  // LOGIKA DATA TETAP SAMA
  const priceList = [
    { service: "Tune Up Reguler", mobil: "350.000", motor: "85.000", detail: "Pembersihan filter, busi, & scan digital" },
    { service: "Ganti Oli (Jasa)", mobil: "50.000", motor: "20.000", detail: "Pengecekan kebocoran & ring baut" },
    { service: "Diagnostic Scanner", mobil: "150.000", motor: "75.000", detail: "Hapus DTC & Reset ECU" },
    { service: "Service Rem", mobil: "250.000", motor: "45.000", detail: "Cleaning & Greasing sistem rem" },
    { service: "Overhaul Jasa (Light)", mobil: "1.200.000+", motor: "350.000+", detail: "Estimasi jasa turun mesin ringan" },
  ];

  return (
    <div className="min-h-screen bg-[#05070a] font-sans text-gray-200">
      <Navbar />

      {/* --- HEADER SECTION --- */}
      <div className="pt-32 pb-16 relative overflow-hidden">
        {/* Background Ambient Glow */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-600/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
              <Calculator className="w-3 h-3 text-emerald-500" />
              <span className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em]">
                Standardized Pricing v2.1
              </span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black text-white italic uppercase tracking-tighter mb-8 leading-[0.85]">
              ESTIMASI <br />
              <span className="text-emerald-500">BIAYA JASA</span>
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl font-medium leading-relaxed border-l-2 border-emerald-500/30 pl-8 max-w-2xl">
              Transparansi penuh untuk setiap pengerjaan. Gunakan tabel di bawah sebagai referensi biaya jasa dasar sebelum kalkulasi suku cadang.
            </p>
          </div>
        </div>
      </div>

      {/* --- MAIN PRICING MODULE --- */}
      <div className="container mx-auto px-6 pb-32">
        <div className="group relative">
          {/* Subtle Outer Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600/20 to-cyan-600/20 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>

          <div className="relative bg-[#0a0f1d]/60 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/[0.03] border-b border-white/10">
                    <th className="p-10 text-xs font-black text-gray-500 uppercase tracking-[0.2em]">Service Protocol</th>
                    <th className="p-10 text-xs font-black text-white uppercase tracking-[0.2em]">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-500/10 rounded-lg"><Car className="w-4 h-4 text-emerald-500" /></div>
                        Car Unit
                      </div>
                    </th>
                    <th className="p-10 text-xs font-black text-white uppercase tracking-[0.2em]">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-500/10 rounded-lg"><Bike className="w-4 h-4 text-emerald-500" /></div>
                        Bike Unit
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {priceList.map((item, index) => (
                    <tr key={index} className="hover:bg-white/[0.02] transition-colors group/row">
                      <td className="p-10">
                        <div className="font-bold text-white text-xl uppercase italic tracking-wide group-hover/row:text-emerald-400 transition-colors">
                          {item.service}
                        </div>
                        <div className="text-[10px] text-gray-500 mt-2 flex items-center gap-2 uppercase font-mono tracking-widest">
                          <div className="w-1 h-1 bg-emerald-500 rounded-full"></div>
                          {item.detail}
                        </div>
                      </td>
                      <td className="p-10">
                        <div className="text-2xl font-black text-white tracking-tighter">
                          <span className="text-[10px] text-emerald-600 mr-2 font-mono">IDR</span>
                          {item.mobil}
                        </div>
                      </td>
                      <td className="p-10">
                        <div className="text-2xl font-black text-white tracking-tighter">
                          <span className="text-[10px] text-emerald-600 mr-2 font-mono">IDR</span>
                          {item.motor}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* --- TRUST BADGES --- */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <BadgeDollarSign className="w-6 h-6"/>, title: "Fixed Service Fee", desc: "Biaya jasa tetap sesuai katalog tanpa biaya tambahan tersembunyi." },
            { icon: <ShieldCheck className="w-6 h-6"/>, title: "Warranty Secured", desc: "Jaminan pengerjaan ulang gratis jika kendala yang sama muncul kembali." },
            { icon: <ChevronRight className="w-6 h-6"/>, title: "Consultation", desc: "Diskusikan anggaran Anda dengan kepala mekanik kami di lokasi." },
          ].map((card, i) => (
            <div key={i} className="p-10 bg-[#0a0c10] border border-white/5 rounded-[2rem] flex flex-col gap-6 hover:border-emerald-500/30 transition-all">
              <div className="p-3 w-fit bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-emerald-500">
                {card.icon}
              </div>
              <div>
                <h4 className="font-black text-white uppercase italic text-sm mb-2">{card.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}