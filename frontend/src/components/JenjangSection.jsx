import { motion } from "framer-motion";
import { ArrowRight, Baby, BookOpen, Users, Rocket, MessageCircle } from "lucide-react";
import { buildWaLink, jenjangWaMessage } from "../lib/constants";

const items = [
  {
    code: "TK",
    icon: Baby,
    title: "TK",
    subtitle: "Usia 4–6 Tahun",
    desc: "Fondasi awal dengan pendekatan bermain bermakna, pembiasaan Islami, dan pengembangan motorik, bahasa, sosial-emosional, serta kemandirian.",
    highlights: ["Bermain Bermakna", "Pembiasaan Islami", "Motorik & Sosial"],
    accent: "from-rose-50 to-amber-50",
    iconBg: "bg-rose-100 text-rose-700",
  },
  {
    code: "SD",
    icon: BookOpen,
    title: "SD",
    subtitle: "Kelas 1–6",
    desc: "Pendidikan dasar yang menanamkan karakter Islami, literasi, numerasi, dan kebiasaan belajar mandiri sejak dini.",
    highlights: ["Literasi & Numerasi", "Karakter Islami", "Kemandirian Belajar"],
    accent: "from-emerald-50 to-teal-50",
    iconBg: "bg-emerald-100 text-emerald-700",
  },
  {
    code: "SMP",
    icon: Users,
    title: "SMP",
    subtitle: "Kelas 7–9",
    desc: "Deep learning + Project-Based Learning dengan integrasi AI sebagai cognitive partner. Klub Coding, AI, dan Social Impact.",
    highlights: ["AI as Cognitive Partner", "Project-Based", "Coding & AI Club"],
    accent: "from-blue-50 to-indigo-50",
    iconBg: "bg-blue-100 text-blue-700",
  },
  {
    code: "SMA",
    icon: Rocket,
    title: "SMA",
    subtitle: "Kelas 10–12",
    desc: "AIMRL Research Lab, 6 Future Pathway Track (STEM, Bioscience, Business, Creative AI, dll), Impact Graduation Project, Tahfiz.",
    highlights: ["6 Future Pathways", "AIMRL Research Lab", "Impact Project"],
    accent: "from-violet-50 to-fuchsia-50",
    iconBg: "bg-violet-100 text-violet-700",
  },
];

export default function JenjangSection() {
  return (
    <section id="jenjang" className="section-pad bg-slate-50/40" data-testid="jenjang-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="eyebrow mb-3">Jenjang Pendidikan</div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
            Pilih jenjang pendidikan{" "}
            <span className="text-emerald-700">anak Anda.</span>
          </h2>
          <p className="mt-5 text-lg text-slate-600">
            Empat jenjang dengan kurikulum yang disesuaikan tahap perkembangan
            siswa — dari fondasi awal hingga persiapan pendidikan tinggi.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((it, i) => (
            <motion.div
              key={it.code}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="aicj-card p-7 flex flex-col"
              data-testid={`jenjang-card-${it.code}`}
            >
              <div className={`w-14 h-14 rounded-2xl ${it.iconBg} flex items-center justify-center mb-5`}>
                <it.icon className="w-7 h-7" />
              </div>
              <div className="font-heading text-3xl font-bold text-slate-900">{it.title}</div>
              <div className="text-sm text-slate-500 mt-1">{it.subtitle}</div>
              <p className="mt-4 text-sm text-slate-600 leading-relaxed flex-grow">{it.desc}</p>

              <ul className="mt-5 space-y-1.5">
                {it.highlights.map((h, idx) => (
                  <li key={idx} className="text-xs text-slate-700 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-emerald-600" />
                    {h}
                  </li>
                ))}
              </ul>

              <a
                href={buildWaLink(jenjangWaMessage(it.code))}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800 py-3 border-t border-slate-100 -mx-7 -mb-7 px-7 hover:bg-emerald-50/50 rounded-b-3xl transition-colors"
                data-testid={`jenjang-wa-${it.code}`}
              >
                <MessageCircle className="w-4 h-4" />
                Tanya Program {it.code}
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
