import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Eye,
  Settings,
  CheckCircle,
  Trash2,
  RefreshCw,
  Search,
  Layers,
  User,
  Clock,
  Hash,
  AlertCircle,
  Info,
} from "lucide-react";

const Cars = () => {
  const [dataList, setDataList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isUpdating, setIsUpdating] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("antrean");

  const SERVICE_API = "http://localhost:8000/api/services";
  const BOOKING_API = "http://localhost:8000/api/bookings";

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const [resServices, resBookings] = await Promise.all([
        axios.get(SERVICE_API),
        axios.get(BOOKING_API),
      ]);

      const services = resServices.data.map((item) => ({
        ...item,
        source: "SERVICE",
      }));
      const bookings = resBookings.data.map((item) => ({
        ...item,
        source: "BOOKING",
      }));

      setDataList([...services, ...bookings].sort((a, b) => b.id - a.id));
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (item, newStatus) => {
    const confirmBox = window.confirm(
      `PROTOKOL: Pindahkan unit ke status ${newStatus.toUpperCase()}?`,
    );
    if (!confirmBox) return;

    try {
      setIsUpdating(item.id);
      const normalizedStatus = newStatus.toUpperCase();
      let res;

      if (item.source === "SERVICE") {
        if (normalizedStatus === "SELESAI") {
          res = await axios.put(`${SERVICE_API}/${item.id}/complete`);
        } else {
          res = await axios.post(`${SERVICE_API}/${item.id}`, {
            status: normalizedStatus,
          });
        }
      } else {
        res = await axios.put(`${BOOKING_API}/${item.id}`, {
          status: normalizedStatus,
        });
      }

      if (res.data.success) {
        await fetchAllData();
      }
    } catch (err) {
      alert("Gagal memperbarui status unit.");
    } finally {
      setIsUpdating(null);
    }
  };

  const deleteItem = async (item) => {
    if (!window.confirm("PERINGATAN: Hapus data secara permanen?")) return;
    const baseUrl = item.source === "SERVICE" ? SERVICE_API : BOOKING_API;
    try {
      await axios.delete(`${baseUrl}/${item.id}`);
      setDataList(
        dataList.filter((i) => !(i.id === item.id && i.source === item.source)),
      );
    } catch (err) {
      alert("Gagal menghapus data.");
    }
  };

  const filteredData = dataList.filter((item) => {
    const status = item.status ? item.status.toUpperCase() : "MENUNGGU";
    const isFinished = status === "SELESAI";
    const matchesTab = activeTab === "antrean" ? !isFinished : isFinished;
    const search = searchTerm.toLowerCase();
    return (
      matchesTab &&
      (item.nama_pemilik?.toLowerCase().includes(search) ||
        item.nopol?.toLowerCase().includes(search))
    );
  });

  return (
    <div className="p-8 bg-[#05070a] min-h-screen text-gray-200 font-sans">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-blue-600/20 border border-blue-500/50 rounded-2xl shadow-[0_0_20px_rgba(37,99,235,0.2)]">
            <Layers className="text-blue-500" size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-black italic uppercase tracking-tighter text-white">
              Workshop <span className="text-blue-500">Terminal</span>
            </h1>
            <p className="text-[10px] text-gray-500 font-bold tracking-[0.4em] uppercase">
              Unified Service Management
            </p>
          </div>
        </div>

        <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/10 backdrop-blur-md">
          <button
            onClick={() => setActiveTab("antrean")}
            className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === "antrean" ? "bg-blue-600 text-white shadow-lg" : "text-gray-500 hover:text-gray-300"}`}
          >
            Live Queue
          </button>
          <button
            onClick={() => setActiveTab("riwayat")}
            className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === "riwayat" ? "bg-blue-600 text-white shadow-lg" : "text-gray-500 hover:text-gray-300"}`}
          >
            Archive History
          </button>
        </div>
      </div>

      {/* SEARCH & ACTIONS */}
      <div className="flex gap-4 mb-8">
        <div className="relative flex-1">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            size={20}
          />
          <input
            type="text"
            placeholder="Search by Identity or Plate Number (Nopol)..."
            className="w-full pl-14 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-blue-500 outline-none transition-all text-sm shadow-inner"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button
          onClick={fetchAllData}
          className="p-4 bg-white/5 border border-white/10 rounded-2xl text-blue-500 hover:bg-blue-600 hover:text-white transition-all shadow-lg active:scale-95"
        >
          <RefreshCw size={24} className={loading ? "animate-spin" : ""} />
        </button>
      </div>

      {/* DATA TABLE */}
      <div className="bg-[#0a0c12]/80 backdrop-blur-xl border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/5 border-b border-white/5 text-[10px] uppercase font-black text-gray-500 tracking-widest">
              <th className="p-6 text-center w-24">Source</th>
              <th className="p-6">Subject Identity</th>
              <th className="p-6">Unit Specification</th>
              <th className="p-6">Protocol Status</th>
              <th className="p-6 text-center">Operation Control</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredData.length > 0 ? (
              filteredData.map((item) => {
                const status = item.status?.toUpperCase() || "MENUNGGU";
                return (
                  <tr
                    key={`${item.source}-${item.id}`}
                    className="group hover:bg-white/[0.03] transition-all"
                  >
                    <td className="p-6 text-center">
                      <span
                        className={`text-[8px] px-2 py-1 rounded-md font-black border ${item.source === "SERVICE" ? "bg-blue-500/10 border-blue-500/30 text-blue-500" : "bg-purple-500/10 border-purple-500/30 text-purple-500"}`}
                      >
                        {item.source}
                      </span>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                          <User size={18} className="text-gray-400" />
                        </div>
                        <span className="font-black text-white italic uppercase tracking-tight">
                          {item.nama_pemilik}
                        </span>
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="text-xs font-bold text-gray-400 mb-1">
                        {item.model || item.jenis_servis || "General"}
                      </div>
                      <div className="inline-flex items-center gap-2 bg-black px-2 py-1 rounded border border-white/10 text-[10px] font-mono font-black text-blue-400 tracking-tighter">
                        <Hash size={10} /> {item.nopol}
                      </div>
                    </td>
                    <td className="p-6">
                      <span
                        className={`text-[9px] px-4 py-1.5 rounded-full font-black border shadow-sm ${
                          status === "SELESAI"
                            ? "bg-green-500/10 border-green-500/30 text-green-500"
                            : status === "DIKERJAKAN"
                              ? "bg-blue-500/10 border-blue-500/30 text-blue-500"
                              : "bg-orange-500/10 border-orange-500/30 text-orange-500"
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                    <td className="p-6">
                      <div className="flex justify-center gap-3">
                        {/* VIEW BUTTON */}
                        <button
                          onClick={() => setSelectedItem(item)}
                          className="p-3 bg-white/5 text-gray-400 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-md group/btn"
                          title="View Details"
                        >
                          <Eye size={18} />
                        </button>

                        {activeTab === "antrean" && (
                          <>
                            {/* PROGRESS BUTTON (SETTING) */}
                            <button
                              onClick={() =>
                                handleUpdateStatus(item, "DIKERJAKAN")
                              }
                              disabled={
                                status !== "MENUNGGU" || isUpdating === item.id
                              }
                              className={`p-3 rounded-xl border transition-all shadow-md ${
                                status === "MENUNGGU"
                                  ? "bg-amber-500/10 border-amber-500/30 text-amber-500 hover:bg-amber-500 hover:text-white"
                                  : "opacity-20 cursor-not-allowed border-white/5 text-gray-600"
                              }`}
                              title="Start Progress"
                            >
                              <Settings
                                size={18}
                                className={
                                  isUpdating === item.id ? "animate-spin" : ""
                                }
                              />
                            </button>

                            {/* FINISH BUTTON (CHECK) */}
                            <button
                              onClick={() =>
                                handleUpdateStatus(item, "SELESAI")
                              }
                              disabled={
                                status !== "DIKERJAKAN" ||
                                isUpdating === item.id
                              }
                              className={`p-3 rounded-xl border transition-all shadow-md ${
                                status === "DIKERJAKAN"
                                  ? "bg-green-500/10 border-green-500/30 text-green-500 hover:bg-green-500 hover:text-white"
                                  : "opacity-20 cursor-not-allowed border-white/5 text-gray-600"
                              }`}
                              title="Complete Service"
                            >
                              <CheckCircle size={18} />
                            </button>
                          </>
                        )}

                        {/* DELETE BUTTON */}
                        <button
                          onClick={() => deleteItem(item)}
                          className="p-3 text-gray-600 hover:text-red-500 transition-all"
                          title="Delete Entry"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="5" className="p-32 text-center">
                  <div className="flex flex-col items-center opacity-20">
                    <AlertCircle size={64} className="mb-4" />
                    <p className="text-xs font-black uppercase tracking-[0.5em]">
                      No Terminal Data Detected
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* DETAIL MODAL (PRO UX) */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center z-[100] p-6 animate-in fade-in duration-300">
          <div className="bg-[#0a0c12] border border-white/10 rounded-[3rem] w-full max-w-lg overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <div
              className={`h-2 w-full ${selectedItem.source === "SERVICE" ? "bg-blue-600" : "bg-purple-600"}`}
            ></div>
            <div className="p-12">
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter">
                  Diagnostic <span className="text-blue-500">Summary</span>
                </h2>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="p-2 hover:bg-white/5 rounded-full text-gray-500 transition-all"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                  <p className="text-[8px] text-gray-500 font-black uppercase tracking-widest mb-1">
                    Owner Identity
                  </p>
                  <p className="text-2xl font-black text-white uppercase italic">
                    {selectedItem.nama_pemilik}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                    <p className="text-[8px] text-gray-500 font-black uppercase tracking-widest mb-1">
                      Plate / Nopol
                    </p>
                    <p className="text-lg font-mono font-black text-blue-400">
                      {selectedItem.nopol}
                    </p>
                  </div>
                  <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                    <p className="text-[8px] text-gray-500 font-black uppercase tracking-widest mb-1">
                      Communication
                    </p>
                    <p className="text-sm font-bold text-white">
                      {selectedItem.wa_number || "N/A"}
                    </p>
                  </div>
                </div>

                <div className="bg-[#05070a] p-8 rounded-[2rem] border border-white/5">
                  <div className="flex items-center gap-2 mb-3 text-blue-500">
                    <Info size={14} />
                    <p className="text-[8px] font-black uppercase tracking-widest">
                      Technical Notes / Complaints
                    </p>
                  </div>
                  <p className="text-sm italic text-gray-400 leading-relaxed">
                    "
                    {selectedItem.keluhan ||
                      "No specific technical complaints reported for this unit. Standard protocol applies."}
                    "
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedItem(null)}
                className="w-full mt-10 bg-blue-600 py-5 rounded-2xl text-[10px] font-black text-white uppercase tracking-[0.5em] hover:bg-blue-500 transition-all shadow-xl active:scale-95"
              >
                Close Diagnostic
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cars;
