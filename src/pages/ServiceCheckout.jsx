import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "../api/axios";
import Navbar from "../components/Navbar";
import { CheckCircle2, ArrowLeft, RefreshCw, Send } from "lucide-react";

export default function ServiceCheckout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedPackage } = location.state || {};

  // Helper function to map package titles to numeric prices
  const getPackagePrice = (title) => {
    switch (title) {
      case "Silver Package":
        return 250000;
      case "Gold Package":
        return 575000;
      case "Race Performance":
        return 0; // Custom pricing
      default:
        return 250000;
    }
  };

  // STATE FORM: Tetap lengkap sesuai struktur asli Tuan
  const [formData, setFormData] = useState({
    nama_pemilik: "",
    wa_number: "",
    jenis_kendaraan: "Mobil",
    model: "",
    nopol: "",
    status: "MENUNGGU",
    tanggal_booking: "",
    keluhan: "",
    type: "Maintenance",
    service_package: "",
    harga: 0,
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!selectedPackage) {
      navigate("/maintenance");
      return;
    }

    // Set form data when package selected
    setFormData((prev) => ({
      ...prev,
      model: selectedPackage.title,
      service_package: selectedPackage.title,
      harga: getPackagePrice(selectedPackage.title),
    }));
  }, [selectedPackage, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const payload = {
      nama_pemilik: formData.nama_pemilik,
      wa_number: formData.wa_number,
      jenis_kendaraan: formData.jenis_kendaraan,
      model: formData.model,
      nopol: formData.nopol.toUpperCase().trim(),
      status: "MENUNGGU", // Wajib agar masuk Antrean Admin
      tanggal_booking: formData.tanggal_booking,
      keluhan: formData.keluhan || "-",
      type: formData.type,
      harga: parseInt(formData.harga) || 0,
      service_package: formData.service_package
    };

    try {
      // PERHATIKAN BARIS INI: Pastikan endpoint sesuai dengan Admin Tuan
      const response = await axios.post("/services", payload);

      if (response.status === 200 || response.status === 201 || response.data.success) {
        alert(
          `✅ PROTOKOL BERHASIL!\nData pemesanan ${payload.nopol} sudah terkirim ke antrean Admin.`
        );
        // SAYA HAPUS NAVIGATE-NYA DI SINI
        // Sekarang setelah klik OK di alert, layar Tuan akan TETAP DI TEMPAT.
        
        // Opsional: Kosongkan form setelah berhasil dikirim agar bisa input data baru
        setFormData(prev => ({
          ...prev,
          nama_pemilik: "",
          wa_number: "",
          nopol: "",
          tanggal_booking: "",
          keluhan: ""
        }));
      }
    } catch (error) {
      console.error("DEBUG ERROR AHS93:", error.response?.data);
      const errorMsg = error.response?.data?.message || "Cek koneksi database atau field yang kosong.";
      alert(`❌ GAGAL MENGIRIM DATA: ${errorMsg}`);
    } finally {
      setIsLoading(false);
    }
  };

  if (!selectedPackage) return null;

  return (
    <div className="min-h-screen bg-[#05070a] text-gray-200 font-sans pb-20">
      <Navbar />

      <div className="container mx-auto px-6 pt-32">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition-all mb-8 group"
        >
          <ArrowLeft
            size={18}
            className="group-hover:-translate-x-1 transition-transform"
          />
          <span className="text-xs font-black uppercase tracking-widest">
            Ganti Paket
          </span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* RINGKASAN PAKET */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gradient-to-br from-blue-600/20 to-transparent border border-blue-500/30 p-8 rounded-[2.5rem] backdrop-blur-md sticky top-32">
              <div className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4 text-[10px] font-black text-blue-400 uppercase tracking-widest">
                System Deployment
              </div>
              <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter mb-2 leading-none">
                {selectedPackage.title}
              </h1>
              <p className="text-2xl font-mono text-blue-500 font-bold mb-8 italic">
                {selectedPackage.price}
              </p>

              <div className="space-y-4 mb-8">
                {selectedPackage.features.map((feat, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-blue-500" />
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FORM INPUT */}
          <div className="lg:col-span-7">
            <div className="bg-[#0a0c12] border border-white/5 p-8 md:p-12 rounded-[3rem] shadow-3xl">
              <h2 className="text-2xl font-black text-white italic uppercase mb-8 tracking-tight">
                IDENTITAS <span className="text-blue-500">KEDATANGAN</span>
              </h2>

              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-1">
                    Owner Name
                  </label>
                  <input
                    name="nama_pemilik"
                    value={formData.nama_pemilik}
                    onChange={handleChange}
                    required
                    className="w-full bg-black border border-white/10 p-4 rounded-xl text-sm font-bold focus:border-blue-500 outline-none"
                    placeholder="Nama Lengkap"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-1">
                    WhatsApp
                  </label>
                  <input
                    name="wa_number"
                    value={formData.wa_number}
                    onChange={handleChange}
                    required
                    className="w-full bg-black border border-white/10 p-4 rounded-xl text-sm font-bold focus:border-blue-500 outline-none"
                    placeholder="08xxxxxxxx"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-1">
                    Vehicle Category
                  </label>
                  <select
                    name="jenis_kendaraan"
                    value={formData.jenis_kendaraan}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 p-4 rounded-xl text-sm font-bold focus:border-blue-500 outline-none appearance-none cursor-pointer"
                  >
                    <option value="Mobil">MOBIL (CAR)</option>
                    <option value="Motor">MOTOR (BIKE)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-1">
                    Vehicle Model
                  </label>
                  <input
                    name="model"
                    value={formData.model}
                    onChange={handleChange}
                    required
                    className="w-full bg-black border border-white/10 p-4 rounded-xl text-sm font-bold focus:border-blue-500 outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-1">
                    License Plate
                  </label>
                  <input
                    name="nopol"
                    value={formData.nopol}
                    onChange={handleChange}
                    required
                    className="w-full bg-black border border-white/10 p-4 rounded-xl text-sm font-black focus:border-blue-500 outline-none uppercase font-mono text-blue-400"
                    placeholder="F 93 AIR"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-1">
                    Arrival Date
                  </label>
                  <input
                    type="date"
                    name="tanggal_booking"
                    value={formData.tanggal_booking}
                    onChange={handleChange}
                    required
                    className="w-full bg-black border border-white/10 p-4 rounded-xl text-sm font-bold focus:border-blue-500 outline-none [color-scheme:dark]"
                  />
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-1">
                    Notes
                  </label>
                  <textarea
                    name="keluhan"
                    value={formData.keluhan}
                    onChange={handleChange}
                    rows="3"
                    className="w-full bg-black border border-white/10 p-4 rounded-xl text-sm font-bold focus:border-blue-500 outline-none resize-none"
                    placeholder="Catatan untuk mekanik..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="md:col-span-2 py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black uppercase tracking-[0.3em] text-xs transition-all shadow-[0_10px_40px_rgba(37,99,235,0.3)] flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50"
                >
                  {isLoading ? (
                    <RefreshCw size={18} className="animate-spin" />
                  ) : (
                    <Send size={18} />
                  )}
                  {isLoading
                    ? "EXECUTING PROTOCOL..."
                    : "CONFIRM & DEPLOY ORDER"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}