import { motion } from "framer-motion";
import {
  MessageCircle,
  ListChecks,
  ClipboardEdit,
  CalendarCheck,
  FolderCheck,
  CheckCircle,
} from "lucide-react";

const steps = [
  {
    icon: MessageCircle,
    title: "Konsultasi Awal",
    desc: "Orang tua menghubungi WhatsApp PPDB untuk memilih jenjang dan mendapatkan informasi awal.",
  },
  {
    icon: ListChecks,
    title: "Profiling Kebutuhan",
    desc: "Tim/Assistant membantu memahami kebutuhan: jenjang, timeline, concern utama, dan minat program.",
  },
  {
    icon: ClipboardEdit,
    title: "Form Minat Daftar",
    desc: "Orang tua mengisi data calon siswa agar tim admission dapat melakukan follow-up tepat sasaran.",
  },
  {
    icon: CalendarCheck,
    title: "School Visit",
    desc: "Menjadwalkan kunjungan sekolah atau konsultasi langsung dengan tim admission.",
  },
  {
    icon: FolderCheck,
    title: "Pengumpulan Dokumen",
    desc: "Orang tua menyiapkan dokumen pendaftaran sesuai arahan tim admission.",
  },
  {
    icon: CheckCircle,
    title: "Finalisasi Pendaftaran",
    desc: "Tim admission membantu proses akhir hingga siswa resmi terdaftar di AICJ.",
  },
];

export default function AlurPPDB() {
  return (
    <section id="alur" className="section-pad bg-slate-50/40" data-testid="alur-ppdb-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="eyebrow mb-3">Alur PPDB 2026/2027</div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
            Enam langkah sederhana untuk mendaftarkan{" "}
            <span className="text-emerald-700">anak Anda.</span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-7 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-300 via-emerald-200 to-transparent hidden lg:block" />

          <div className="grid lg:grid-cols-2 gap-6 lg:gap-x-12">
            {steps.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative flex gap-5 aicj-card p-6"
                data-testid={`alur-step-${i}`}
              >
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-2xl aicj-emerald-gradient flex items-center justify-center text-white relative">
                    <s.icon className="w-6 h-6" />
                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-amber-400 text-white text-xs font-bold flex items-center justify-center font-heading">
                      {i + 1}
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl text-slate-900">{s.title}</h3>
                  <p className="text-slate-600 text-sm mt-2 leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-10 p-5 rounded-2xl bg-amber-50 border border-amber-200 text-sm text-amber-900 max-w-2xl">
          <strong>Catatan:</strong> Informasi detail biaya dan ketersediaan
          kuota akan dikonfirmasi langsung oleh tim admission melalui WhatsApp.
        </div>
      </div>
    </section>
  );
}
