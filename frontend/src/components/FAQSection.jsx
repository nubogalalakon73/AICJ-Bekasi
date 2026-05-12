import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const faqs = [
  {
    q: "Jenjang apa saja yang dibuka untuk PPDB 2026/2027?",
    a: "PPDB Al Azhar Insan Cendekia Jatibening Bekasi dibuka untuk jenjang TK, SD, SMP, dan SMA.",
  },
  {
    q: "Bagaimana cara mendapatkan informasi biaya?",
    a: "Informasi biaya dapat dikonsultasikan langsung dengan tim admission melalui WhatsApp agar orang tua mendapatkan penjelasan terbaru dan sesuai jenjang yang dipilih.",
  },
  {
    q: "Apakah bisa melakukan school visit?",
    a: "Bisa. Orang tua dapat mengisi form booking school visit pada halaman ini atau menghubungi WhatsApp PPDB untuk penjadwalan.",
  },
  {
    q: "Dokumen apa saja yang dibutuhkan untuk pendaftaran?",
    a: "Dokumen pendaftaran akan diinformasikan oleh tim admission sesuai jenjang yang dipilih. Umumnya mencakup data calon siswa, data orang tua/wali, dan dokumen pendukung lainnya.",
  },
  {
    q: "Apakah tersedia konsultasi sebelum mendaftar?",
    a: "Ya. Orang tua dapat berkonsultasi terlebih dahulu melalui WhatsApp atau chatbot AICJ Assistant di pojok kanan bawah halaman ini untuk memahami program, alur PPDB, dan pilihan jenjang.",
  },
  {
    q: "Apakah kuota PPDB terbatas?",
    a: "Kuota setiap jenjang dapat berubah sesuai periode pendaftaran. Silakan hubungi tim PPDB untuk informasi kuota terbaru.",
  },
  {
    q: "Apakah ada open house?",
    a: "Jika tersedia, jadwal open house akan diinformasikan melalui WhatsApp dan kanal resmi sekolah.",
  },
  {
    q: "Apakah WhatsApp dijawab oleh admin atau AI?",
    a: "Pertanyaan umum dapat dibantu melalui sistem WhatsApp Assistant. Untuk pertanyaan detail seperti biaya, beasiswa, atau finalisasi pendaftaran, admin admission akan mengambil alih.",
  },
];

export default function FAQSection() {
  return (
    <section id="faq" className="section-pad bg-white" data-testid="faq-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="eyebrow mb-3">FAQ</div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
            Pertanyaan yang sering{" "}
            <span className="text-emerald-700">ditanyakan.</span>
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="aicj-card border-none px-6 py-1"
              data-testid={`faq-item-${i}`}
            >
              <AccordionTrigger className="text-left font-heading font-semibold text-slate-900 hover:no-underline py-5">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 leading-relaxed pb-5">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
