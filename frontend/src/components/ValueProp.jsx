import { motion } from "framer-motion";
import {
  HelpCircle,
  CheckCircle2,
  GraduationCap,
  Sparkles,
} from "lucide-react";

const concerns = [
  "Program apa yang sesuai untuk usia dan jenjang anak?",
  "Bagaimana lingkungan belajar dan pembinaan karakter?",
  "Apa saja fasilitas dan kegiatan pendukung?",
  "Bagaimana alur PPDB dan dokumen yang diperlukan?",
  "Kapan bisa datang untuk school visit?",
];

export default function ValueProp() {
  return (
    <section className="section-pad bg-white" data-testid="value-prop-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="eyebrow mb-4">Memilih Sekolah yang Tepat</div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
              Setiap keluarga punya pertimbangan{" "}
              <span className="text-emerald-700">unik.</span> Mari kami bantu
              jawab.
            </h2>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              Banyak orang tua membutuhkan jawaban cepat dan akurat sebelum
              memilih sekolah. Berikut pertanyaan yang paling sering kami
              terima:
            </p>

            <ul className="mt-8 space-y-3" data-testid="concern-list">
              {concerns.map((c, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="flex items-start gap-3"
                >
                  <HelpCircle className="w-5 h-5 text-emerald-700 flex-shrink-0 mt-1" />
                  <span className="text-slate-700">{c}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aicj-card p-8 lg:p-10 relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-emerald-100/60 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-blue-100/40 blur-3xl" />

              <div className="relative">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold mb-5">
                  <Sparkles className="w-3.5 h-3.5" /> Solusi PPDB Digital AICJ
                </div>
                <h3 className="font-heading text-2xl font-bold text-slate-900 leading-tight">
                  Informasi cepat, terstruktur, dan personal — kapan pun Anda
                  butuhkan.
                </h3>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  Melalui layanan PPDB digital AICJ, orang tua dapat memperoleh
                  informasi awal yang rapi dan terarah melalui WhatsApp
                  Assistant serta tim admission sekolah.
                </p>

                <div className="mt-6 space-y-3">
                  {[
                    "Profil jenjang sesuai usia anak",
                    "Alur PPDB & dokumen pendaftaran",
                    "Jadwal school visit fleksibel",
                    "Pendampingan tim admission",
                  ].map((b, i) => (
                    <div key={i} className="flex items-start gap-3" data-testid={`value-benefit-${i}`}>
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700">{b}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-blue-50 border border-emerald-100">
                  <GraduationCap className="w-7 h-7 text-emerald-700 flex-shrink-0" />
                  <div className="text-sm text-slate-700">
                    <span className="font-semibold text-slate-900">
                      Kurikulum YDMS AIMRL
                    </span>{" "}
                    — model pembelajaran integratif yang memadukan{" "}
                    <em>nilai Qur'ani, sains, dan AI</em> sebagai mitra kognitif
                    siswa.
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
