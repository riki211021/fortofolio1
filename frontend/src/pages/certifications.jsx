import React from "react";
import { useNavigate } from "react-router-dom";

export default function Certifications() {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = React.useState(null);
  const certificates = ["/img/ser1.jpg", "/img/ser1.jpg", "/img/ser1.jpg"];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f0ece4] px-6 md:px-20 py-20">
      <h1 className="text-3xl mb-10 text-center tracking-widest">Certifications</h1>
      <button
        onClick={() => navigate("/")}
        className="absolute top-4 left-4 px-3 py-1 border border-[rgba(212,175,55,0.3)] text-[10px] tracking-[0.2em] uppercase text-[rgba(212,175,55,0.6)] hover:text-[#f0ece4] hover:border-[rgba(212,175,55,0.7)] transition"
      >
        ←
      </button>
      <div className="grid md:grid-cols-3 gap-6">
        {certificates.map((img, i) => (
          <div key={i} className="border border-white/[0.08] bg-white/[0.03] p-2 hover:border-[rgba(212,175,55,0.4)] transition">
            <img src={img} onClick={() => setSelectedImage(img)} className="w-full h-60 object-contain cursor-pointer hover:scale-105 transition duration-300" alt="certificate" />

            {selectedImage && (
              <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 px-4" onClick={() => setSelectedImage(null)}>
                <img src={selectedImage} className="max-w-full max-h-full object-contain rounded-sm shadow-lg" alt="fullscreen" />

                {/* tombol close */}
                <button onClick={() => setSelectedImage(null)} className="absolute top-6 right-6 text-white/70 hover:text-[#d4af37] text-xl">
                  ✕
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
