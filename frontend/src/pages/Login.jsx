import { useState } from "react";
import api from "../services/api";
import ReCAPTCHA from "react-google-recaptcha";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!captcha) {
      alert("Silakan verifikasi captcha dulu!");
      return;
    }

    setLoading(true);

    try {
      const res = await api.post("/login", {
        email,
        password,
        captcha,
      });

      localStorage.setItem("token", res.data.token);
      window.location.href = "/dashboard";
    } catch (err) {
      alert("Login gagal ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] font-sans relative overflow-hidden">
      {/* Ambient glow */}
      <div className="fixed w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.06)_0%,transparent_70%)] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0" />

      {/* Card */}
      <div className="relative z-10 w-[500px] px-11 pt-14 pb-11 bg-white/[0.025] border border-[rgba(212,175,55,0.15)] rounded-sm backdrop-blur-xl animate-[fadeUp_0.7s_cubic-bezier(0.22,1,0.36,1)_both]">
        <button
          onClick={() => navigate("/")}
          className="absolute top-4 left-4 px-3 py-1 border border-[rgba(212,175,55,0.3)] text-[10px] tracking-[0.2em] uppercase text-[rgba(212,175,55,0.6)] hover:text-[#f0ece4] hover:border-[rgba(212,175,55,0.7)] transition"
        >
          ← 
        </button>
        {/* Top accent line */}
        <div className="absolute top-0 left-[10%] right-[10%] h-px bg-[linear-gradient(90deg,transparent,rgba(212,175,55,0.7),transparent)]" />

        {/* Brand */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[rgba(212,175,55,0.5)] text-[#d4af37] text-lg mb-4 font-serif">✦</div>
          <h2 className="font-serif text-[28px] font-light tracking-[0.08em] text-[#f0ece4] m-0 mb-1">Welcome Back</h2>
          <p className="text-[11px] font-normal text-[rgba(212,175,55,0.6)] tracking-[0.25em] uppercase m-0">Developer Portfolio</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          {/* Email */}
          <div className="relative group">
            <label className="block text-[10px] font-medium tracking-[0.2em] uppercase text-[rgba(240,236,228,0.4)] mb-2">Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full box-border bg-white/[0.04] border border-white/[0.08] rounded-sm px-4 py-[13px] font-sans text-sm font-light text-[#f0ece4] placeholder:text-[rgba(240,236,228,0.2)] outline-none focus:border-[rgba(212,175,55,0.45)] focus:bg-[rgba(212,175,55,0.04)] transition-all duration-[250ms] tracking-[0.02em]"
              onChange={(e) => setEmail(e.target.value)}
            />
            {/* Bottom line accent */}
            <span className="absolute bottom-0 left-1/2 right-1/2 h-px bg-[#d4af37] transition-all duration-300 group-focus-within:left-0 group-focus-within:right-0" />
          </div>

          {/* Password */}
          <div className="relative group">
            <label className="block text-[10px] font-medium tracking-[0.2em] uppercase text-[rgba(240,236,228,0.4)] mb-2">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full box-border bg-white/[0.04] border border-white/[0.08] rounded-sm px-4 py-[13px] font-sans text-sm font-light text-[#f0ece4] placeholder:text-[rgba(240,236,228,0.2)] outline-none focus:border-[rgba(212,175,55,0.45)] focus:bg-[rgba(212,175,55,0.04)] transition-all duration-[250ms] tracking-[0.02em]"
              onChange={(e) => setPassword(e.target.value)}
            />
            {/* Bottom line accent */}
            <span className="absolute bottom-0 left-1/2 right-1/2 h-px bg-[#d4af37] transition-all duration-300 group-focus-within:left-0 group-focus-within:right-0" />
          </div>

          {/* CAPTCHA */}
          <div className="flex justify-center [filter:invert(1)_hue-rotate(180deg)_brightness(0.85)] opacity-85">
            <ReCAPTCHA sitekey="6Le9LZYsAAAAAFkRTAixRvmoW10u6utVj9wjVhHc" onChange={(value) => setCaptcha(value)} />
          </div>

          {/* Button */}
          <button
            className="relative w-full py-[14px] mt-1 bg-transparent border border-[rgba(212,175,55,0.5)] rounded-sm text-[11px] font-medium tracking-[0.3em] uppercase text-[#d4af37] cursor-pointer overflow-hidden transition-colors duration-300 hover:border-[rgba(212,175,55,0.8)] hover:text-[#f0ece4] disabled:opacity-45 disabled:cursor-not-allowed group"
            disabled={loading}
          >
            {/* Sweep fill on hover */}
            <span className="absolute inset-0 bg-[rgba(212,175,55,0.1)] scale-x-0 origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
            <span className="relative z-10">{loading ? "Authenticating..." : "Sign In"}</span>
          </button>
        </form>

        {/* Footer */}
        <p className="text-center mt-7 text-[10px] tracking-[0.15em] uppercase text-[rgba(240,236,228,0.2)]">Secured Access</p>
      </div>

      {/* fadeUp keyframe via Tailwind arbitrary — add to tailwind.config if needed */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
