import { motion } from "framer-motion";
import {
  Moon,
  Brain,
  Heart,
  Building2,
  UserCheck,
  MessageSquare,
} from "lucide-react";

const items = [
  {
    icon: Moon,
    title: "Lingkungan Islami",
    desc: "Pembiasaan nilai-nilai Qur'ani dalam aktivitas harian, adab, ibadah, dan interaksi sosial siswa.",
  },
  {
    icon: Brain,
    title: "Akademik AI-Enhanced",
    desc: "Kurikulum AIMRL: Deep Learning, Scientific Inquiry, dan AI sebagai cognitive partner untuk eksplorasi mendalam.",
  },
  {
    icon: Heart,
    title: "Karakter & Akhlak",
    desc: "Pembentukan pribadi mandiri, santun, bertanggung jawab, dan percaya diri melalui refleksi metakognitif.",
  },
  {
    icon: Building2,
    title: "Fasilitas Modern",
    desc: "Lingkungan belajar nyaman, laboratorium riset, akses teknologi terkini, dan ruang kolaborasi inovasi.",
  },
  {
    icon: UserCheck,
    title: "Guru Pendamping",
    desc: "Tenaga pendidik yang mendampingi perkembangan siswa secara bertahap dengan komunikasi terbuka pada orang tua.",
  },
  {
    icon: MessageSquare,
    title: "Komunikasi Transparan",
    desc: "Informasi PPDB dan pendampingan dibuat lebih cepat, jelas, dan terstruktur melalui layanan digital.",
  },
];

export default function KeunggulanSection() {
  return (
    <section id="keunggulan" className="section-pad bg-white" data-testid="keunggulan-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="eyebrow mb-3">Mengapa Memilih AICJ</div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
            Enam alasan keluarga mempercayakan pendidikan anaknya kepada{" "}
            <span className="text-emerald-700">AICJ.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="aicj-card p-8 relative overflow-hidden"
              data-testid={`keunggulan-card-${i}`}
            >
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-5">
                <it.icon className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-bold text-xl text-slate-900 mb-3">
                {it.title}
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm">{it.desc}</p>
              <div className="absolute -bottom-12 -right-12 w-32 h-32 rounded-full bg-emerald-50/40 blur-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
