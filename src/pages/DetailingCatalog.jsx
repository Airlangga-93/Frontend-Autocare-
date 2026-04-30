import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { ArrowLeft, CheckCircle2, Zap, Crown, Shield, Bike, Star } from 'lucide-react';

export default function DetailingCatalog() {
  const navigate = useNavigate();

  const pricingData = {
    satuan: [
      { name: "Glass Polish (Jamur Kaca)", price: "Rp 150.000", desc: "All windows & Spion" },
      { name: "Interior Deep Clean", price: "Rp 350.000", desc: "Pembersihan jok & plafon" },
      { name: "Engine Bay Detailing", price: "Rp 250.000", desc: "Pembersihan area mesin mobil" },
      { name: "Baut & Velg Detailing", price: "Rp 200.000", desc: "Hingga sela terdalam" },
    ],
    paketMobil: [
      {
        title: "Essentials Gloss",
        icon: <Zap className="text-cyan-400" />,
        price: "Rp 1.200.000",
        features: ["Exterior Detailing", "1 Layer Wax", "Glass Polish", "Engine Cleaning"],
        recommended: false
      },
      {
        title: "Titanium Coating",
        icon: <Crown className="text-yellow-500" />,
        price: "Rp 3.500.000",
        features: ["Full Detailing", "3 Layer Nano Ceramic", "Interior Sanitizing", "3 Years Warranty"],
        recommended: true
      },
      {
        title: "Ultimate Armor",
        icon: <Shield className="text-blue-500" />,
        price: "Rp 5.000.000",
        features: ["Titanium Package", "Glass Coating", "Undercarriage Detailing", "Maintenance 2x"],
        recommended: false
      }
    ],
    paketMotor: [
      {
        title: "Daily Rider Glow",
        icon: <Star className="text-orange-400" />,
        price: "Rp 150.000",
        features: ["Deep Wash", "Body Waxing", "Tire Dressing", "Plastic Restoration"],
        recommended: false
      },
      {
        title: "MOTO-Shield 9H",
        icon: <Bike className="text-cyan-400" />,
        price: "Rp 500.000",
        features: ["Full Detailing", "2 Layer Nano Ceramic", "Engine Dressing", "Glass Polish Spion"],
        recommended: true
      }
    ]
  };

  const handleBooking = (title, price) => {
    navigate("/checkout", { 
      state: { 
        selectedPackage: { 
          title: `[DETAILING] ${title}`, 
          price: price 
        } 
      } 
    });
  };

  return (
    <div className="min-h-screen bg-[#05070a] text-gray-200 selection:bg-cyan-500/30">
      <Navbar />
      <div className="container mx-auto px-6 pt-32 pb-20">
        
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-cyan-400 mb-10 transition-all uppercase text-[10px] font-black tracking-widest">
          <ArrowLeft size={16} /> Kembali
        </button>

        <h1 className="text-5xl font-black text-white italic uppercase tracking-tighter mb-12">
          SERVICE <span className="text-cyan-500">CATALOGUE</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-stretch">
          
          {/* BAGIAN SATUAN (KIRI) - Dibuat flex-col dan h-full agar sampai bawah */}
          <div className="lg:col-span-1 flex flex-col h-full">
            <h2 className="text-xs font-black text-cyan-500 uppercase tracking-[0.3em] mb-6 border-l-2 border-cyan-500 pl-3">A La Carte</h2>
            <div className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-8 flex-grow flex flex-col justify-between backdrop-blur-md">
              {pricingData.satuan.map((item, idx) => (
                <div key={idx} className={`py-6 flex flex-col justify-center group ${idx !== pricingData.satuan.length - 1 ? 'border-b border-white/5' : ''}`}>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-white font-black text-xs uppercase tracking-tight">{item.name}</h4>
                    <div className="text-right">
                        <span className="text-cyan-500 font-mono text-[11px] font-bold block leading-none">Rp</span>
                        <span className="text-cyan-500 font-mono text-sm font-bold leading-none">{item.price.replace('Rp ', '')}</span>
                    </div>
                  </div>
                  <p className="text-gray-500 text-[9px] uppercase font-bold mb-3">{item.desc}</p>
                  <button 
                    onClick={() => handleBooking(item.name, item.price)} 
                    className="text-[10px] text-cyan-400 font-black opacity-0 group-hover:opacity-100 transition-all uppercase tracking-[0.2em] underline text-left"
                  >
                    Book Now
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* BAGIAN PAKET (KANAN) */}
          <div className="lg:col-span-3 space-y-16">
            
            {/* PAKET MOTOR */}
            <section>
              <h2 className="text-xs font-black text-orange-500 uppercase tracking-[0.3em] mb-8 border-l-2 border-orange-500 pl-3">Motorcycle Series</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {pricingData.paketMotor.map((pkg, idx) => (
                  <div key={idx} className={`relative p-8 rounded-[2rem] border transition-all duration-500 ${pkg.recommended ? 'bg-orange-600/5 border-orange-500/50 shadow-[0_0_40px_rgba(249,115,22,0.1)]' : 'bg-white/[0.02] border-white/5 hover:border-white/20'}`}>
                    <div className="flex justify-between items-start mb-6">
                      <div className="p-3 bg-gray-900 rounded-2xl border border-white/5">{pkg.icon}</div>
                      {pkg.recommended && <span className="bg-orange-500 text-[8px] font-black text-white px-4 py-1 rounded-full uppercase tracking-widest">Best Value</span>}
                    </div>
                    <h3 className="text-2xl font-black text-white italic uppercase mb-2">{pkg.title}</h3>
                    <p className="text-orange-400 font-mono text-xl font-bold mb-6">{pkg.price}</p>
                    <ul className="space-y-4 mb-8">
                      {pkg.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-tight">
                          <CheckCircle2 size={12} className="text-orange-500 mt-0.5 shrink-0" /> {f}
                        </li>
                      ))}
                    </ul>
                    <button onClick={() => handleBooking(pkg.title, pkg.price)} className="w-full py-4 rounded-xl font-black text-[10px] uppercase tracking-widest bg-white/5 hover:bg-orange-600 text-white border border-white/10 transition-all">
                      Deploy Moto-Care
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* PAKET MOBIL */}
            <section>
              <h2 className="text-xs font-black text-blue-500 uppercase tracking-[0.3em] mb-8 border-l-2 border-blue-500 pl-3">Professional Car Series</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {pricingData.paketMobil.map((pkg, idx) => (
                  <div key={idx} className={`relative p-8 rounded-[2rem] border transition-all duration-500 ${pkg.recommended ? 'bg-blue-600/10 border-blue-500 shadow-[0_0_40px_rgba(37,99,235,0.1)]' : 'bg-white/[0.02] border-white/5 hover:border-white/20'}`}>
                    {pkg.recommended && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-500 text-[8px] font-black text-white px-4 py-1 rounded-full uppercase tracking-widest shadow-lg">Most Popular</span>}
                    <div className="mb-6 p-3 bg-gray-900 rounded-2xl border border-white/5 inline-block">{pkg.icon}</div>
                    <h3 className="text-xl font-black text-white italic uppercase mb-2">{pkg.title}</h3>
                    <p className="text-cyan-400 font-mono text-lg font-bold mb-6">{pkg.price}</p>
                    <ul className="space-y-4 mb-8">
                      {pkg.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-2 text-[10px] text-gray-400 font-bold uppercase leading-tight">
                          <CheckCircle2 size={12} className="text-cyan-500 mt-0.5 shrink-0" /> {f}
                        </li>
                      ))}
                    </ul>
                    <button onClick={() => handleBooking(pkg.title, pkg.price)} className={`w-full py-4 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${pkg.recommended ? 'bg-blue-600 hover:bg-blue-500 text-white' : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'}`}>
                      Select Plan
                    </button>
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}