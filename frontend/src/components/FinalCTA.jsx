import { MessageCircle, FileText } from "lucide-react";
import { buildWaLink, DEFAULT_WA_MESSAGE } from "../lib/constants";

export default function FinalCTA() {
  const scrollToForm = () => {
    document.getElementById("form-lead")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-20 lg:py-28 relative overflow-hidden" data-testid="final-cta">
      <div className="absolute inset-0 aicj-emerald-gradient" />
      <div className="absolute inset-0 aicj-grid-bg opacity-20" />
      <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-amber-300/20 blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur text-white text-xs font-semibold tracking-wider mb-6">
          PENDAFTARAN 2026/2027 DIBUKA
        </div>
        <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1]">
          Siap mencari sekolah terbaik untuk{" "}
          <span className="text-amber-300">anak Anda?</span>
        </h2>
        <p className="mt-6 text-white/85 text-lg max-w-2xl mx-auto">
          Konsultasikan kebutuhan pendidikan anak Anda bersama tim PPDB Al
          Azhar Insan Cendekia Jatibening Bekasi.
        </p>

        <div className="mt-9 flex flex-wrap gap-3 justify-center">
          <a
            href={buildWaLink(DEFAULT_WA_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-white text-emerald-700 hover:bg-emerald-50 font-semibold px-7 py-4 rounded-full shadow-xl transition-all hover:-translate-y-0.5"
            data-testid="final-cta-wa"
          >
            <MessageCircle className="w-5 h-5" />
            Konsultasi via WhatsApp
          </a>
          <button
            onClick={scrollToForm}
            className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-slate-900 font-semibold px-7 py-4 rounded-full shadow-xl transition-all hover:-translate-y-0.5"
            data-testid="final-cta-form"
          >
            <FileText className="w-5 h-5" />
            Isi Form Minat Daftar
          </button>
        </div>

        <p className="mt-8 text-sm text-white/70">
          Kuota dapat berbeda di setiap jenjang. Jangan tunda — daftarkan
          informasi Anda sekarang.
        </p>
      </div>
    </section>
  );
}
