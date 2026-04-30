import React from "react";
import Navbar from "../components/Navbar";
import { Phone, MapPin, Clock, Mail, MessageSquare, Navigation, Send } from "lucide-react";

export default function Contact() {
  const contactInfo = [
    {
      title: "Workshop Location",
      detail: "Jl. Raya Ciawi No. 93, Bogor, Jawa Barat",
      icon: <MapPin className="w-5 h-5 text-emerald-500" />,
      action: "Get Directions",
      link: "https://maps.google.com"
    },
    {
      title: "Technical Hotline",
      detail: "+62 812-3456-7890",
      icon: <Phone className="w-5 h-5 text-emerald-500" />,
      action: "Call Now",
      link: "tel:081234567890"
    },
    {
      title: "Business Email",
      detail: "support@ahs93autocare.com",
      icon: <Mail className="w-5 h-5 text-emerald-500" />,
      action: "Send Email",
      link: "mailto:support@ahs93autocare.com"
    }
  ];

  return (
    <div className="min-h-screen bg-[#05070a] font-sans text-gray-200">
      <Navbar />

      {/* --- BACKGROUND GLOW --- */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="pt-32 pb-32 container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          
          {/* HEADER SECTION */}
          <div className="mb-20">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-emerald-500/5 border border-emerald-500/20 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-black text-emerald-500 tracking-[0.3em] uppercase">Communications Hub</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white italic uppercase tracking-tighter leading-[0.85] mb-8">
              CONTACT <span className="text-emerald-500">SYSTEM</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl font-medium leading-relaxed border-l-2 border-emerald-500/30 pl-8 max-w-2xl">
              Hubungi tim teknis AHS93 untuk konsultasi performa, reservasi pengerjaan berat, atau bantuan darurat di jalan.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* LEFT SIDE: CONTACT CARDS */}
            <div className="lg:col-span-1 space-y-6">
              {contactInfo.map((item, index) => (
                <div key={index} className="group p-8 bg-[#0a0c12] border border-white/5 rounded-[2.5rem] hover:border-emerald-500/30 transition-all duration-500">
                  <div className="p-3 w-fit bg-emerald-500/5 border border-emerald-500/10 rounded-2xl mb-6 group-hover:bg-emerald-500/10 transition-colors">
                    {item.icon}
                  </div>
                  <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2">{item.title}</h3>
                  <p className="text-white font-bold text-lg mb-6 leading-tight">{item.detail}</p>
                  <a href={item.link} className="flex items-center gap-2 text-[10px] font-black text-emerald-500 uppercase tracking-widest hover:gap-4 transition-all">
                    {item.action} <Navigation className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>

            {/* RIGHT SIDE: BUSINESS HOURS & MESSAGE */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* OPERATIONAL HOURS MODULE */}
              <div className="p-10 md:p-14 bg-emerald-600 rounded-[3rem] relative overflow-hidden group">
                <Clock className="absolute -right-10 -bottom-10 w-64 h-64 text-white/10 -rotate-12 group-hover:rotate-0 transition-transform duration-1000" />
                <div className="relative z-10">
                  <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter mb-8">Operational <br/> Protocol</h3>
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <p className="text-emerald-200 text-[10px] font-black uppercase tracking-widest mb-2">Weekday Access</p>
                      <p className="text-white font-bold text-xl uppercase italic">08:00 — 21:00</p>
                    </div>
                    <div>
                      <p className="text-emerald-200 text-[10px] font-black uppercase tracking-widest mb-2">Weekend Status</p>
                      <p className="text-emerald-900 font-bold text-xl uppercase italic">Closed / Standby</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* WHATSAPP CTA MODULE */}
              <div className="p-10 md:p-14 bg-white/[0.02] border border-white/5 rounded-[3rem] flex flex-col md:flex-row items-center justify-between gap-10">
                <div className="max-w-md">
                  <div className="flex items-center gap-3 mb-4">
                    <MessageSquare className="w-5 h-5 text-emerald-500" />
                    <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Instant Chat</span>
                  </div>
                  <h3 className="text-2xl font-black text-white italic uppercase mb-4">Live Technical Support</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Butuh jawaban cepat? Mekanik kami standby di WhatsApp untuk memberikan estimasi awal pengerjaan kendaraan Anda.
                  </p>
                </div>
                <button className="whitespace-nowrap px-10 py-5 bg-white text-black font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:bg-emerald-500 hover:text-white transition-all shadow-[0_20px_40px_rgba(0,0,0,0.3)] flex items-center gap-3">
                  Connect to Tech <Send className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>
          
          {/* FOOTER DECOR */}
          <div className="mt-20 pt-10 border-t border-white/5 flex justify-center">
            <p className="text-[10px] font-mono text-gray-600 uppercase tracking-[0.5em]">AHS93 / West Java / Integrated Systems</p>
          </div>
        </div>
      </div>
    </div>
  );
}