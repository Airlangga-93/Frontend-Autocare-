import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';

export default function Maintenance() {
  const navigate = useNavigate();

  const servicePackages = [
    {
      title: "Silver Package",
      price: "Rp 150rb - 350rb",
      features: ["Ganti Oli Mesin", "General Check-up", "Cuci & Bersih Mesin", "Pengecekan Aki"],
      color: "blue"
    },
    {
      title: "Gold Package",
      price: "Rp 400rb - 750rb",
      features: ["Semua Silver Package", "Tune Up EFI/Carb", "Ganti Filter Oli", "Pembersihan Rem"],
      color: "indigo"
    },
    {
      title: "Race Performance",
      price: "Custom",
      features: ["Upgrade Komponen", "Dyno Test", "Deep Diagnostic", "Cleaning Carbon"],
      color: "cyan"
    }
  ];

  // Fungsi untuk menangani pemilihan paket menuju halaman Checkout khusus
  const handleSelectPackage = (pkg) => {
    // Navigasi ke halaman checkout baru dengan membawa objek paket lengkap
    navigate("/checkout", { state: { selectedPackage: pkg } });
  };

  return (
    <div className="min-h-screen bg-[#05070a] font-sans text-gray-200">
      <Navbar />

      {/* Header Halaman */}
      <div className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">
                AHS93 Services
              </span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-black text-white italic uppercase tracking-tighter mb-6">
              Maintenance <span className="text-blue-500">Reguler</span>
            </h1>
            
            <p className="text-gray-400 text-lg font-medium leading-relaxed border-l-2 border-blue-500/30 pl-6">
              Perawatan rutin berkala untuk memastikan mobil dan motor Anda selalu dalam performa puncak. Kami menggunakan spesifikasi oli dan sparepart standar pabrik.
            </p>
          </div>
        </div>
      </div>

      {/* Konten Utama */}
      <div className="container mx-auto px-6 pb-32">
        {/* Paket Servis Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {servicePackages.map((pkg, index) => (
            <div key={index} className="group relative">
              <div className="absolute -inset-0.5 bg-gradient-to-b from-blue-500/20 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500"></div>
              <div className="relative p-8 bg-white/[0.02] border border-white/5 rounded-3xl backdrop-blur-sm h-full flex flex-col">
                <h3 className="text-2xl font-black text-white italic mb-2 uppercase">{pkg.title}</h3>
                <p className="text-blue-500 font-mono font-bold mb-6">{pkg.price}</p>
                
                <ul className="space-y-4 mb-8 flex-grow">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-400">
                      <span className="text-blue-500">✔</span> {feature}
                    </li>
                  ))}
                </ul>
                
                {/* Tombol diarahkan ke fungsi seleksi paket */}
                <button 
                  onClick={() => handleSelectPackage(pkg)}
                  className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-bold uppercase tracking-widest hover:bg-blue-600 transition-all duration-300"
                >
                  Pilih Paket
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Info Alur Kerja */}
        <div className="bg-[#0a0f1d]/50 border border-white/5 rounded-[2.5rem] p-10 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-5">
             <span className="text-9xl font-black italic">AHS93</span>
          </div>
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-black text-white uppercase italic mb-6">Standard <span className="text-blue-500">Operating Procedure</span></h2>
              <div className="space-y-8">
                {[
                  { step: "01", title: "Diagnostic", desc: "Pengecekan menyeluruh menggunakan scanner digital." },
                  { step: "02", title: "Execution", desc: "Pengerjaan teknis oleh mekanik bersertifikat." },
                  { step: "03", title: "Final QC", desc: "Pengecekan ulang dan test drive sebelum serah terima." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6">
                    <span className="text-4xl font-black text-blue-500/20 italic">{item.step}</span>
                    <div>
                      <h4 className="text-white font-bold uppercase tracking-wider">{item.title}</h4>
                      <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-blue-500/5 border border-blue-500/10 p-8 rounded-3xl">
              <h3 className="text-xl font-bold text-white mb-4 italic uppercase">Butuh Konsultasi?</h3>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                Bingung paket mana yang cocok untuk kondisi kendaraan Anda saat ini? Tim teknis kami siap membantu memberikan diagnosa awal secara gratis.
              </p>
              <a href="https://wa.me/your-number" className="inline-flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-widest hover:gap-4 transition-all">
                Hubungi Lewat WhatsApp <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}