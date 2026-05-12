import { motion } from "framer-motion";
import { FileText, Video, Quote, BellRing } from "lucide-react";

const cards = [
  {
    icon: FileText,
    title: "Brosur Digital",
    desc: "Informasi ringkas program dan alur PPDB sesuai jenjang.",
  },
  {
    icon: Video,
    title: "Video Kegiatan",
    desc: "Gambaran aktivitas belajar, pembiasaan, dan kegiatan siswa.",
  },
  {
    icon: Quote,
    title: "Testimoni Orang Tua",
    desc: "Pengalaman keluarga yang telah mempercayakan pendidikan anak.",
  },
  {
    icon: BellRing,
    title: "Pengingat Jadwal",
    desc: "Reminder open house, school visit, dan batas pendaftaran.",
  },
];

export default function NurturingSection() {
  return (
    <section className="section-pad bg-white" data-testid="nurturing-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="eyebrow mb-3">Konten Personalisasi</div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
            Informasi yang disesuaikan dengan{" "}
            <span className="text-emerald-700">kebutuhan Anda.</span>
          </h2>
          <p className="mt-5 text-slate-600 text-lg">
            Setiap keluarga punya pertimbangan berbeda. Tim PPDB AICJ akan
            mengirim konten yang relevan untuk Anda.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="aicj-card p-7 text-center"
              data-testid={`nurturing-card-${i}`}
            >
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-emerald-50 to-amber-50 flex items-center justify-center text-emerald-700 mb-4">
                <c.icon className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900">{c.title}</h3>
              <p className="text-sm text-slate-600 mt-2">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
