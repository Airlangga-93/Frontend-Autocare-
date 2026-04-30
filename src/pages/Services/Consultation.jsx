import React from "react";
import Navbar from "../../components/Navbar";
import { MessageSquare, Settings2, Zap, Droplets } from "lucide-react";
import axios from "../../api/axios";

export default function Consultation() {
  const mechanics = [
    {
      name: "Andri 'The Engine'",
      role: "Spesialis Mesin & Transmisi",
      icon: <Settings2 />,
      wa: "628123456789", // Ganti dengan nomor asli
      msg: "Halo Mas Andri, saya ingin tanya soal masalah mesin saya..."
    },
    {
      name: "Budi 'Digital Master'",
      role: "Spesialis ECU & Kelistrikan",
      icon: <Zap />,
      wa: "628123456789", // Ganti dengan nomor asli
      msg: "Halo Mas Budi, saya ingin konsultasi soal ECU/Kelistrikan..."
    },
    {
      name: "Candra 'Pro Detailer'",
      role: "Spesialis Detailing & Coating",
      icon: <Droplets />,
      wa: "628123456789", // Ganti dengan nomor asli
      msg: "Halo Mas Candra, mau tanya soal paket Nano Ceramic..."
    }
  ];

  return (
    <div className="min-h-screen bg-[#05070a] text-white">
      <Navbar />
      <div className="container mx-auto px-6 pt-32 pb-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-4">Tanya <span className="text-red-600">Mekanik</span></h1>
          <p className="text-gray-500 font-medium">Pilih mekanik kami berdasarkan kendala kendaraan Anda untuk solusi yang lebih akurat.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {mechanics.map((m, i) => (
            <div key={i} className="bg-[#0a0c10] border border-white/5 p-10 rounded-[2.5rem] group hover:border-red-600/50 transition-all duration-500">
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-red-600 mb-8 group-hover:bg-red-600 group-hover:text-white transition-all">
                {m.icon}
              </div>
              <h3 className="text-xl font-black uppercase italic text-white mb-2">{m.name}</h3>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-10">{m.role}</p>
              
              <a 
                href={`https://wa.me/${m.wa}?text=${encodeURIComponent(m.msg)}`}
                target="_blank"
                className="flex items-center justify-center gap-3 w-full py-4 bg-white/5 hover:bg-green-600 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
              >
                <MessageSquare size={16} /> Hubungi Lewat WhatsApp
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}