import React from 'react';
import { useNavigate } from 'react-router-dom'; // Tambahan: Import useNavigate
import Navbar from '../../components/Navbar';
// Import icon profesional
import { Settings2, Activity, Gauge, Zap } from 'lucide-react';

export default function Repair() {
  const navigate = useNavigate(); // Tambahan: Inisialisasi navigasi

  const repairFeatures = [
    {
      title: "Engine Overhaul",
      desc: "Restorasi performa mesin total dengan presisi mikron dan pembersihan kerak karbon menyeluruh.",
      icon: <Settings2 className="w-10 h-10 text-red-600" />,
      tags: ["Piston Replacement", "Valve Seating", "Timing Chain"],
      glow: "group-hover:shadow-[0_0_30px_rgba(220,38,38,0.2)]"
    },
    {
      title: "Transmission System",
      desc: "Solusi transmisi matic/manual yang tidak responsif. Kalibrasi ulang sistem hidrolik gearbox.",
      icon: <Activity className="w-10 h-10 text-red-600" />,
      tags: ["ATF Flushing", "Clutch Set", "Gearbox Rebuild"],
      glow: "group-hover:shadow-[0_0_30px_rgba(220,38,38,0.2)]"
    },
    {
      title: "Suspension & Braking",
      desc: "Optimalisasi stabilitas kaki-kaki dan sistem pengereman ABS untuk safety tingkat tinggi.",
      icon: <Gauge className="w-10 h-10 text-red-600" />,
      tags: ["Brake Pad", "Shock Absorber", "Bushings"],
      glow: "group-hover:shadow-[0_0_30px_rgba(220,38,38,0.2)]"
    },
    {
      title: "Electrical & ECU",
      desc: "Scanning digital dan mapping ulang ECU untuk efisiensi bahan bakar dan performa kelistrikan.",
      icon: <Zap className="w-10 h-10 text-red-600" />,
      tags: ["ECU Scanning", "Wiring Harness", "Battery Health"],
      glow: "group-hover:shadow-[0_0_30px_rgba(220,38,38,0.2)]"
    }
  ];

  return (
    <div className="min-h-screen bg-[#05070a] font-sans text-gray-200">
      <Navbar />

      {/* Hero Section */}
      <div className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-red-600/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-red-500/5 border border-red-500/20 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
              </span>
              <span className="text-[10px] font-black text-red-500 tracking-[0.3em] uppercase">
                Heavy Duty Analytics
              </span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black text-white italic uppercase tracking-tighter mb-8 leading-[0.85]">
              REPAIR <br />
              <span className="text-red-600">PROTOCOL</span>
            </h1>

            <p className="text-gray-400 text-lg md:text-xl font-medium leading-relaxed border-l-2 border-red-600/30 pl-8 max-w-2xl">
              Penanganan kerusakan mekanikal dengan akurasi digital. Setiap komponen dianalisis menggunakan protokol bengkel standar internasional.
            </p>
          </div>
        </div>
      </div>

      {/* Service Grid */}
      <div className="container mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {repairFeatures.map((item, index) => (
            <div key={index} className={`group relative p-10 bg-[#0a0c10] border border-white/5 rounded-[2.5rem] transition-all duration-500 ${item.glow}`}>
              {/* Subtle Icon Background Glow */}
              <div className="absolute top-10 left-10 w-16 h-16 bg-red-600/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative z-10">
                <div className="mb-8 p-4 inline-block bg-white/[0.03] border border-white/5 rounded-2xl">
                  {item.icon}
                </div>
                
                <h3 className="text-2xl font-black text-white uppercase italic tracking-wide mb-4">
                  {item.title}
                </h3>
                
                <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-sm">
                  {item.desc}
                </p>

                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-3 py-1 bg-red-500/5 border border-red-500/10 text-[9px] font-bold text-red-400 uppercase tracking-widest rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Numbering Decor */}
              <div className="absolute bottom-8 right-10 text-7xl font-black text-white/[0.02] italic select-none group-hover:text-red-600/[0.05] transition-colors">
                0{index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* --- ADVANCED DIAGNOSTIC PROMO SECTION --- */}
      <div className="container mx-auto px-6 pb-32">
        <div className="group relative">
          {/* Outer Glow Animation */}
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-orange-600 rounded-[3rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>

          <div className="relative bg-[#0d0202] border border-white/10 rounded-[3rem] overflow-hidden">
            {/* Background Tech Pattern */}
            <div
              className="absolute inset-0 opacity-[0.03] pointer-events-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 30L30 0M30 30L60 30M30 30L30 60M30 30L0 30' stroke='white' stroke-width='1' fill='none'/%3E%3C/svg%3E")`,
              }}
            ></div>

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between p-12 md:p-20 gap-16">
              {/* Left Side: Content */}
              <div className="max-w-2xl text-left">
                <div className="inline-flex items-center gap-3 mb-8">
                  <div className="h-[1px] w-12 bg-red-600"></div>
                  <span className="font-mono text-xs font-bold text-red-500 tracking-[0.5em] uppercase">
                    Limited Technical Access
                  </span>
                </div>

                <h2 className="text-5xl md:text-7xl font-black text-white uppercase italic leading-[0.9] mb-8 tracking-tighter">
                  VEHICLE <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-red-500 to-orange-500">
                    MALFUNCTION?
                  </span>
                </h2>

                <p className="text-gray-400 text-lg md:text-xl font-medium leading-relaxed mb-12 max-w-lg">
                  Jangan biarkan spekulasi merusak mesin Anda. Dapatkan{" "}
                  <span className="text-white font-bold underline decoration-red-600 decoration-2 underline-offset-4">
                    Full Digital Scan
                  </span>{" "}
                  secara gratis dengan akurasi sensor hingga 99.8%.
                </p>

                <div className="flex flex-wrap gap-6">
                  {/* Button: Amankan Slot */}
                  <button 
                    onClick={() => navigate('/services/digital-scan')}
                    className="group/btn relative overflow-hidden px-10 py-5 bg-red-600 rounded-2xl transition-all duration-500 hover:shadow-[0_0_40px_rgba(220,38,38,0.4)]"
                  >
                    <div className="absolute inset-0 bg-white translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500"></div>
                    <span className="relative z-10 text-white group-hover/btn:text-red-600 font-black text-xs uppercase tracking-[0.2em] flex items-center gap-3">
                      Amankan Slot Sekarang <span className="text-lg">→</span>
                    </span>
                  </button>

                  {/* Button: Tanya Mekanik */}
                  <button 
                    onClick={() => navigate('/services/consultation')}
                    className="px-10 py-5 bg-white/5 border border-white/10 rounded-2xl font-black text-xs text-white uppercase tracking-[0.2em] hover:bg-white/10 transition-all"
                  >
                    Tanya Mekanik
                  </button>
                </div>
              </div>

              {/* Right Side: High-Tech Visual */}
              <div className="relative">
                {/* Rotating Ring Decor */}
                <div className="absolute inset-0 border-2 border-red-600/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
                <div className="absolute inset-4 border border-dashed border-white/10 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>

                <div className="relative w-72 h-72 md:w-80 md:h-80 bg-gradient-to-b from-red-600/20 to-transparent border border-white/10 rounded-full flex flex-col items-center justify-center backdrop-blur-md">
                  <span className="font-mono text-[10px] text-red-500 mb-2 tracking-[0.3em] font-bold">
                    SYSTEM STATUS
                  </span>
                  <span className="text-white text-8xl font-black italic tracking-tighter">
                    AHS
                  </span>
                  <div className="mt-4 px-4 py-1.5 bg-red-600 rounded-full shadow-[0_0_20px_rgba(220,38,38,0.5)]">
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">
                      93% Accuracy
                    </span>
                  </div>

                  {/* Micro Tech Labels */}
                  <div className="absolute -right-8 top-1/4 bg-black/80 border border-white/10 p-3 rounded-xl backdrop-blur-md">
                    <div className="flex flex-col gap-1">
                      <div className="h-1 w-12 bg-red-600 rounded-full"></div>
                      <div className="h-1 w-8 bg-red-600/30 rounded-full"></div>
                      <span className="font-mono text-[8px] text-gray-500 mt-1 uppercase">
                        Diagnostics Loaded
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}