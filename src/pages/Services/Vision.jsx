import React from 'react';
import Navbar from '../../components/Navbar';
import { Target, Rocket, ShieldCheck, Users, Zap } from 'lucide-react';

export default function Vision() {
  const missions = [
    {
      title: "Precision Engineering",
      desc: "Menerapkan standar akurasi mekanis tingkat tinggi dalam setiap proses diagnosa dan perbaikan.",
      icon: <Target className="w-6 h-6 text-blue-500" />
    },
    {
      title: "Transparency Protocol",
      desc: "Menjamin kejujuran estimasi biaya dan penggantian suku cadang kepada seluruh pelanggan.",
      icon: <ShieldCheck className="w-6 h-6 text-blue-500" />
    },
    {
      title: "Rapid Innovation",
      desc: "Terus memperbarui perangkat scanner digital dan teknik mekanik sesuai perkembangan otomotif.",
      icon: <Zap className="w-6 h-6 text-blue-500" />
    },
    {
      title: "Customer Centric",
      desc: "Membangun hubungan jangka panjang melalui edukasi teknis dan layanan purna jual yang solutif.",
      icon: <Users className="w-6 h-6 text-blue-500" />
    }
  ];

  return (
    <div className="min-h-screen bg-[#05070a] font-sans text-gray-200">
      <Navbar />

      {/* --- VISION SECTION (HERO) --- */}
      <div className="pt-32 pb-24 relative overflow-hidden">
        {/* Dekorasi Background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute top-20 left-1/4 w-[1px] h-40 bg-gradient-to-b from-blue-500/50 to-transparent"></div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-blue-500/5 border border-blue-500/20 mb-8 mx-auto">
            <span className="text-[10px] font-black text-blue-500 tracking-[0.4em] uppercase">Corporate Philosophy</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black text-white italic uppercase tracking-tighter mb-16 leading-none">
            OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-400">VISION</span>
          </h1>

          <div className="max-w-5xl mx-auto relative group">
            {/* Box Visi Utama */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[3rem] blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
            <div className="relative p-12 md:p-20 bg-[#0a0c12]/80 border border-white/5 rounded-[3rem] backdrop-blur-xl overflow-hidden">
              <div className="absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-blue-500/30 rounded-tl-[3rem]"></div>
              
              <Rocket className="w-12 h-12 text-blue-500 mx-auto mb-8 animate-pulse" />
              <h2 className="text-2xl md:text-4xl font-medium text-gray-300 italic leading-relaxed max-w-4xl mx-auto">
                "Menjadi pusat perawatan kendaraan berstandar <span className="text-white font-black not-italic">TECHNICAL PRECISION</span> paling terpercaya dan transparan di Indonesia."
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* --- MISSION SECTION (BENTO GRID) --- */}
      <div className="container mx-auto px-6 pb-40">
        <div className="flex flex-col items-center mb-16">
           <h3 className="text-3xl font-black text-white uppercase italic tracking-widest">MISSION <span className="text-blue-500">CORE</span></h3>
           <div className="h-1 w-20 bg-blue-600 mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {missions.map((mission, index) => (
            <div key={index} className="group p-8 bg-white/[0.02] border border-white/5 rounded-[2rem] hover:bg-blue-600/5 hover:border-blue-500/30 transition-all duration-500">
              <div className="mb-6 p-4 inline-block bg-white/[0.03] rounded-2xl group-hover:scale-110 transition-transform">
                {mission.icon}
              </div>
              <h4 className="text-lg font-bold text-white uppercase tracking-wide mb-4 italic">{mission.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                {mission.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* --- TECHNICAL MOTTO --- */}
      <div className="container mx-auto px-6 pb-32">
        <div className="border-t border-white/5 pt-20 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex items-center gap-6">
                <span className="text-7xl font-black text-blue-600/20 italic select-none">AHS</span>
                <p className="text-sm font-mono text-gray-500 uppercase tracking-widest">Est. 2026 <br /> West Java, ID</p>
            </div>
            <div className="text-right">
                <p className="text-gray-400 font-bold italic uppercase tracking-tighter text-xl">
                  "Speed is nothing without <span className="text-blue-500">Reliability.</span>"
                </p>
            </div>
        </div>
      </div>
    </div>
  );
}