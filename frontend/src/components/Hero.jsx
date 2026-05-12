import { motion } from "framer-motion";
import { MessageCircle, FileText, Sparkles, ShieldCheck, Clock } from "lucide-react";
import { buildWaLink, DEFAULT_WA_MESSAGE, MEDIA } from "../lib/constants";

export default function Hero() {
  const scrollToForm = () => {
    document.getElementById("form-lead")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden aicj-soft-gradient" data-testid="hero-section">
      <div className="aicj-arabesque" aria-hidden="true" />
      <div className="absolute inset-0 aicj-grid-bg opacity-50" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold tracking-wide mb-6" data-testid="hero-badge-open">
            <Sparkles className="w-3.5 h-3.5" />
            PPDB 2026/2027 RESMI DIBUKA
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.05] tracking-tight">
            Pendidikan Bermakna,{" "}
            <span className="text-emerald-700">Berdampak Nyata</span> untuk
            Anak Anda.
          </h1>

          <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-2xl">
            PPDB 2026/2027 Al Azhar Insan Cendekia Jatibening Bekasi. Sekolah
            Islam modern jenjang TK, SD, SMP, dan SMA yang memadukan
            <span className="font-semibold text-slate-800">
              {" "}akademik unggul, nilai Qur'ani, dan AI sebagai mitra belajar
            </span>{" "}— dirancang untuk menumbuhkan pemimpin masa depan.
          </p>

          <div className="mt-8 flex flex-wrap gap-3" data-testid="hero-cta-row">
            <a
              href={buildWaLink(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
              data-testid="hero-wa-cta"
            >
              <MessageCircle className="w-5 h-5" />
              Konsultasi PPDB via WhatsApp
            </a>
            <button onClick={scrollToForm} className="btn-outline" data-testid="hero-form-cta">
              <FileText className="w-5 h-5" />
              Isi Form Minat Daftar
            </button>
          </div>

          <p className="mt-6 text-sm text-slate-500 max-w-xl">
            Dapatkan informasi jenjang, alur pendaftaran, jadwal kunjungan, dan
            konsultasi kebutuhan pendidikan anak Anda.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4 max-w-2xl">
            {[
              { icon: ShieldCheck, label: "Terpercaya", sub: "Lingkungan Islami" },
              { icon: Clock, label: "Respons Cepat", sub: "WhatsApp 24/7" },
              { icon: Sparkles, label: "AI-Enhanced", sub: "Kurikulum AIMRL" },
            ].map((it, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="flex items-start gap-3"
                data-testid={`hero-stat-${i}`}
              >
                <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-emerald-100 flex items-center justify-center text-emerald-700">
                  <it.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">{it.label}</div>
                  <div className="text-xs text-slate-500">{it.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-emerald-900/15">
            <img
              src={MEDIA.family}
              alt="Keluarga AICJ"
              className="w-full h-[480px] lg:h-[560px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 via-transparent to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl border border-slate-100 max-w-[260px]"
            data-testid="hero-floating-card"
          >
            <div className="text-xs text-emerald-700 font-semibold tracking-wider uppercase mb-1">
              YDMS AIMRL Model
            </div>
            <div className="text-sm text-slate-700 leading-snug">
              Meaning • Knowledge • AI Exploration • Reflection • Creation •
              Impact
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute -top-4 -right-4 bg-amber-400 text-white rounded-2xl px-4 py-3 shadow-lg font-heading"
          >
            <div className="text-xs uppercase tracking-wide opacity-90">Tahun Ajaran</div>
            <div className="text-xl font-bold">2026/2027</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
