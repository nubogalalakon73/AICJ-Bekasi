import { MessageCircle } from "lucide-react";
import { buildWaLink, DEFAULT_WA_MESSAGE } from "../lib/constants";

export default function FloatingWhatsapp() {
  return (
    <a
      href={buildWaLink(DEFAULT_WA_MESSAGE)}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 left-6 z-40 group"
      data-testid="floating-whatsapp"
      aria-label="WhatsApp PPDB"
    >
      <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-xs px-3 py-2 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
        Butuh info PPDB? Chat kami.
      </div>
      <div className="w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 shadow-2xl shadow-green-500/40 flex items-center justify-center text-white transition-all hover:scale-105 relative">
        <MessageCircle className="w-7 h-7" />
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 border-2 border-white" />
      </div>
    </a>
  );
}
