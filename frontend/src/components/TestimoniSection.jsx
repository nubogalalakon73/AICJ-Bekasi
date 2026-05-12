import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    text: "Lingkungan sekolahnya nyaman dan anak kami lebih percaya diri. Komunikasi dengan sekolah juga terasa baik dan terbuka.",
    name: "Orang Tua Siswa SD",
    role: "Jatibening, Bekasi",
  },
  {
    text: "Kami mencari sekolah yang tidak hanya fokus akademik, tetapi juga adab dan karakter. Alhamdulillah AICJ cocok dengan kebutuhan keluarga kami.",
    name: "Orang Tua Siswa SMP",
    role: "Pondok Gede",
  },
  {
    text: "Proses informasi PPDB jelas dan tim admisi membantu menjawab pertanyaan kami dengan baik. Sangat responsif.",
    name: "Orang Tua Calon Siswa",
    role: "Galaxy, Bekasi",
  },
];

export default function TestimoniSection() {
  return (
    <section className="section-pad bg-slate-50/40" data-testid="testimoni-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="eyebrow mb-3">Testimoni</div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
            Apa kata orang tua{" "}
            <span className="text-emerald-700">siswa AICJ.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="aicj-card p-8 relative"
              data-testid={`testimoni-${i}`}
            >
              <Quote className="w-9 h-9 text-emerald-200 mb-3" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed">"{t.text}"</p>
              <div className="mt-6 pt-5 border-t border-slate-100">
                <div className="font-semibold text-slate-900">{t.name}</div>
                <div className="text-sm text-slate-500">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
