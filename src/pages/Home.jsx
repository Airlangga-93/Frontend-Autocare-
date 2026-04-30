import React, { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "../api/axios";
import Navbar from "../components/Navbar";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Zap,
  Settings2,
  Droplets,
  Gauge,
} from "lucide-react";
export default function Home() {
  const location = useLocation();

  const [formData, setFormData] = useState({
    nama_pemilik: "",
    jenis_kendaraan: "Mobil",
    merk_kendaraan: "",
    wa_number: "",
    nopol: "",
    jenis_servis: "Servis Berkala",
    tanggal_booking: "",
    keluhan: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const scrollContainerRef = useRef(null);

  // === LOGIC TANGKAP PAKET DARI MAINTENANCE ===
  useEffect(() => {
    if (location.state && location.state.selectedPackage) {
      setFormData((prev) => ({
        ...prev,
        jenis_servis: location.state.selectedPackage,
      }));

      // Scroll otomatis ke section booking
      const bookingSection = document.getElementById("booking");
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const scrollManual = (direction) => {
    if (scrollContainerRef.current) {
      const cardWidth =
        scrollContainerRef.current.querySelector("div").offsetWidth + 24;
      const currentScroll = scrollContainerRef.current.scrollLeft;
      const targetScroll =
        direction === "left"
          ? currentScroll - cardWidth
          : currentScroll + cardWidth;

      scrollContainerRef.current.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await axios.post("/bookings", formData);
      alert("✅ Booking Berhasil! Mekanik AHS93 akan segera menghubungi Anda.");
      setFormData({
        nama_pemilik: "",
        jenis_kendaraan: "Mobil",
        merk_kendaraan: "",
        wa_number: "",
        nopol: "",
        jenis_servis: "Servis Berkala",
        tanggal_booking: "",
        keluhan: "",
      });
    } catch (error) {
      alert("❌ Gagal booking. Cek koneksi server Anda.");
    } finally {
      setIsLoading(false);
    }
  };

  const services = [
    {
      title: "Performance Tune Up",
      desc: "Kalibrasi ulang sistem pembakaran dan pembersihan intake untuk efisiensi bahan bakar serta output tenaga maksimal.",
      icon: <Zap />,
      color: "from-blue-600 to-cyan-400",
    },
    {
      title: "Engine Overhaul",
      desc: "Restorasi mesin total dengan presisi tinggi, penggantian komponen internal menggunakan part original bersertifikat.",
      icon: <Settings2 />,
      color: "from-indigo-600 to-purple-600",
    },
    {
      title: "Fluid Management",
      desc: "Sirkulasi oli dan cairan pendingin menggunakan sistem vakum otomatis untuk memastikan kebersihan jalur pelumasan.",
      icon: <Droplets />,
      color: "from-blue-700 to-indigo-700",
    },
    {
      title: "Digital Diagnostic",
      desc: "Scanning sistem elektronik (ECU) secara real-time untuk mendeteksi malfungsi sensor sebelum terjadi kerusakan fatal.",
      icon: <Gauge />,
      color: "from-cyan-600 to-blue-600",
    },
  ];

  return (
    <div className="min-h-screen bg-[#05070a] font-sans text-gray-200 selection:bg-blue-500/30 selection:text-blue-200 overflow-x-hidden">
      <Navbar />

      {/* Background Pattern */}
      <div
        className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      ></div>

      {/* === HERO === */}
      <section
        id="beranda"
        className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#05070a]/60 to-[#05070a] z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#05070a] via-transparent to-transparent z-10"></div>
          <img
            src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=2074"
            className="w-full h-full object-cover opacity-30 scale-110 animate-pulse-slow"
            alt="Hero"
          />
        </div>

        <div className="container mx-auto px-6 relative z-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">
              Workshop Performance Specialist
            </span>
          </div>
          <h1 className="text-6xl md:text-[100px] font-black text-white mb-8 italic tracking-tighter leading-[0.9] uppercase">
            Precise Service.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-400 to-blue-600 drop-shadow-[0_0_30px_rgba(37,99,235,0.3)]">
              Real Power.
            </span>
          </h1>
          <p className="text-gray-400 max-w-xl mb-12 text-lg font-medium leading-relaxed border-l-2 border-blue-500/30 pl-6">
            Spesialis perawatan mesin dan performa tinggi untuk kendaraan Anda.
            Ditangani langsung oleh mekanik berpengalaman dengan standar
            industri balap.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={(e) => scrollToSection(e, "booking")}
              className="px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black transition-all shadow-[0_10px_40px_rgba(37,99,235,0.4)] uppercase tracking-wider group"
            >
              Mulai Booking
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">
                →
              </span>
            </button>
            <button
              onClick={(e) => scrollToSection(e, "layanan")}
              className="px-10 py-5 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-2xl font-black transition-all uppercase tracking-wider backdrop-blur-sm"
            >
              Explore Services
            </button>
          </div>
        </div>
      </section>

      {/* === ABOUT US === */}
      <section
        id="about"
        className="py-40 bg-[#05070a] relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[3rem] opacity-20 blur-2xl"></div>
              <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl shadow-blue-900/20">
                <img
                  src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=2070"
                  className="w-full h-[500px] object-cover"
                  alt="About"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070a] via-transparent to-transparent"></div>
                <div className="absolute bottom-10 left-10 right-10 p-8 bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-blue-400 font-black text-xs tracking-widest uppercase">
                        Certified Workshop
                      </p>
                      <h3 className="text-2xl font-black text-white italic mt-1 uppercase">
                        Standard Global
                      </h3>
                    </div>
                    <div className="h-12 w-12 rounded-full border border-blue-500/50 flex items-center justify-center text-blue-400 font-black italic text-xl">
                      !
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="inline-block px-4 py-1 bg-white/5 border border-white/10 rounded-full text-blue-400 text-[10px] font-black uppercase tracking-[0.3em]">
                Tentang Kami
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-white italic leading-[1.1] uppercase">
                Lebih dari sekadar
                <br />
                <span className="text-blue-500">Bengkel Biasa</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed font-medium">
                AHS93 didirikan dengan satu misi: memberikan layanan otomotif
                yang transparan, presisi, dan terjangkau. Kami menggabungkan
                keahlian mekanik bersertifikat dengan peralatan diagnostik
                modern.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {[
                  {
                    label: "Kendaraan Tertangani",
                    target: 500, // Angka tujuan
                    suffix: "+",
                    desc: "Project Sukses",
                  },
                  {
                    label: "Garansi Servis",
                    target: 100, // Angka tujuan
                    suffix: "%",
                    desc: "Kepuasan Klien",
                  },
                ].map((stat, idx) => {
                  // Logic Animasi Angka
                  const [count, setCount] = React.useState(0);

                  React.useEffect(() => {
                    let start = 0;
                    const end = stat.target;
                    const duration = 2000; // Durasi animasi (2 detik)
                    const increment = end / (duration / 16); // 16ms per frame (60fps)

                    const timer = setInterval(() => {
                      start += increment;
                      if (start >= end) {
                        setCount(end);
                        clearInterval(timer);
                      } else {
                        setCount(Math.floor(start));
                      }
                    }, 16);

                    return () => clearInterval(timer);
                  }, [stat.target]);

                  return (
                    <div
                      key={idx}
                      className="p-8 bg-gradient-to-br from-white/[0.03] to-transparent border border-white/10 rounded-[2rem] group hover:border-blue-500/50 transition-all duration-500"
                    >
                      <h4 className="text-5xl font-black text-white mb-2 group-hover:scale-110 transition-transform origin-left italic">
                        {count}
                        {stat.suffix}
                      </h4>
                      <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest">
                        {stat.label}
                      </p>
                      <p className="text-gray-600 text-[10px] mt-1 uppercase font-bold">
                        {stat.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === LAYANAN === */}
      <section
        id="layanan"
        className="py-40 bg-[#05070a] relative overflow-hidden"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 blur-[150px] rounded-full pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.4em]">
                  Service Protocol
                </span>
              </div>
              <h2 className="text-6xl md:text-7xl font-black text-white italic uppercase tracking-tighter leading-none">
                LAYANAN <br />{" "}
                <span className="text-blue-600 font-outline-2">UNGGULAN</span>
              </h2>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => scrollManual("left")}
                className="w-16 h-16 rounded-2xl border border-white/5 bg-white/5 flex items-center justify-center hover:bg-blue-600 text-white transition-all duration-500 group backdrop-blur-md"
              >
                <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollManual("right")}
                className="w-16 h-16 rounded-2xl border border-white/5 bg-white/5 flex items-center justify-center hover:bg-blue-600 text-white transition-all duration-500 group backdrop-blur-md"
              >
                <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-8 pb-20 no-scrollbar snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {services.map((s, i) => (
              <div
                key={i}
                className="min-w-[90%] md:min-w-[450px] snap-center relative group"
              >
                <div className="relative h-full bg-[#0a0c14] border border-white/5 rounded-[3rem] p-12 overflow-hidden transition-all duration-700 hover:border-blue-500/50 hover:shadow-[0_0_50px_rgba(37,99,235,0.1)]">
                  <div
                    className={`absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br ${s.color} opacity-0 group-hover:opacity-20 blur-[80px] transition-opacity duration-700`}
                  ></div>

                  <div className="relative z-10 mb-12">
                    <div
                      className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${s.color} p-[1px] transform group-hover:rotate-[10deg] transition-transform duration-700`}
                    >
                      <div className="w-full h-full bg-[#0a0c14] rounded-[15px] flex items-center justify-center text-white">
                        {React.cloneElement(s.icon, {
                          size: 32,
                          strokeWidth: 1.5,
                          className:
                            "group-hover:scale-110 transition-transform",
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10">
                    <h3 className="text-3xl font-black text-white mb-6 italic uppercase tracking-tighter group-hover:text-blue-500 transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-gray-500 font-medium leading-relaxed mb-10 text-lg">
                      {s.desc}
                    </p>

                    <div className="flex items-center gap-4 text-[10px] font-black text-white uppercase tracking-[0.3em] group-hover:gap-6 transition-all duration-500">
                      Explore Details{" "}
                      <ArrowRight className="w-4 h-4 text-blue-500" />
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 w-full h-1 bg-white/5">
                    <div
                      className={`h-full w-0 bg-gradient-to-r ${s.color} transition-all duration-1000 group-hover:w-full`}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === BOOKING FORM === */}
      <section
        id="booking"
        className="py-32 bg-[#050810] relative overflow-hidden"
      >
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 blur-[120px] rounded-full"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="mb-20 flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/5 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                <span className="text-blue-400 font-bold text-[10px] tracking-[0.3em] uppercase">
                  Priority Service Access
                </span>
              </div>

              <h2 className="text-6xl md:text-7xl font-black text-white tracking-tighter uppercase leading-none">
                RESERVE{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-400 italic">
                  PIT STOP
                </span>
              </h2>
              <p className="text-gray-500 mt-4 font-medium tracking-wide max-w-md">
                Amankan slot servis Anda dengan sistem penjadwalan presisi
                tinggi.
              </p>
            </div>

            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[3rem] blur opacity-10 group-hover:opacity-25 transition duration-1000"></div>

              <div className="relative bg-[#0a0f1d]/80 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 md:p-16 shadow-2xl">
                <form
                  onSubmit={handleSubmit}
                  className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8"
                >
                  <div className="relative space-y-2 group/input">
                    <label className="text-[10px] font-bold text-blue-500/60 uppercase tracking-[0.2em] ml-1">
                      Owner Name
                    </label>
                    <input
                      name="nama_pemilik"
                      value={formData.nama_pemilik}
                      onChange={handleChange}
                      required
                      type="text"
                      className="w-full bg-white/[0.03] border border-white/5 p-4 rounded-xl text-white outline-none focus:border-blue-500/50 focus:bg-blue-500/5 transition-all"
                      placeholder="Nama Sesuai STNK"
                    />
                  </div>

                  <div className="relative space-y-2 group/input">
                    <label className="text-[10px] font-bold text-blue-500/60 uppercase tracking-[0.2em] ml-1">
                      WhatsApp Line
                    </label>
                    <input
                      name="wa_number"
                      value={formData.wa_number}
                      onChange={handleChange}
                      required
                      type="text"
                      className="w-full bg-white/[0.03] border border-white/5 p-4 rounded-xl text-white outline-none focus:border-blue-500/50 focus:bg-blue-500/5 transition-all"
                      placeholder="08xx xxxx xxxx"
                    />
                  </div>

                  <div className="relative space-y-2 group/input">
                    <label className="text-[10px] font-bold text-blue-500/60 uppercase tracking-[0.2em] ml-1">
                      Vehicle Type
                    </label>
                    <select
                      name="jenis_kendaraan"
                      value={formData.jenis_kendaraan}
                      onChange={handleChange}
                      className="w-full bg-white/[0.03] border border-white/5 p-4 rounded-xl text-white outline-none focus:border-blue-500/50 cursor-pointer appearance-none transition-all"
                    >
                      <option value="Mobil" className="bg-[#0f172a]">
                        Mobil (Car)
                      </option>
                      <option value="Motor" className="bg-[#0f172a]">
                        Motor (Bike)
                      </option>
                    </select>
                  </div>

                  <div className="relative space-y-2 group/input">
                    <label className="text-[10px] font-bold text-blue-500/60 uppercase tracking-[0.2em] ml-1">
                      Vehicle Model
                    </label>
                    <input
                      name="merk_kendaraan"
                      value={formData.merk_kendaraan}
                      onChange={handleChange}
                      required
                      type="text"
                      className="w-full bg-white/[0.03] border border-white/5 p-4 rounded-xl text-white outline-none focus:border-blue-500/50 focus:bg-blue-500/5 transition-all"
                      placeholder="Contoh: Honda Civic / Vario 150"
                    />
                  </div>

                  <div className="relative space-y-2 group/input">
                    <label className="text-[10px] font-bold text-blue-500/60 uppercase tracking-[0.2em] ml-1">
                      License Plate
                    </label>
                    <input
                      name="nopol"
                      value={formData.nopol}
                      onChange={handleChange}
                      required
                      type="text"
                      className="w-full bg-white/[0.03] border border-white/5 p-4 rounded-xl text-white outline-none focus:border-blue-500/50 focus:bg-blue-500/5 transition-all"
                      placeholder="Contoh: B 1234 ABC"
                    />
                  </div>

                  <div className="relative space-y-2 group/input">
                    <label className="text-[10px] font-bold text-blue-500/60 uppercase tracking-[0.2em] ml-1">
                      Arrival Date
                    </label>
                    <input
                      type="date"
                      name="tanggal_booking"
                      value={formData.tanggal_booking}
                      onChange={handleChange}
                      required
                      className="w-full bg-white/[0.03] border border-white/5 p-4 rounded-xl text-white outline-none focus:border-blue-500/50 transition-all [color-scheme:dark]"
                    />
                  </div>

                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-bold text-blue-500/60 uppercase tracking-[0.2em] ml-1">
                      Service Category
                    </label>
                    <select
                      name="jenis_servis"
                      value={formData.jenis_servis}
                      onChange={handleChange}
                      className="w-full bg-white/[0.03] border border-white/5 p-4 rounded-xl text-white outline-none focus:border-blue-500/50 cursor-pointer appearance-none transition-all font-bold text-blue-400"
                    >
                      {[
                        "Servis Berkala",
                        "Tune Up",
                        "Ganti Oli",
                        "Perbaikan Mesin",
                        "Detailing",
                        "Silver Package",
                        "Gold Package",
                        "Race Performance",
                        "Lainnya",
                      ].map((opt) => (
                        <option key={opt} value={opt} className="bg-[#0f172a]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-bold text-blue-500/60 uppercase tracking-[0.2em] ml-1">
                      Diagnostic Notes (Complaints)
                    </label>
                    <textarea
                      name="keluhan"
                      value={formData.keluhan}
                      onChange={handleChange}
                      rows="3"
                      className="w-full bg-white/[0.03] border border-white/5 p-5 rounded-2xl text-white outline-none focus:border-blue-500/50 resize-none transition-all placeholder:text-gray-700"
                      placeholder="Deskripsikan kendala teknis kendaraan Anda..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="md:col-span-2 group/btn relative overflow-hidden py-6 bg-blue-600 rounded-xl font-black text-white transition-all duration-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] disabled:opacity-50 mt-6"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-500 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500"></div>
                    <span className="relative z-10 flex items-center justify-center gap-3 uppercase tracking-[0.4em]">
                      {isLoading ? "Analyzing..." : "Confirm Deployment"}
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === FOOTER === */}
      <footer
        id="kontak"
        className="bg-[#050810] pt-20 pb-10 border-t border-white/5"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="md:col-span-2 flex flex-col justify-start">
              <span className="text-4xl font-black italic text-white uppercase mb-6 block tracking-tighter">
                AHS<span className="text-blue-500">93</span>
              </span>
              <div className="border-l-4 border-blue-600 pl-4">
                <p className="text-gray-300 font-bold text-lg leading-tight mb-2">
                  Presisi Tanpa Kompromi.
                </p>
                <p className="text-gray-500 max-w-sm font-medium leading-relaxed">
                  Solusi profesional untuk performa puncak{" "}
                  <span className="text-white">Mobil</span> &{" "}
                  <span className="text-blue-400">Motor</span> Anda. Didukung
                  mekanik ahli dan teknologi modern untuk hasil perawatan yang
                  transparan dan presisi.
                </p>
              </div>
            </div>

            <div className="flex flex-col">
              <h4 className="text-white font-black uppercase tracking-widest mb-6 italic border-l-4 border-gray-800 pl-3">
                Workshop
              </h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-blue-500 text-lg">📍</span>
                  <p className="text-gray-500 font-bold leading-relaxed">
                    Jl. Raya Otomotif No. 88,
                    <br />
                    Jakarta Selatan
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-blue-500 text-lg">📞</span>
                  <p className="text-gray-500 font-bold">0812-3456-7890</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col">
              <h4 className="text-white font-black uppercase tracking-widest mb-6 italic border-l-4 border-blue-600 pl-3">
                Jam Operasional
              </h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-blue-500 text-xl">🗓️</span>
                  <p className="text-gray-300 font-bold leading-relaxed">
                    <span className="text-blue-400 block text-xs uppercase tracking-wider">
                      Senin - Jumat
                    </span>
                    <span className="text-white">08:00 - 21:00</span>
                  </p>
                </div>

                <div className="flex items-center gap-3 opacity-80">
                  <span className="text-red-500 text-xl">😴</span>
                  <p className="text-gray-500 font-bold leading-relaxed">
                    <span className="text-red-400 block text-xs uppercase tracking-wider">
                      Sabtu - Minggu
                    </span>
                    <span className="bg-red-900/30 text-red-500 px-2 py-0.5 rounded border border-red-800/50 inline-block mt-1">
                      Tutup
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center text-gray-700 text-[10px] font-bold tracking-[0.5em] uppercase border-t border-white/5 pt-10">
            &copy; 2026 AHS93 Service System. All rights reserved.
          </div>
        </div>
      </footer>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .animate-pulse-slow { animation: pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        
        @keyframes pulse { 
          0%, 100% { opacity: 0.3; transform: scale(1); } 
          50% { opacity: 0.4; transform: scale(1.05); } 
        }
        
        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(1);
          cursor: pointer;
        }

        @keyframes drive {
          0% { transform: translateX(100vw); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateX(-100vw); opacity: 0; }
        }
        
        @keyframes pump {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-24px); }
        }
        
        .animate-fast-drive {
          animation: drive 6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        
        .animate-piston-pump {
          animation: pump 0.6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
