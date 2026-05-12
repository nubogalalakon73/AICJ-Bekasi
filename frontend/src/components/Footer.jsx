import { MapPin, Mail, Phone, Instagram } from "lucide-react";
import { SCHOOL, WHATSAPP_NUMBER } from "../lib/constants";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-4 gap-10">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 rounded-2xl aicj-emerald-gradient flex items-center justify-center text-white font-heading font-bold text-lg">
              A
            </div>
            <div>
              <div className="font-heading font-bold text-white">{SCHOOL.shortName}</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">
                Al Azhar Insan Cendekia
              </div>
            </div>
          </div>
          <p className="text-sm leading-relaxed max-w-md">
            Sekolah Islam modern jenjang TK, SD, SMP, dan SMA yang memadukan
            akademik unggul, nilai Qur'ani, dan AI sebagai mitra belajar.
          </p>

          <div className="mt-6 space-y-2.5 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 mt-0.5 text-emerald-400 flex-shrink-0" />
              <span>{SCHOOL.address}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>+{WHATSAPP_NUMBER}</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{SCHOOL.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <Instagram className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{SCHOOL.instagram}</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-heading font-bold text-white mb-4">Jelajahi</h4>
          <ul className="space-y-2 text-sm">
            {[
              ["Jenjang", "#jenjang"],
              ["Keunggulan", "#keunggulan"],
              ["Alur PPDB", "#alur"],
              ["School Visit", "#visit"],
              ["FAQ", "#faq"],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} className="hover:text-emerald-400 transition-colors">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold text-white mb-4">PPDB</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#form-lead" className="hover:text-emerald-400">Form Minat Daftar</a></li>
            <li><a href="#visit" className="hover:text-emerald-400">Booking School Visit</a></li>
            <li><a href="/admin/login" className="hover:text-emerald-400" data-testid="footer-admin-link">Admin Login</a></li>
            <li><a href="#" className="hover:text-emerald-400">Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-sm text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-3">
        <div>© 2026 Al Azhar Insan Cendekia Jatibening Bekasi. All rights reserved.</div>
        <div>Made with care for parents & students.</div>
      </div>
    </footer>
  );
}
