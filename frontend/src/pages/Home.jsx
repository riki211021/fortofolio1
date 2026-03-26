import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import emailjs from "@emailjs/browser";



// ── Starfield canvas component ──────────────────────────────────────────────
function Starfield() {
  useEffect(() => {
    const canvas = document.getElementById("starfield");
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Create stars
    const STAR_COUNT = 120;
    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.2 + 0.2,
      alpha: Math.random(),
      speed: Math.random() * 0.004 + 0.002,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() > 0.75, // ~25% golden tint
    }));

    const draw = (t) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((s) => {
        const pulse = (Math.sin(t * s.speed + s.phase) + 1) / 2; // 0..1
        const a = 0.1 + pulse * 0.65;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold ? `rgba(212,175,55,${a * 0.9})` : `rgba(240,236,228,${a * 0.55})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };
    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas id="starfield" className="fixed inset-0 pointer-events-none z-0" />;
}

// ── Main component ───────────────────────────────────────────────────────────
export default function Home() {
  const texts = ["Web Developer", "IoT Enthusiast"];
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);
  const navigate = useNavigate();

  // Typewriter
  useEffect(() => {
    if (subIndex === texts[index].length + 1 && !isDeleting) {
      setTimeout(() => setIsDeleting(true), 1000);
      return;
    }
    if (subIndex === 0 && isDeleting) {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % texts.length);
      return;
    }
    const timeout = setTimeout(
      () => {
        setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
        setDisplayText(texts[index].substring(0, subIndex));
      },
      isDeleting ? 50 : 100,
    );
    return () => clearTimeout(timeout);
  }, [subIndex, index, isDeleting]);

  useEffect(() => {
    setCurrentImage(0);
  }, [selectedProject]);

  const projects = [
    {
      title: "Smart Irrigation IoT System",
      desc: "Sistem penyiraman otomatis berbasis IoT dengan monitoring real-time dan kontrol pompa.",
      tech: "Laravel, React, MySQL, ESP32",
      images: ["/img/project1.png", "/img/project2.png"],
      demo: "https://demo.com",
      video: "https://youtube.com",
    },
    {
      title: "Aplikasi Donor Darah",
      desc: "Sistem informasi donor darah untuk manajemen pendonor dan jadwal kegiatan.",
      tech: "Laravel, MySQL",
      images: ["/img/project1.png", "/img/project2.png"],
      demo: "",
      video: "",
    },
    {
      title: "Sistem Absensi Web + Lokasi",
      desc: "Aplikasi absensi berbasis geolocation dengan dashboard statistik.",
      tech: "Laravel, JavaScript",
      images: ["/img/project1.png", "/img/project2.png"],
      demo: "",
      video: "",
    },
  ];

  // ── Shared section label ──
  const SectionLabel = ({ children }) => <p className="text-[10px] tracking-[0.3em] uppercase text-[rgba(212,175,55,0.55)] mb-3 font-medium">{children}</p>;

  const SectionTitle = ({ children }) => <h2 className="text-3xl font-light tracking-widest text-[#f0ece4] mb-10">{children}</h2>;

  const Divider = () => <div className="w-12 h-px bg-[linear-gradient(90deg,transparent,rgba(212,175,55,0.7),transparent)] mx-auto mb-10" />;

  
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=DM+Sans:wght@300;400;500&display=swap');
        * { font-family: 'DM Sans', sans-serif; }
        .serif { font-family: 'Cormorant Garamond', serif; }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(28px); }
          to   { opacity:1; transform:translateY(0); }
        }
        .fade-up { animation: fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) both; }
        .fade-up-2 { animation: fadeUp 0.8s 0.15s cubic-bezier(0.22,1,0.36,1) both; }
        .fade-up-3 { animation: fadeUp 0.8s 0.3s cubic-bezier(0.22,1,0.36,1) both; }
        @keyframes shimmer {
          0%,100% { opacity:0.4; }
          50%      { opacity:1; }
        }
        .cursor-blink { animation: shimmer 1s ease-in-out infinite; }
      `}</style>

      <div className="min-h-screen bg-[#0a0a0a] text-[#f0ece4] relative overflow-x-hidden">
        <Starfield />

        {/* Ambient glow */}
        <div className="fixed w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.05)_0%,transparent_70%)] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0" />

        {/* ── HERO ── */}
        <section className="relative z-10 min-h-screen flex items-center">
          <div className="w-full px-6 md:px-20 grid md:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div className="text-center md:text-left">
              <p className="fade-up text-[10px] tracking-[0.35em] uppercase text-[rgba(212,175,55,0.6)] mb-5 font-medium">Portfolio · 2026</p>
              <h1 onClick={() => navigate("/login")} className="serif fade-up-2 text-5xl md:text-7xl font-light tracking-wide text-[#f0ece4] mb-4 cursor-pointer hover:text-[#d4af37] transition-colors duration-300">
                Riki Dwi
                <br />
                Harianto
              </h1>

              <p className="fade-up-3 text-base text-[#d4af37] mb-2 font-light tracking-widest">
                {displayText}
                <span className="cursor-blink ml-0.5 text-[#f0ece4]">|</span>
              </p>

              <p className="fade-up-3 max-w-md text-sm text-[rgba(240,236,228,0.45)] mb-8 leading-relaxed font-light">Membangun aplikasi web dan sistem IoT yang terintegrasi dan siap digunakan di dunia nyata.</p>

              <div className="fade-up-3 flex gap-4 justify-center md:justify-start">
                <button className="relative overflow-hidden border border-[rgba(212,175,55,0.5)] px-7 py-3 text-[11px] tracking-[0.25em] uppercase text-[#d4af37] hover:text-[#f0ece4] hover:border-[rgba(212,175,55,0.9)] transition-all duration-300 group rounded-sm">
                  <span className="absolute inset-0 bg-[rgba(212,175,55,0.1)] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                  <span className="relative z-10">Lihat Project</span>
                </button>
                <button className="border border-white/10 px-7 py-3 text-[11px] tracking-[0.25em] uppercase text-[rgba(240,236,228,0.5)] hover:border-white/25 hover:text-[#f0ece4] transition-all duration-300 rounded-sm">Download CV</button>
              </div>
            </div>

            {/* Photo */}
            <div className="flex justify-center md:justify-end">
              <div className="relative">
                {/* Glow ring */}
                <div
                  className="absolute inset-0 rounded-full 
      bg-[radial-gradient(circle,rgba(212,175,55,0.25)_0%,transparent_900%)] 
      scale-[1.4] blur-xl opacity-80 animate-pulse 
      pointer-events-none"
                />

                {/* Glow ring layer 2 (biar lebih hidup) */}
                <div
                  className="absolute inset-0 rounded-full 
      bg-[radial-gradient(circle,rgba(212,175,55,0.15)_0%,transparent_900%)] 
      scale-[1.6] blur-2xl opacity-60 animate-[pulse_3s_ease-in-out_infinite] 
      pointer-events-none"
                />

                <img
                  src="/img/riki.png"
                  alt="Riki Dwi"
                  className="relative z-10 w-56 h-56 md:w-72 md:h-72 object-cover rounded-full border border-[rgba(212,175,55,0.35)] shadow-[0_0_40px_rgba(212,175,55,0.08)] hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section className="relative z-10 py-24 border-t border-white/[0.04]">
          <div className="w-full px-6 md:px-20 text-center">
            <SectionLabel>About</SectionLabel>
            <SectionTitle>About Me</SectionTitle>
            <Divider />
            <p className="text-sm text-[rgba(240,236,228,0.45)] leading-loose max-w-2xl mx-auto font-light">
              Saya adalah mahasiswa Teknik Informatika semester akhir yang memiliki minat dalam pengembangan web dan Internet of Things (IoT). Saya terbiasa membangun aplikasi fullstack menggunakan Laravel, React.js, dan MySQL, serta
              mengembangkan sistem IoT yang terintegrasi dengan dashboard berbasis web untuk monitoring dan kontrol secara real-time.
            </p>
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section className="relative z-10 py-24 border-t border-white/[0.04]">
          <div className="w-full px-6 md:px-20">
            <div className="text-center mb-14">
              <SectionLabel>Expertise</SectionLabel>
              <SectionTitle>Skills</SectionTitle>
              <Divider />
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: "💻",
                  title: "Web Development",
                  items: ["Laravel", "React.js", "REST API", "MySQL"],
                },
                {
                  icon: "⚙️",
                  title: "IoT",
                  items: ["ESP32 / Arduino / ESP8266", "Soil Moisture Sensor", "Integrasi API ke Web"],
                },
                {
                  icon: "🛠",
                  title: "Tools",
                  items: ["Git & GitHub", "Postman", "cPanel / Hosting"],
                },
              ].map((cat, i) => (
                <div key={i} className="bg-white/[0.025] border border-white/[0.07] rounded-sm px-8 py-8 hover:border-[rgba(212,175,55,0.25)] transition-colors duration-300">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[rgba(212,175,55,0.55)] mb-1 font-medium">
                    {cat.icon} &nbsp;{cat.title}
                  </p>
                  <div className="w-6 h-px bg-[rgba(212,175,55,0.4)] mb-5" />
                  <ul className="space-y-2.5">
                    {cat.items.map((item, j) => (
                      <li key={j} className="text-sm text-[rgba(240,236,228,0.5)] font-light flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-[rgba(212,175,55,0.5)] inline-block flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CERTIFICATIONS CTA ── */}
        <section className="relative z-10 py-20 border-t border-white/[0.04]">
          <div className="w-full px-6 md:px-20 text-center">
            <SectionLabel>Achievements</SectionLabel>
            <SectionTitle>Certifications</SectionTitle>
            <Divider />

            <p className="text-sm text-[rgba(240,236,228,0.4)] mb-8 max-w-md mx-auto font-light">Beberapa sertifikasi yang telah saya peroleh selama perjalanan belajar dan pengembangan skill.</p>

            <button
              onClick={() => navigate("/certifications")}
              className="relative overflow-hidden border border-[rgba(212,175,55,0.5)] px-8 py-3 text-[11px] tracking-[0.3em] uppercase text-[#d4af37] hover:text-[#f0ece4] transition-all duration-300 group rounded-sm"
            >
              <span className="absolute inset-0 bg-[rgba(212,175,55,0.1)] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
              <span className="relative z-10">View Certificates</span>
            </button>
          </div>
        </section>

        {/* ── PROJECTS ── */}
        <section className="relative z-10 py-24 border-t border-white/[0.04]">
          <div className="w-full px-6 md:px-20">
            <div className="text-center mb-14">
              <SectionLabel>Work</SectionLabel>
              <SectionTitle>Projects</SectionTitle>
              <Divider />
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {projects.map((project, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedProject(project)}
                  className="group bg-white/[0.025] border border-white/[0.07] rounded-sm px-8 py-8 cursor-pointer hover:border-[rgba(212,175,55,0.3)] hover:-translate-y-1 transition-all duration-300"
                >
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[rgba(212,175,55,0.5)] mb-3 font-medium">Project {String(i + 1).padStart(2, "0")}</p>
                  <h3 className="serif text-xl font-light text-[#f0ece4] mb-3 group-hover:text-[#d4af37] transition-colors duration-300">{project.title}</h3>
                  <p className="text-sm text-[rgba(240,236,228,0.4)] mb-4 leading-relaxed font-light">{project.desc}</p>
                  <p className="text-[11px] tracking-[0.1em] text-[rgba(212,175,55,0.4)]">{project.tech}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROJECT MODAL ── */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 px-4">
            <div className="bg-[#0f0f0f] border border-[rgba(212,175,55,0.15)] max-w-2xl w-full rounded-sm p-8 relative">
              {/* Top accent */}
              <div className="absolute top-0 left-[10%] right-[10%] h-px bg-[linear-gradient(90deg,transparent,rgba(212,175,55,0.6),transparent)]" />

              <button onClick={() => setSelectedProject(null)} className="absolute top-4 right-4 text-[rgba(240,236,228,0.3)] hover:text-[#d4af37] transition-colors text-sm tracking-widest">
                ✕
              </button>

              <p className="text-[10px] tracking-[0.25em] uppercase text-[rgba(212,175,55,0.5)] mb-2 font-medium">Project Detail</p>
              <h2 className="serif text-2xl font-light text-[#f0ece4] mb-6">{selectedProject.title}</h2>

              {/* Image carousel */}
              <div className="relative mb-2">
                <img src={selectedProject.images[currentImage]} className="w-full h-56 object-contain rounded-sm bg-white/[0.03] border border-white/[0.06]" />
                <button
                  onClick={() => setCurrentImage((p) => (p === 0 ? selectedProject.images.length - 1 : p - 1))}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 border border-white/10 px-3 py-1.5 text-xs text-[rgba(240,236,228,0.6)] hover:text-[#d4af37] transition-colors"
                >
                  ◀
                </button>
                <button
                  onClick={() => setCurrentImage((p) => (p === selectedProject.images.length - 1 ? 0 : p + 1))}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 border border-white/10 px-3 py-1.5 text-xs text-[rgba(240,236,228,0.6)] hover:text-[#d4af37] transition-colors"
                >
                  ▶
                </button>
              </div>

              {/* Dots */}
              <div className="flex justify-center gap-2 mb-5">
                {selectedProject.images.map((_, i) => (
                  <button key={i} onClick={() => setCurrentImage(i)} className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${i === currentImage ? "bg-[#d4af37]" : "bg-white/20"}`} />
                ))}
              </div>

              <p className="text-sm text-[rgba(240,236,228,0.5)] mb-3 font-light leading-relaxed">{selectedProject.desc}</p>
              <p className="text-[11px] tracking-[0.1em] text-[rgba(212,175,55,0.45)] mb-6">{selectedProject.tech}</p>

              <div className="flex gap-3">
                {selectedProject.demo && (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="relative overflow-hidden border border-[rgba(212,175,55,0.5)] px-5 py-2.5 text-[11px] tracking-[0.2em] uppercase text-[#d4af37] hover:text-[#f0ece4] transition-colors duration-300 group rounded-sm"
                  >
                    <span className="absolute inset-0 bg-[rgba(212,175,55,0.1)] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                    <span className="relative z-10">Link Project</span>
                  </a>
                )}
                {selectedProject.video && (
                  <a
                    href={selectedProject.video}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-white/10 px-5 py-2.5 text-[11px] tracking-[0.2em] uppercase text-[rgba(240,236,228,0.45)] hover:border-white/25 hover:text-[#f0ece4] transition-all duration-300 rounded-sm"
                  >
                    Video Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── EXPERIENCE ── */}
        <section className="relative z-10 py-24 border-t border-white/[0.04]">
          <div className="w-full px-6 md:px-20 text-center">
            <SectionLabel>Journey</SectionLabel>
            <SectionTitle>Experience</SectionTitle>
            <Divider />
            <p className="text-sm text-[rgba(240,236,228,0.45)] max-w-xl mx-auto font-light leading-loose">
              Mengembangkan sistem IoT penyiraman otomatis berbasis sensor dan dashboard web sebagai proyek skripsi dengan fokus pada monitoring real-time dan efisiensi penggunaan air.
            </p>
          </div>
        </section>

        {/* ── EDUCATION ── */}
        <section className="relative z-10 py-24 border-t border-white/[0.04]">
          <div className="w-full px-6 md:px-20 text-center">
            <SectionLabel>Background</SectionLabel>
            <SectionTitle>Education</SectionTitle>
            <Divider />
            <p className="text-sm text-[rgba(240,236,228,0.45)] font-light tracking-widest">SMK - Teknik Jaringan & Komputer</p>
            <p className="text-sm text-[rgba(240,236,228,0.45)] font-light tracking-widest">Teknik Informatika — Semester Akhir</p>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section className="relative z-10 py-24 border-t border-white/[0.04]">
          <div className="w-full px-6 md:px-20">
            <SectionLabel>Get In Touch</SectionLabel>
            <SectionTitle>Contact</SectionTitle>
            <Divider />

            <div className="grid md:grid-cols-2 gap-12 mt-12 items-start">
              {/* KIRI — INFO */}
              <div className="text-left space-y-4 text-sm text-[rgba(240,236,228,0.5)] font-light tracking-wide">
                {[
                  { label: "Email", value: "mailto:ricky2002159@gmail.com" },
                  { label: "GitHub", value: "https://github.com/riki211021" },
                  { label: "LinkedIn", value: "https://linkedin.com/in/riki-dwi-harianto" },
                  { label: "TikTok", value: "https://tiktok.com/@rdh.project" },
                  { label: "Instagram", value: "https://instagram.com/_rkdwhrnt03" },
                ].map(({ label, value }) => (
                  <p key={label}>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[rgba(212,175,55,0.45)] mb-1">{label}</span>

                    <a href={value} target="_blank" rel="noopener noreferrer" className="hover:text-[#d4af37] transition-colors duration-300">
                      {value.replace("mailto:", "")}
                    </a>
                  </p>
                ))}
              </div>
              {/* KANAN — FORM */}
              <form className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-white/[0.03] border border-white/[0.08] px-4 py-3 text-sm text-[#f0ece4] placeholder:text-white/20 outline-none focus:border-[rgba(212,175,55,0.5)] focus:bg-[rgba(212,175,55,0.05)] transition"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full bg-white/[0.03] border border-white/[0.08] px-4 py-3 text-sm text-[#f0ece4] placeholder:text-white/20 outline-none focus:border-[rgba(212,175,55,0.5)] focus:bg-[rgba(212,175,55,0.05)] transition"
                />

                <textarea
                  rows="5"
                  placeholder="Your Message..."
                  className="w-full bg-white/[0.03] border border-white/[0.08] px-4 py-3 text-sm text-[#f0ece4] placeholder:text-white/20 outline-none focus:border-[rgba(212,175,55,0.5)] focus:bg-[rgba(212,175,55,0.05)] transition resize-none"
                ></textarea>

                <button
                  type="submit"
                  className="relative mt-2 py-3 border border-[rgba(212,175,55,0.5)] text-[11px] tracking-[0.3em] uppercase text-[#d4af37] hover:text-white hover:border-[rgba(212,175,55,0.8)] transition group overflow-hidden"
                >
                  <span className="absolute inset-0 bg-[rgba(212,175,55,0.1)] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                  <span className="relative z-10">Send Message</span>
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Footer */}
        <div className="relative z-10 border-t border-white/[0.04] py-6 text-center">
          <p className="text-[12px] tracking-[0.2em] uppercase text-[rgba(255,255,255,0.15)]">✦ &nbsp; Riki Dwi Harianto &nbsp; ✦</p>
        </div>
      </div>
    </>
  );
}
