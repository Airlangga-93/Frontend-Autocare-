import React from 'react';
import { useNavigate } from 'react-router-dom'; // Tambahan: Import useNavigate
import Navbar from '../../components/Navbar';
import { Sparkles, ShieldCheck, Droplets, Gem, CheckCircle2 } from 'lucide-react';

export default function Detailing() {
  const navigate = useNavigate(); // Tambahan: Inisialisasi navigasi

  const detailServices = [
    {
      title: "Exterior Detailing",
      desc: "Deep cleaning hingga ke sela-sela terkecil, menghilangkan oksidasi, jamur body, dan noda aspal.",
      icon: <Droplets className="w-8 h-8 text-cyan-500" />,
      features: ["Paint Decontamination", "Iron Remover", "Clay Bar Treatment"]
    },
    {
      title: "Nano Ceramic 9H",
      desc: "Proteksi permanen dengan lapisan keramik tingkat kekerasan 9H untuk kilau ekstrem dan hidrofobik.",
      icon: <Gem className="w-8 h-8 text-cyan-500" />,
      features: ["Super Hydrophobic", "UV Protection", "Anti-Scratch Layer"]
    },
    {
      title: "Interior Sanitizing",
      desc: "Pembersihan total kabin dari bakteri dan noda. Restorasi bahan kulit, plastik, dan plafon.",
      icon: <Sparkles className="w-8 h-8 text-cyan-500" />,
      features: ["Steam Cleaning", "Leather Conditioning", "Ozone Sterilization"]
    },
    {
      title: "Glass & Trim Care",
      desc: "Penghilang jamur kaca permanen dan restorasi plastik hitam yang sudah pudar menjadi seperti baru.",
      icon: <ShieldCheck className="w-8 h-8 text-cyan-500" />,
      features: ["Rain Repellent", "Plastic Restoration", "Headlight Polishing"]
    }
  ];

  return (
    <div className="min-h-screen bg-[#05070a] font-sans text-gray-200">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <div className="pt-32 pb-20 relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-cyan-600/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute -left-20 bottom-0 w-80 h-80 bg-cyan-600/10 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-cyan-500/5 border border-cyan-500/20 mb-8 mx-auto">
              <span className="text-[10px] font-black text-cyan-500 tracking-[0.3em] uppercase">
                Aesthetics & Protection Protocol
              </span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black text-white italic uppercase tracking-tighter mb-8 leading-[0.85]">
              DETAILING <br />
              <span className="text-cyan-500">& COATING</span>
            </h1>

            <p className="text-gray-400 text-lg md:text-xl font-medium leading-relaxed max-w-2xl mx-auto">
              Kembalikan kejernihan optik dan kilau showroom kendaraan Anda. Menggunakan formulasi <span className="text-white">Premium Grade Nano Ceramic</span> untuk perlindungan jangka panjang.
            </p>
          </div>
        </div>
      </div>

      {/* --- SERVICE CARDS --- */}
      <div className="container mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {detailServices.map((item, index) => (
            <div key={index} className="group relative p-10 bg-[#0a0c10]/50 border border-white/5 rounded-[3rem] transition-all duration-500 hover:border-cyan-500/30">
              <div className="relative z-10">
                <div className="mb-8 p-4 inline-block bg-cyan-500/5 border border-cyan-500/10 rounded-2xl group-hover:bg-cyan-500/20 transition-all duration-500">
                  {item.icon}
                </div>
                
                <h3 className="text-2xl font-black text-white uppercase italic tracking-wide mb-4">
                  {item.title}
                </h3>
                
                <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-sm">
                  {item.desc}
                </p>

                <div className="space-y-3">
                  {item.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-3 text-[10px] font-bold text-cyan-400/70 uppercase tracking-widest">
                      <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                      {feat}
                    </div>
                  ))}
                </div>
              </div>

              {/* Numbering Decor */}
              <div className="absolute bottom-8 right-10 text-8xl font-black text-white/[0.015] italic select-none group-hover:text-cyan-600/[0.05] transition-colors">
                0{index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- PRICING PROTOCOL --- */}
      <div className="container mx-auto px-6 pb-32">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-[3rem] blur opacity-10 group-hover:opacity-30 transition duration-1000"></div>

          <div className="relative bg-[#050810] border border-white/10 rounded-[3rem] p-12 md:p-20 overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-[0.02] pointer-events-none select-none">
                <Gem className="w-96 h-96" />
            </div>

            <div className="relative z-10 flex flex-col lg:flex-row gap-16 items-center">
              <div className="lg:w-1/2">
                <h2 className="text-4xl md:text-5xl font-black text-white uppercase italic mb-8 tracking-tighter">
                  ULTIMATE <br />
                  <span className="text-cyan-500">PROTECTION PLAN</span>
                </h2>
                <p className="text-gray-400 mb-10 leading-relaxed">
                  Semua pengerjaan Detailing di AHS93 mencakup inspeksi cat menggunakan meteran mikrometer digital untuk memastikan ketebalan pernis tetap aman.
                </p>
                {/* Diperbarui: Navigasi ke halaman katalog */}
                <button 
                  onClick={() => navigate('/detailing/catalog')}
                  className="px-10 py-5 bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl transition-all shadow-[0_0_30px_rgba(8,145,178,0.3)]"
                >
                  Lihat Katalog Harga Lengkap
                </button>
              </div>

              <div className="lg:w-1/2 w-full grid grid-cols-1 gap-4">
                {[
                  { label: "Durability", val: "Up to 3 Years" },
                  { label: "Hardness", val: "9H Graphite Grade" },
                  { label: "Water Repellent", val: "Super Hydrophobic" }
                ].map((stat, sIdx) => (
                  <div key={sIdx} className="flex items-center justify-between p-6 bg-white/[0.03] border border-white/5 rounded-2xl">
                    <span className="font-mono text-xs text-gray-500 uppercase tracking-widest">{stat.label}</span>
                    <span className="font-black text-white italic uppercase tracking-tighter">{stat.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}