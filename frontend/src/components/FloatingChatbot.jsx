import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, X, Sparkles, Loader2 } from "lucide-react";
import { sendChat } from "../lib/api";

function getSessionId() {
  let id = localStorage.getItem("aicj_chat_session");
  if (!id) {
    id = "sess-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem("aicj_chat_session", id);
  }
  return id;
}

const WELCOME = {
  role: "assistant",
  text: "Assalamualaikum, Bapak/Ibu. Saya AICJ Assistant. Saya siap membantu menjawab pertanyaan seputar PPDB 2026/2027 Al Azhar Insan Cendekia Jatibening Bekasi untuk jenjang TK, SD, SMP, atau SMA. Apa yang ingin Anda tanyakan?",
};

const SUGGESTED = [
  "Apa keunggulan kurikulum AIMRL?",
  "Program SD seperti apa?",
  "Bagaimana alur pendaftaran?",
  "Bisa school visit kapan?",
];

export default function FloatingChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const send = async (text) => {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", text: msg }]);
    setLoading(true);
    try {
      const sid = getSessionId();
      const res = await sendChat(sid, msg);
      setMessages((m) => [...m, { role: "assistant", text: res.reply }]);
    } catch (err) {
      console.error(err);
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          text: "Maaf, terjadi kendala teknis. Mohon coba lagi atau hubungi kami via WhatsApp.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-20 right-6 z-50 group"
        data-testid="floating-chatbot-toggle"
        aria-label="AICJ AI Assistant"
      >
        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-xs px-3 py-2 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
          AICJ Assistant — Tanya AI
        </div>
        <div className="w-14 h-14 rounded-full aicj-navy-gradient shadow-2xl shadow-blue-900/40 flex items-center justify-center text-white transition-all hover:scale-105 relative">
          {open ? <X className="w-6 h-6" /> : <Bot className="w-7 h-7" />}
          {!open && (
            <span className="absolute -top-1 -right-1 px-1.5 h-5 rounded-full bg-amber-400 text-slate-900 text-[10px] font-bold flex items-center border-2 border-white">
              AI
            </span>
          )}
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-36 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[400px] h-[560px] max-h-[80vh] bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden"
            data-testid="floating-chatbot-panel"
          >
            {/* Header */}
            <div className="aicj-navy-gradient text-white p-4 flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-white/15 backdrop-blur flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <div className="font-heading font-bold">AICJ Assistant</div>
                <div className="text-xs text-white/75 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-400" /> Online · Powered by AI
                </div>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50"
              data-testid="chatbot-messages"
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "bg-emerald-600 text-white rounded-br-sm"
                        : "bg-white text-slate-700 rounded-bl-sm border border-slate-100 shadow-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-100 px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm flex items-center gap-2 text-slate-500 text-sm">
                    <Loader2 className="w-4 h-4 animate-spin" /> Sedang mengetik...
                  </div>
                </div>
              )}
              {messages.length === 1 && !loading && (
                <div className="pt-2">
                  <div className="text-xs text-slate-500 mb-2 font-medium">Saran pertanyaan:</div>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTED.map((s, idx) => (
                      <button
                        key={idx}
                        onClick={() => send(s)}
                        className="text-xs px-3 py-1.5 rounded-full bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-50 transition-colors"
                        data-testid={`chatbot-suggest-${idx}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="p-3 border-t border-slate-100 bg-white flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tulis pertanyaan Anda..."
                className="flex-1 px-4 py-2.5 rounded-full bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                data-testid="chatbot-input"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="w-10 h-10 rounded-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white flex items-center justify-center transition-colors flex-shrink-0"
                data-testid="chatbot-send"
                aria-label="Kirim"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
