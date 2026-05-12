import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Loader2, CheckCircle2, X } from "lucide-react";
import { submitBooking } from "../lib/api";

const items = [
  "Melihat fasilitas sekolah secara langsung",
  "Konsultasi jenjang sesuai usia anak",
  "Penjelasan alur PPDB lengkap",
  "Bertanya langsung dengan tim admission",
  "Merasakan suasana lingkungan sekolah",
];

const initial = {
  parent_name: "",
  whatsapp: "",
  jenjang: "",
  visit_date: "",
  visit_time: "",
  party_size: 2,
  notes: "",
};

export default function SchoolVisitSection() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (
      !form.parent_name ||
      !form.whatsapp ||
      !form.jenjang ||
      !form.visit_date ||
      !form.visit_time
    ) {
      alert("Mohon lengkapi semua field wajib.");
      return;
    }
    setLoading(true);
    try {
      await submitBooking(form);
      setDone(true);
    } catch (err) {
      alert("Gagal mengirim. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const close = () => {
    setOpen(false);
    setTimeout(() => {
      setDone(false);
      setForm(initial);
    }, 250);
  };

  return (
    <section id="visit" className="section-pad bg-slate-50/40" data-testid="visit-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="aicj-card p-10 lg:p-14 grid lg:grid-cols-2 gap-12 items-center relative overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-emerald-100/40 blur-3xl" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold mb-5">
              <CalendarDays className="w-3.5 h-3.5" /> SCHOOL VISIT TERSEDIA
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
              Datang langsung. Rasakan{" "}
              <span className="text-emerald-700">suasana AICJ.</span>
            </h2>
            <p className="mt-5 text-slate-600 text-lg">
              Lihat lingkungan belajar, fasilitas, dan berkonsultasi langsung
              dengan tim admission kami.
            </p>

            <ul className="mt-7 space-y-2.5">
              {items.map((it, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{it}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => setOpen(true)}
              className="btn-gold mt-9"
              data-testid="open-booking-modal"
            >
              <CalendarDays className="w-5 h-5" />
              Booking Jadwal Kunjungan
            </button>
          </div>

          <div className="relative rounded-3xl overflow-hidden h-80 lg:h-[420px] shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1608453162650-cba45689c284?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODd8MHwxfHNlYXJjaHwxfHxtdXNsaW0lMjBzdHVkZW50c3xlbnwwfHx8fDE3Nzg1OTY2NzN8MA&ixlib=rb-4.1.0&q=85"
              alt="Siswa AICJ"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4"
          onClick={close}
          data-testid="booking-modal"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between p-6 border-b border-slate-100 sticky top-0 bg-white rounded-t-3xl">
              <div>
                <h3 className="font-heading text-2xl font-bold text-slate-900">
                  Booking School Visit
                </h3>
                <p className="text-sm text-slate-500 mt-0.5">
                  AICJ akan konfirmasi via WhatsApp
                </p>
              </div>
              <button onClick={close} data-testid="close-booking-modal" className="p-2 hover:bg-slate-100 rounded-xl">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            {done ? (
              <div className="p-10 text-center" data-testid="booking-success">
                <div className="w-20 h-20 mx-auto rounded-full bg-emerald-100 flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-11 h-11 text-emerald-700" />
                </div>
                <h4 className="font-heading text-2xl font-bold text-slate-900">
                  Permintaan Diterima!
                </h4>
                <p className="text-slate-600 mt-3">
                  Tim PPDB akan mengonfirmasi jadwal kunjungan Anda melalui
                  WhatsApp.
                </p>
                <button onClick={close} className="btn-primary mt-6">
                  Tutup
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="p-6 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Nama Orang Tua *">
                    <input
                      value={form.parent_name}
                      onChange={(e) => update("parent_name", e.target.value)}
                      className="form-input"
                      data-testid="booking-parent-name"
                    />
                  </Field>
                  <Field label="Nomor WhatsApp *">
                    <input
                      type="tel"
                      value={form.whatsapp}
                      onChange={(e) => update("whatsapp", e.target.value)}
                      className="form-input"
                      data-testid="booking-whatsapp"
                    />
                  </Field>
                </div>
                <Field label="Jenjang Diminati *">
                  <select
                    value={form.jenjang}
                    onChange={(e) => update("jenjang", e.target.value)}
                    className="form-input"
                    data-testid="booking-jenjang"
                  >
                    <option value="">— Pilih —</option>
                    <option value="TK">TK</option>
                    <option value="SD">SD</option>
                    <option value="SMP">SMP</option>
                    <option value="SMA">SMA</option>
                  </select>
                </Field>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Tanggal Kunjungan *">
                    <input
                      type="date"
                      value={form.visit_date}
                      onChange={(e) => update("visit_date", e.target.value)}
                      className="form-input"
                      data-testid="booking-date"
                    />
                  </Field>
                  <Field label="Jam Kunjungan *">
                    <input
                      type="time"
                      value={form.visit_time}
                      onChange={(e) => update("visit_time", e.target.value)}
                      className="form-input"
                      data-testid="booking-time"
                    />
                  </Field>
                </div>
                <Field label="Jumlah Orang yang Hadir">
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={form.party_size}
                    onChange={(e) =>
                      update("party_size", parseInt(e.target.value) || 1)
                    }
                    className="form-input"
                    data-testid="booking-party"
                  />
                </Field>
                <Field label="Catatan">
                  <textarea
                    rows={2}
                    value={form.notes}
                    onChange={(e) => update("notes", e.target.value)}
                    className="form-input resize-none"
                    data-testid="booking-notes"
                  />
                </Field>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center"
                  data-testid="booking-submit"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" /> Mengirim...
                    </>
                  ) : (
                    "Kirim Permintaan Booking"
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </section>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-2">
        {label}
      </label>
      {children}
    </div>
  );
}
