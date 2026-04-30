import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, LayoutGrid, ShieldCheck, Zap } from "lucide-react";

const Navbar = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Logic Perubahan Background saat Scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuData = [
    { name: "Home", path: "/" },
    {
      name: "Services",
      submenu: [
        { name: "Maintenance Reguler", path: "/services/maintenance" },
        { name: "Perbaikan Umum", path: "/services/repair" },
        { name: "Detailing & Coating", path: "/services/detailing" },
        { name: "Estimasi Biaya", path: "/services/pricing" },
      ],
    },
    {
      name: "About",
      submenu: [
        { name: "Visi & Misi", path: "/services/vision" },
        { name: "Tim Mekanik Kami", path: "/services/team" },
        { name: "Galeri Foto Bengkel", path: "/services/gallery" },
      ],
    },
    {
      name: "My Vehicle",
      submenu: [
        { name: "Tambah Kendaraan Baru", path: "/services/addvehicle" },
        { name: "Profil Kendaraan", path: "/services/profile" },
        { name: "Riwayat Servis", path: "/services/history" },
      ],
    },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <nav
      className={`fixed w-full top-0 left-0 z-[100] transition-all duration-500 ${
        isScrolled
          ? "bg-[#05070a]/80 backdrop-blur-xl border-b border-white/5 py-4 shadow-2xl"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        
        {/* LOGO SECTION - Sekarang lebih gahar */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute -inset-1 bg-blue-500 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
            <div className="relative bg-gradient-to-br from-blue-600 to-blue-400 p-2.5 rounded-xl shadow-lg transform group-hover:scale-110 transition-transform duration-500">
              <ShieldCheck className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-black text-2xl text-white italic tracking-tighter leading-none">
              AHS<span className="text-blue-500">93</span>
            </span>
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mt-1 leading-none">
              Autocare System
            </span>
          </div>
        </Link>

        {/* NAVIGATION LINKS */}
        <div className="hidden lg:flex items-center gap-2">
          {menuData.map((menu, index) => (
            <div
              key={index}
              className="relative"
              onMouseEnter={() => menu.submenu && setOpenDropdown(menu.name)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              {menu.path ? (
                <Link
                  to={menu.path}
                  className="px-4 py-2 text-[13px] font-bold text-gray-300 hover:text-white uppercase tracking-widest transition-all duration-300 flex items-center gap-2"
                >
                  {menu.name}
                  {location.pathname === menu.path && (
                    <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                  )}
                </Link>
              ) : (
                <button className="px-4 py-2 text-[13px] font-bold text-gray-300 hover:text-white uppercase tracking-widest transition-all duration-300 flex items-center gap-2">
                  {menu.name}
                  <ChevronDown 
                    size={14} 
                    className={`transition-transform duration-300 ${openDropdown === menu.name ? "rotate-180 text-blue-500" : ""}`} 
                  />
                </button>
              )}

              {/* DROPDOWN MENU - Elegan & Glassmorphism */}
              {menu.submenu && (
                <div
                  className={`absolute left-0 mt-2 w-64 bg-[#0a0c12]/95 backdrop-blur-2xl border border-white/5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-3 transition-all duration-300 origin-top ${
                    openDropdown === menu.name
                      ? "translate-y-0 opacity-100 visible scale-100"
                      : "translate-y-4 opacity-0 invisible scale-95"
                  }`}
                >
                  <div className="grid grid-cols-1 gap-1">
                    {menu.submenu.map((item, subIndex) => (
                      <Link
                        key={subIndex}
                        to={item.path}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all group/item"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 opacity-0 group-hover/item:opacity-100 transition-opacity"></div>
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA BUTTON */}
        <div className="flex items-center gap-4">
          <Link
            to="/#booking"
            className="relative group overflow-hidden bg-white text-black px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest transition-all hover:shadow-[0_0_25px_rgba(255,255,255,0.3)] active:scale-95"
          >
            <span className="relative z-10">Booking Now</span>
            <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;