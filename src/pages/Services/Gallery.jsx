import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import { Image as ImageIcon, Maximize2, Camera, X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  // State untuk Lightbox
  const [selectedImg, setSelectedImg] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(null);

  const galleryItems = [
    { id: 1, title: "Engine Tuning", category: "Performance", size: "md:col-span-2 md:row-span-2", img: "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?q=80&w=2000" },
    { id: 2, title: "Nano Coating", category: "Detailing", size: "md:col-span-1 md:row-span-1", img: "https://images.unsplash.com/photo-1601362840469-51e4d8d59085?q=80&w=2000" },
    { id: 3, title: "Brake System", category: "Repair", size: "md:col-span-1 md:row-span-1", img: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=2000" },
    { id: 4, title: "Dyno Test Room", category: "Testing", size: "md:col-span-1 md:row-span-2", img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2000" },
    { id: 5, title: "Workshop Area", category: "Interior", size: "md:col-span-1 md:row-span-1", img: "https://images.unsplash.com/photo-1530046339160-ce3e5b0c7a2f?q=80&w=2000" },
    { id: 6, title: "Final Check", category: "Quality Control", size: "md:col-span-1 md:row-span-1", img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2000" },
  ];

  // Fungsi Buka Lightbox
  const openLightbox = (item, index) => {
    setSelectedImg(item);
    setCurrentIndex(index);
    document.body.style.overflow = 'hidden'; // Stop scroll
  };

  // Fungsi Tutup Lightbox
  const closeLightbox = () => {
    setSelectedImg(null);
    document.body.style.overflow = 'auto';
  };

  // Shortcut Keyboard
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#05070a] font-sans text-gray-200">
      <Navbar />

      {/* --- HEADER --- */}
      <div className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-blue-500/5 border border-blue-500/20 mb-6">
                <Camera className="w-3 h-3 text-blue-500" />
                <span className="text-[10px] font-black text-blue-400 tracking-[0.4em] uppercase">Visual Archive</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-white italic uppercase tracking-tighter leading-[0.85]">
                WORKSHOP <br />
                <span className="text-blue-600">GALLERY</span>
              </h1>
            </div>
            <p className="text-gray-500 text-sm font-mono uppercase tracking-[0.2em] mb-4">
              Capture the precision / <br /> Est. 2026
            </p>
          </div>
        </div>
      </div>

      {/* --- GRID GALERI --- */}
      <div className="container mx-auto px-6 pb-40">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          {galleryItems.map((item, index) => (
            <div 
              key={item.id} 
              onClick={() => openLightbox(item, index)}
              className={`group relative rounded-[2.5rem] overflow-hidden border border-white/5 bg-[#0a0c12] transition-all duration-700 hover:border-blue-500/50 cursor-pointer ${item.size}`}
            >
              {/* Background Image */}
              <img 
                src={item.img} 
                alt={item.title} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out grayscale group-hover:grayscale-0 opacity-40 group-hover:opacity-100"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10 opacity-80"></div>
              
              {/* Hover Info */}
              <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.3em] mb-2 block opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                      {item.category}
                    </span>
                    <h3 className="text-2xl font-black text-white italic uppercase tracking-wide">
                      {item.title}
                    </h3>
                  </div>
                  
                  <div className="p-4 bg-blue-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0 shadow-[0_0_20px_rgba(37,99,235,0.4)]">
                    <Maximize2 className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>

              {/* Overlay Glass Effect */}
              <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>
      </div>

      {/* --- LIGHTBOX MODAL --- */}
      {selectedImg && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#05070a]/95 backdrop-blur-xl p-4 animate-in fade-in duration-300">
          {/* Close Button */}
          <button 
            onClick={closeLightbox}
            className="absolute top-10 right-10 p-4 bg-white/5 border border-white/10 rounded-full text-white hover:bg-red-600 hover:border-red-600 transition-all z-[110]"
          >
            <X size={24} />
          </button>

          {/* Modal Content */}
          <div className="relative max-w-6xl w-full flex flex-col items-center">
            <img 
              src={selectedImg.img} 
              alt={selectedImg.title} 
              className="w-full h-auto max-h-[75vh] object-contain rounded-3xl shadow-[0_0_50px_rgba(37,99,235,0.2)] animate-in zoom-in duration-500"
            />
            
            <div className="mt-10 text-center">
              <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.5em] mb-4 block">
                {selectedImg.category}
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter">
                {selectedImg.title}
              </h2>
              <div className="mt-6 flex items-center justify-center gap-2">
                <div className="h-1 w-12 bg-blue-600"></div>
                <div className="h-1 w-1 bg-white/20"></div>
                <div className="h-1 w-1 bg-white/20"></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}