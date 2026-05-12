import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Lock, User, Loader2, ShieldCheck } from "lucide-react";
import { adminLogin } from "../lib/api";

export default function AdminLogin() {
  const nav = useNavigate();
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      const data = await adminLogin(u, p);
      localStorage.setItem("aicj_admin_token", data.token);
      nav("/admin");
    } catch (e2) {
      setErr(e2?.response?.data?.detail || "Login gagal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen aicj-soft-gradient flex items-center justify-center px-4 py-12" data-testid="admin-login-page">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-3 justify-center mb-8" data-testid="admin-login-home-link">
          <div className="w-12 h-12 rounded-2xl aicj-emerald-gradient flex items-center justify-center text-white font-heading font-bold text-xl">A</div>
          <div className="font-heading font-bold text-slate-900">AICJ Admin Panel</div>
        </Link>

        <div className="aicj-card p-8">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 mb-3">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h1 className="font-heading text-2xl font-bold text-slate-900">Masuk Admin</h1>
            <p className="text-sm text-slate-500 mt-1">Akses dashboard lead PPDB AICJ</p>
          </div>

          {err && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700" data-testid="admin-login-error">
              {err}
            </div>
          )}

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-slate-700">Username</label>
              <div className="relative mt-1.5">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  value={u}
                  onChange={(e) => setU(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                  data-testid="admin-username"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700">Password</label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  value={p}
                  onChange={(e) => setP(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                  data-testid="admin-password"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center"
              data-testid="admin-login-submit"
            >
              {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Memproses...</> : "Masuk"}
            </button>
          </form>

          <div className="mt-6 text-xs text-center text-slate-500">
            Default: <code className="px-2 py-0.5 rounded bg-slate-100">admin</code> / <code className="px-2 py-0.5 rounded bg-slate-100">admin123</code>
          </div>
        </div>

        <div className="text-center mt-6">
          <Link to="/" className="text-sm text-slate-500 hover:text-emerald-700">
            ← Kembali ke landing page
          </Link>
        </div>
      </div>
    </div>
  );
}
