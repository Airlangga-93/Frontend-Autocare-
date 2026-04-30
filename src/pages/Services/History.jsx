import React from 'react';
import Navbar from '../../components/Navbar';
import { Clock, CheckCircle2, User, Gauge, FileText, ChevronRight } from 'lucide-react';

export default function History() {
  // Data log tetap aman, strukturnya kita perjelas
  const historyLogs = [
    {
      id: 1,
      service: "Ganti Oli & Filter",
      mechanic: "Jojo",
      mileage: "45.000 KM",
      date: "12 Apr 2026",
      type: "Maintenance",
      status: "Completed",
      cost: "Rp 450.000",
      color: "emerald"
    },
    {
      id: 2,
      service: "Tune Up Reguler",
      mechanic: "Budi",
      mileage: "40.000 KM",
      date: "10 Jan 2026",
      type: "Repair",
      status: "Completed",
      color: "blue"
    },
    {
      id: 3,
      service: "Brake Pad Replacement",
      mechanic: "Setya",
      mileage: "32.500 KM",
      date: "15 Sep 2025",
      type: "Safety",
      status: "Completed",
      color: "orange"
    }
  ];

  return (
    <div className="min-h-screen bg-[#05070a] font-sans text-gray-200">
      <Navbar />

      <div className="pt-32 pb-32 relative overflow-hidden">
        {/* Dekorasi Cahaya Ambient */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10 max-w-5xl">
          
          {/* HEADER SECTION */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4">
                <Clock className="w-3 h-3 text-blue-500" />
                <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em]">Operational Logs</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-white italic uppercase tracking-tighter leading-[0.85]">
                SERVICE <br />
                <span className="text-blue-600">HISTORY</span>
              </h1>
            </div>
            <div className="md:text-right">
              <p className="text-gray-500 text-xs font-mono uppercase tracking-widest">AHS93-CIVIC-TURBO</p>
              <p className="text-white font-bold text-xl italic uppercase tracking-tighter">B 1234 AHS</p>
            </div>
          </div>

          {/* TIMELINE LIST */}
          <div className="relative border-l border-white/5 ml-4 md:ml-8 space-y-12 pb-10">
            {historyLogs.map((log) => (
              <div key={log.id} className="relative pl-10 group">
                
                {/* Dot Timeline dengan Glow */}
                <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-4 border-[#05070a] z-20 transition-all duration-500 group-hover:scale-150
                  ${log.color === 'emerald' ? 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 
                    log.color === 'blue' ? 'bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 
                    'bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.5)]'}`}>
                </div>

                {/* Card History */}
                <div className="relative p-8 bg-[#0a0c12] border border-white/5 rounded-[2rem] transition-all duration-500 group-hover:border-white/20 group-hover:bg-[#0f121a]">
                  <div className="flex flex-col lg:flex-row justify-between gap-8 lg:items-center">
                    
                    {/* Left Side: Info Utama */}
                    <div className="flex-grow">
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-[10px] font-mono text-gray-500 tracking-widest uppercase">{log.date}</span>
                        <div className="h-[1px] w-8 bg-white/10"></div>
                        <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded border 
                          ${log.color === 'emerald' ? 'text-emerald-400 border-emerald-400/20 bg-emerald-400/5' : 
                            log.color === 'blue' ? 'text-blue-400 border-blue-400/20 bg-blue-400/5' : 
                            'text-orange-400 border-orange-400/20 bg-orange-400/5'}`}>
                          {log.type}
                        </span>
                      </div>
                      
                      <h3 className="text-2xl font-black text-white italic uppercase tracking-wide group-hover:text-blue-400 transition-colors">
                        {log.service}
                      </h3>
                      
                      <div className="flex flex-wrap gap-6 mt-6">
                        <div className="flex items-center gap-2">
                          <div className="p-2 bg-white/5 rounded-lg"><User className="w-3 h-3 text-gray-500" /></div>
                          <span className="text-xs text-gray-400 font-bold uppercase tracking-tighter">Mekanik: <span className="text-white">{log.mechanic}</span></span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="p-2 bg-white/5 rounded-lg"><Gauge className="w-3 h-3 text-gray-500" /></div>
                          <span className="text-xs text-gray-400 font-bold uppercase tracking-tighter">Odometer: <span className="text-white">{log.mileage}</span></span>
                        </div>
                      </div>
                    </div>

                    {/* Right Side: Status & Action */}
                    <div className="flex items-center gap-6 border-t lg:border-t-0 lg:border-l border-white/5 pt-6 lg:pt-0 lg:pl-10">
                      <div className="text-right">
                        <div className="flex items-center gap-2 justify-end mb-2">
                          <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Verified Service</span>
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        </div>
                        <p className="text-xl font-black text-white font-mono tracking-tighter">{log.cost || "Included"}</p>
                      </div>
                      
                      <button className="p-4 bg-white/5 hover:bg-blue-600 rounded-2xl transition-all group/btn">
                        <FileText className="w-5 h-5 text-gray-400 group-hover/btn:text-white" />
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* SUMMARY STATS */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 bg-blue-600 rounded-3xl relative overflow-hidden">
                <Gauge className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10 rotate-12" />
                <p className="text-blue-100 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Next Service Projection</p>
                <h4 className="text-white text-3xl font-black italic uppercase tracking-tighter">50.000 KM</h4>
                <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-blue-900 bg-white/20 w-fit px-3 py-1 rounded-full uppercase tracking-widest">
                   Estimated: June 2026
                </div>
            </div>
            
            <div className="p-8 bg-[#0a0c12] border border-white/5 rounded-3xl md:col-span-2 flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Total Maintenance Investment</p>
                <h4 className="text-white text-3xl font-black italic uppercase tracking-tighter">IDR 4.250.000</h4>
              </div>
              <button className="flex items-center gap-2 text-blue-500 font-black text-xs uppercase tracking-widest hover:gap-4 transition-all">
                Export Full Report <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}