import React from 'react';
import Navbar from '../../components/Navbar';
import { User, ShieldCheck, Award, Wrench } from 'lucide-react';

export default function Team() {
  // Data tim tetap aman, tinggal ganti isinya nanti
  const teamMembers = [
    {
      id: 1,
      name: "Ramon Forcada",
      role: "Lead Systems Engineer",
      specialty: "Electronic Diagnostic",
      image: "", // Masukkan URL foto nanti di sini
      cert: "Certified Expert"
    },
    {
      id: 2,
      name: "Ko Hans",
      role: "Master Mechanic",
      specialty: "Engine Overhaul",
      image: "",
      cert: "Senior Specialist"
    },
    {
      id: 3,
      name: "Setya Wijaya",
      role: "Performance Tech",
      specialty: "Transmission & CVT",
      image: "",
      cert: "Pro Technician"
    },
  ];

  return (
    <div className="min-h-screen bg-[#05070a] font-sans text-gray-200">
      <Navbar />

      {/* --- HERO HEADER --- */}
      <div className="pt-32 pb-16 relative overflow-hidden text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-96 bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-indigo-500/5 border border-indigo-500/20 mb-8">
            <span className="text-[10px] font-black text-indigo-400 tracking-[0.4em] uppercase">The Elite Crew</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black text-white italic uppercase tracking-tighter mb-8 leading-[0.85]">
            TECHNICAL <br />
            <span className="text-indigo-500">SPECIALISTS</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Dibalik setiap performa kendaraan yang sempurna, ada tangan-tangan ahli dengan dedikasi tinggi terhadap presisi mekanikal.
          </p>
        </div>
      </div>

      {/* --- TEAM GRID --- */}
      <div className="container mx-auto px-6 pb-40">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {teamMembers.map((member) => (
            <div key={member.id} className="group relative">
              {/* Frame Card */}
              <div className="relative bg-[#0a0c12] border border-white/5 rounded-[2.5rem] overflow-hidden transition-all duration-500 group-hover:border-indigo-500/40 group-hover:shadow-[0_0_50px_rgba(99,102,241,0.1)]">
                
                {/* Photo Area */}
                <div className="relative h-[400px] bg-white/[0.02] overflow-hidden">
                  {member.image ? (
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" 
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-white/10 group-hover:text-indigo-500/20 transition-colors">
                      <User className="w-24 h-24 mb-4" />
                      <span className="font-mono text-[10px] tracking-widest uppercase">No Image Detected</span>
                    </div>
                  )}

                  {/* Tech Overlay (Sudut Bingkai) */}
                  <div className="absolute top-6 left-6 flex flex-col gap-1">
                    <div className="h-1 w-8 bg-indigo-600 rounded-full"></div>
                    <div className="h-1 w-4 bg-indigo-600/30 rounded-full"></div>
                  </div>

                  {/* Floating Certificate Badge */}
                  <div className="absolute bottom-6 right-6 px-4 py-2 bg-indigo-600 rounded-xl shadow-xl backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-2">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-3 h-3 text-white" />
                      <span className="text-[9px] font-black text-white uppercase tracking-widest">{member.cert}</span>
                    </div>
                  </div>
                </div>

                {/* Info Area */}
                <div className="p-10 relative">
                  {/* Decorative Symbol */}
                  <div className="absolute top-0 right-10 -translate-y-1/2 p-3 bg-[#0a0c12] border border-white/10 rounded-2xl group-hover:border-indigo-500 transition-colors">
                    <Wrench className="w-5 h-5 text-indigo-500" />
                  </div>

                  <h3 className="text-2xl font-black text-white uppercase italic tracking-wide group-hover:text-indigo-400 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-indigo-500 text-xs font-bold uppercase tracking-[0.2em] mt-1 mb-6">
                    {member.role}
                  </p>

                  <div className="pt-6 border-t border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white/5 rounded-lg">
                        <Award className="w-4 h-4 text-gray-500" />
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest">Primary Specialty</p>
                        <p className="text-xs text-gray-300 font-bold uppercase">{member.specialty}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}