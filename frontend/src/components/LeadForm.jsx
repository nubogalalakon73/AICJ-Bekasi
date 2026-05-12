import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, Loader2 } from "lucide-react";
import { submitLead } from "../lib/api";
import { buildWaLink, DEFAULT_WA_MESSAGE } from "../lib/constants";

const jenjangOpts = ["TK", "SD", "SMP", "SMA"];
const yearOpts = ["2026/2027", "2027/2028"];
const timelineOpts = [
  "Segera",
  "Dalam 1–3 Bulan",
  "Tahun Depan",
  "Masih Mencari Informasi",
];
const concernOpts = [
  "Akademik",
  "Lingkungan Islami",
  "Fasilitas",
  "Biaya",
  "Lokasi",
  "Ekstrakurikuler",
  "Lainnya",
];
const sourceOpts = [
  "Instagram",
  "TikTok",
  "Facebook Ads",
  "Google",
  "Alumni",
  "Teman/Keluarga",
  "Lainnya",
];

const initial = {
  parent_name: "",
  whatsapp: "",
  student_name: "",
  jenjang: "",
  academic_year: "2026/2027",
  timeline: "",
  concern: "",
  source: "",
  message: "",
};

export default function LeadForm() {
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.parent_name.trim()) e.parent_name = "Wajib diisi";
    if (!form.whatsapp.trim()) e.whatsapp = "Wajib diisi";
    else if (!/^[0-9+\-\s]{8,20}$/.test(form.whatsapp.trim()))
      e.whatsapp = "Nomor WhatsApp tidak valid";
    if (!form.student_name.trim()) e.student_name = "Wajib diisi";
    if (!form.jenjang) e.jenjang = "Pilih jenjang";
    if (!form.timeline) e.timeline = "Pilih timeline";
    if (!form.concern) e.concern = "Pilih concern utama";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await submitLead(form);
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      alert("Gagal mengirim. Silakan coba lagi atau hubungi via WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section id="form-lead" className="section-pad bg-white" data-testid="form-lead-section">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aicj-card p-10 text-center"
            data-testid="form-success"
          >
            <div className="w-20 h-20 mx-auto rounded-full bg-emerald-100 flex items-center justify-center mb-6">
              <CheckCircle2 className="w-11 h-11 text-emerald-700" />
            </div>
            <h3 className="font-heading text-3xl font-bold text-slate-900">
              Terima kasih!
            </h3>
            <p className="mt-4 text-slate-600 text-lg leading-relaxed">
              Data minat daftar Anda telah kami terima. Tim PPDB AICJ akan
              menghubungi Anda melalui WhatsApp.
            </p>
            <a
              href={buildWaLink(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-7"
              data-testid="form-success-wa"
            >
              <MessageCircle className="w-5 h-5" />
              Lanjut Konsultasi via WhatsApp
            </a>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="form-lead" className="section-pad bg-white" data-testid="form-lead-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2">
          <div className="eyebrow mb-3">Form Minat Daftar</div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
            Lengkapi data singkat — kami{" "}
            <span className="text-emerald-700">hubungi Anda.</span>
          </h2>
          <p className="mt-5 text-slate-600 text-lg">
            Isi formulir ini agar tim PPDB AICJ dapat menghubungi Anda dengan
            informasi yang sesuai jenjang dan kebutuhan keluarga.
          </p>
          <div className="mt-8 p-5 rounded-2xl bg-emerald-50 border border-emerald-100">
            <p className="text-sm text-slate-700">
              <strong className="text-emerald-800">Data Anda aman.</strong>{" "}
              Hanya digunakan oleh tim admission AICJ untuk follow-up PPDB.
            </p>
          </div>
        </div>

        <div className="lg:col-span-3">
          <form
            onSubmit={onSubmit}
            className="aicj-card p-8 space-y-5"
            data-testid="form-lead"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Nama Orang Tua/Wali *" error={errors.parent_name}>
                <input
                  type="text"
                  value={form.parent_name}
                  onChange={(e) => update("parent_name", e.target.value)}
                  className="form-input"
                  data-testid="lead-parent-name"
                  placeholder="Contoh: Ahmad Hidayat"
                />
              </Field>
              <Field label="Nomor WhatsApp *" error={errors.whatsapp}>
                <input
                  type="tel"
                  value={form.whatsapp}
                  onChange={(e) => update("whatsapp", e.target.value)}
                  className="form-input"
                  data-testid="lead-whatsapp"
                  placeholder="08xxxxxxxxxx"
                />
              </Field>
            </div>

            <Field label="Nama Calon Siswa *" error={errors.student_name}>
              <input
                type="text"
                value={form.student_name}
                onChange={(e) => update("student_name", e.target.value)}
                className="form-input"
                data-testid="lead-student-name"
              />
            </Field>

            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Jenjang Diminati *" error={errors.jenjang}>
                <select
                  value={form.jenjang}
                  onChange={(e) => update("jenjang", e.target.value)}
                  className="form-input"
                  data-testid="lead-jenjang"
                >
                  <option value="">— Pilih Jenjang —</option>
                  {jenjangOpts.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </Field>
              <Field label="Tahun Ajaran">
                <select
                  value={form.academic_year}
                  onChange={(e) => update("academic_year", e.target.value)}
                  className="form-input"
                  data-testid="lead-year"
                >
                  {yearOpts.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Timeline Pendaftaran *" error={errors.timeline}>
                <select
                  value={form.timeline}
                  onChange={(e) => update("timeline", e.target.value)}
                  className="form-input"
                  data-testid="lead-timeline"
                >
                  <option value="">— Pilih Timeline —</option>
                  {timelineOpts.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </Field>
              <Field label="Concern Utama *" error={errors.concern}>
                <select
                  value={form.concern}
                  onChange={(e) => update("concern", e.target.value)}
                  className="form-input"
                  data-testid="lead-concern"
                >
                  <option value="">— Pilih Concern —</option>
                  {concernOpts.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Sumber Informasi">
              <select
                value={form.source}
                onChange={(e) => update("source", e.target.value)}
                className="form-input"
                data-testid="lead-source"
              >
                <option value="">— Pilih Sumber —</option>
                {sourceOpts.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </Field>

            <Field label="Pesan Tambahan">
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                className="form-input resize-none"
                data-testid="lead-message"
                placeholder="Pertanyaan/catatan untuk tim admission..."
              />
            </Field>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center"
              data-testid="lead-submit"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" /> Mengirim...
                </>
              ) : (
                <>Kirim Form Minat Daftar</>
              )}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        .form-input {
          width: 100%;
          border-radius: 0.875rem;
          border: 1.5px solid #e2e8f0;
          background: #ffffff;
          padding: 0.75rem 1rem;
          font-size: 0.95rem;
          color: #0f172a;
          transition: border-color 0.2s, box-shadow 0.2s;
          outline: none;
        }
        .form-input:focus {
          border-color: #059669;
          box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.12);
        }
      `}</style>
    </section>
  );
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-2">
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-red-600 mt-1.5">{error}</p>}
    </div>
  );
}
