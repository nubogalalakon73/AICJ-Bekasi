import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  LogOut,
  Download,
  Users,
  CalendarCheck,
  Filter,
  RefreshCcw,
  GraduationCap,
} from "lucide-react";
import {
  adminListLeads,
  adminListBookings,
  adminStats,
  exportLeadsCsv,
} from "../lib/api";

export default function AdminDashboard() {
  const nav = useNavigate();
  const [tab, setTab] = useState("leads");
  const [leads, setLeads] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState({ jenjang: "", timeline: "", concern: "", source: "" });
  const [loading, setLoading] = useState(false);

  const logout = () => {
    localStorage.removeItem("aicj_admin_token");
    nav("/admin/login");
  };

  const loadAll = async () => {
    setLoading(true);
    try {
      const cleanFilters = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v)
      );
      const [l, b, s] = await Promise.all([
        adminListLeads(cleanFilters),
        adminListBookings(),
        adminStats(),
      ]);
      setLeads(l);
      setBookings(b);
      setStats(s);
    } catch (e) {
      if (e?.response?.status === 401) nav("/admin/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("aicj_admin_token")) {
      nav("/admin/login");
      return;
    }
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applyFilters = () => loadAll();
  const resetFilters = () => {
    setFilters({ jenjang: "", timeline: "", concern: "", source: "" });
    setTimeout(loadAll, 0);
  };

  const downloadCsv = async () => {
    const blob = await exportLeadsCsv();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `aicj_leads_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50" data-testid="admin-dashboard">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3" data-testid="admin-home-link">
            <div className="w-9 h-9 rounded-xl aicj-emerald-gradient flex items-center justify-center text-white font-heading font-bold">A</div>
            <div>
              <div className="font-heading font-bold text-slate-900 text-sm">AICJ Admin</div>
              <div className="text-[10px] uppercase tracking-wider text-slate-500">PPDB Dashboard</div>
            </div>
          </Link>
          <button onClick={logout} className="btn-outline text-sm py-2 px-4" data-testid="admin-logout">
            <LogOut className="w-4 h-4" /> Keluar
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
            <StatCard icon={Users} label="Total Lead" value={stats.total_leads} color="emerald" />
            <StatCard icon={CalendarCheck} label="Booking" value={stats.total_bookings} color="amber" />
            {Object.entries(stats.per_jenjang).map(([j, v]) => (
              <StatCard key={j} icon={GraduationCap} label={`Lead ${j}`} value={v} color="blue" />
            ))}
          </div>
        )}

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6 border-b border-slate-200">
          <TabBtn active={tab === "leads"} onClick={() => setTab("leads")} testid="tab-leads">
            Leads ({leads.length})
          </TabBtn>
          <TabBtn active={tab === "bookings"} onClick={() => setTab("bookings")} testid="tab-bookings">
            School Visits ({bookings.length})
          </TabBtn>
        </div>

        {tab === "leads" && (
          <>
            {/* Filters */}
            <div className="aicj-card p-5 mb-6">
              <div className="flex items-center gap-2 mb-4">
                <Filter className="w-4 h-4 text-slate-500" />
                <span className="text-sm font-semibold text-slate-700">Filter</span>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <Select value={filters.jenjang} onChange={(v) => setFilters({ ...filters, jenjang: v })} label="Jenjang" testid="filter-jenjang" options={["", "TK", "SD", "SMP", "SMA"]} />
                <Select value={filters.timeline} onChange={(v) => setFilters({ ...filters, timeline: v })} label="Timeline" testid="filter-timeline" options={["", "Segera", "Dalam 1–3 Bulan", "Tahun Depan", "Masih Mencari Informasi"]} />
                <Select value={filters.concern} onChange={(v) => setFilters({ ...filters, concern: v })} label="Concern" testid="filter-concern" options={["", "Akademik", "Lingkungan Islami", "Fasilitas", "Biaya", "Lokasi", "Ekstrakurikuler", "Lainnya"]} />
                <Select value={filters.source} onChange={(v) => setFilters({ ...filters, source: v })} label="Sumber" testid="filter-source" options={["", "Instagram", "TikTok", "Facebook Ads", "Google", "Alumni", "Teman/Keluarga", "Lainnya"]} />
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                <button onClick={applyFilters} className="btn-primary text-sm py-2 px-4" data-testid="apply-filters">
                  <RefreshCcw className="w-4 h-4" /> Terapkan
                </button>
                <button onClick={resetFilters} className="btn-outline text-sm py-2 px-4" data-testid="reset-filters">
                  Reset
                </button>
                <button onClick={downloadCsv} className="btn-gold text-sm py-2 px-4 ml-auto" data-testid="export-csv">
                  <Download className="w-4 h-4" /> Export CSV
                </button>
              </div>
            </div>

            {/* Lead Table */}
            <div className="aicj-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm" data-testid="leads-table">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                    <tr>
                      <Th>Tanggal</Th>
                      <Th>Nama Ortu</Th>
                      <Th>WhatsApp</Th>
                      <Th>Calon Siswa</Th>
                      <Th>Jenjang</Th>
                      <Th>Tahun</Th>
                      <Th>Timeline</Th>
                      <Th>Concern</Th>
                      <Th>Sumber</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.length === 0 ? (
                      <tr>
                        <td colSpan={9} className="text-center py-12 text-slate-400">
                          {loading ? "Memuat..." : "Belum ada lead masuk"}
                        </td>
                      </tr>
                    ) : (
                      leads.map((l) => (
                        <tr key={l.id} className="border-b border-slate-100 hover:bg-slate-50/50" data-testid={`lead-row-${l.id}`}>
                          <Td>{new Date(l.created_at).toLocaleString("id-ID", { dateStyle: "short", timeStyle: "short" })}</Td>
                          <Td className="font-medium">{l.parent_name}</Td>
                          <Td>{l.whatsapp}</Td>
                          <Td>{l.student_name}</Td>
                          <Td>
                            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">{l.jenjang}</span>
                          </Td>
                          <Td>{l.academic_year}</Td>
                          <Td>{l.timeline}</Td>
                          <Td>{l.concern}</Td>
                          <Td>{l.source || "-"}</Td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {tab === "bookings" && (
          <div className="aicj-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm" data-testid="bookings-table">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                  <tr>
                    <Th>Tanggal Submit</Th>
                    <Th>Nama Ortu</Th>
                    <Th>WhatsApp</Th>
                    <Th>Jenjang</Th>
                    <Th>Tanggal Visit</Th>
                    <Th>Jam</Th>
                    <Th>Jumlah</Th>
                    <Th>Catatan</Th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="text-center py-12 text-slate-400">
                        {loading ? "Memuat..." : "Belum ada booking"}
                      </td>
                    </tr>
                  ) : (
                    bookings.map((b) => (
                      <tr key={b.id} className="border-b border-slate-100 hover:bg-slate-50/50" data-testid={`booking-row-${b.id}`}>
                        <Td>{new Date(b.created_at).toLocaleString("id-ID", { dateStyle: "short", timeStyle: "short" })}</Td>
                        <Td className="font-medium">{b.parent_name}</Td>
                        <Td>{b.whatsapp}</Td>
                        <Td>{b.jenjang}</Td>
                        <Td>{b.visit_date}</Td>
                        <Td>{b.visit_time}</Td>
                        <Td>{b.party_size}</Td>
                        <Td className="max-w-xs truncate">{b.notes || "-"}</Td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }) {
  const palette = {
    emerald: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    blue: "bg-blue-50 text-blue-700",
  }[color];
  return (
    <div className="aicj-card p-5 flex items-center gap-3">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${palette}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <div className="text-xs text-slate-500 uppercase tracking-wider">{label}</div>
        <div className="font-heading font-bold text-2xl text-slate-900">{value}</div>
      </div>
    </div>
  );
}

function TabBtn({ active, onClick, children, testid }) {
  return (
    <button
      onClick={onClick}
      data-testid={testid}
      className={`px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${
        active
          ? "border-emerald-600 text-emerald-700"
          : "border-transparent text-slate-500 hover:text-slate-800"
      }`}
    >
      {children}
    </button>
  );
}

function Select({ value, onChange, label, options, testid }) {
  return (
    <div>
      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm bg-white"
        data-testid={testid}
      >
        {options.map((o) => (
          <option key={o} value={o}>{o || "Semua"}</option>
        ))}
      </select>
    </div>
  );
}

function Th({ children }) {
  return <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider">{children}</th>;
}
function Td({ children, className = "" }) {
  return <td className={`px-4 py-3 text-slate-700 ${className}`}>{children}</td>;
}
