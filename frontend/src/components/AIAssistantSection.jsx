import { motion } from "framer-motion";
import { MessageCircle, Sparkles, Clock, Users, ShieldCheck, ChevronRight } from "lucide-react";
import { buildWaLink, DEFAULT_WA_MESSAGE } from "../lib/constants";

const steps = [
  { num: "01", title: "Klik WhatsApp", desc: "Mulai percakapan dengan AICJ Assistant kapan saja." },
  { num: "02", title: "Pilih Jenjang", desc: "Pilih TK, SD, SMP, atau SMA agar info lebih relevan." },
  { num: "03", title: "Dapatkan Info", desc: "Program, alur PPDB, fasilitas, jadwal kunjungan." },
  { num: "04", title: "Lanjut ke Admin", desc: "Booking school visit atau koneksi dengan admin admission." },
];

const benefits = [
  { icon: Clock, text: "Respons awal cepat 24/7" },
  { icon: ShieldCheck, text: "Informasi konsisten dan terpercaya" },
  { icon: Users, text: "Lead terprofil berdasarkan kebutuhan" },
  { icon: Sparkles, text: "Admin manusia ambil alih untuk detail biaya/beasiswa" },
];

export default function AIAssistantSection() {
  return (
    <section className="section-pad relative overflow-hidden" data-testid="ai-assistant-section">
      <div className="absolute inset-0 aicj-navy-gradient" />
      <div className="absolute inset-0 aicj-grid-bg opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur text-white text-xs font-semibold tracking-wide mb-6">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" /> AI WHATSAPP ASSISTANT
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Konsultasi PPDB lebih cepat melalui{" "}
              <span className="text-amber-300">WhatsApp Assistant.</span>
            </h2>
            <p className="mt-6 text-white/80 text-lg leading-relaxed max-w-xl">
              Dapatkan jawaban awal seputar jenjang, alur PPDB, fasilitas,
              jadwal kunjungan, dan dokumen pendaftaran langsung dari
              WhatsApp.
            </p>

            <div className="mt-8 space-y-3">
              {benefits.map((b, i) => (
                <div key={i} className="flex items-start gap-3" data-testid={`ai-benefit-${i}`}>
                  <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center text-amber-300 flex-shrink-0">
                    <b.icon className="w-4 h-4" />
                  </div>
                  <span className="text-white/90">{b.text}</span>
                </div>
              ))}
            </div>

            <a
              href={buildWaLink(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-slate-900 font-semibold px-7 py-4 rounded-full shadow-xl shadow-black/30 transition-all hover:-translate-y-0.5"
              data-testid="ai-section-cta"
            >
              <MessageCircle className="w-5 h-5" />
              Mulai Konsultasi di WhatsApp
            </a>
          </div>

          <div className="lg:col-span-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {steps.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all"
                  data-testid={`ai-step-${i}`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-amber-300 font-heading font-bold text-2xl">{s.num}</div>
                    <ChevronRight className="w-4 h-4 text-white/50" />
                  </div>
                  <div className="font-heading font-bold text-lg">{s.title}</div>
                  <div className="text-sm text-white/75 mt-1.5">{s.desc}</div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 p-5 rounded-2xl bg-emerald-500/20 border border-emerald-300/30 backdrop-blur">
              <p className="text-sm text-white/90">
                💡 <strong className="text-white">Tip:</strong> Coba juga{" "}
                <span className="text-amber-300 font-semibold">AICJ Assistant on-page</span>{" "}
                — chatbot AI di pojok kanan bawah halaman ini untuk pertanyaan
                cepat tanpa keluar website.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
