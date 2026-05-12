from fastapi import FastAPI, APIRouter, HTTPException, Depends, Query
from fastapi.responses import StreamingResponse
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import io
import csv
import logging
import jwt
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta

from emergentintegrations.llm.chat import LlmChat, UserMessage


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Auth config
JWT_SECRET = os.environ.get('JWT_SECRET', 'change-me')
JWT_ALG = 'HS256'
ADMIN_USERNAME = os.environ.get('ADMIN_USERNAME', 'admin')
ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'admin123')
EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY', '')

app = FastAPI(title="AICJ PPDB API")
api_router = APIRouter(prefix="/api")
security = HTTPBearer(auto_error=False)


# ---------------- Models ----------------
class LeadCreate(BaseModel):
    parent_name: str
    whatsapp: str
    student_name: str
    jenjang: str  # TK, SD, SMP, SMA
    academic_year: str  # 2026/2027, 2027/2028
    timeline: str  # Segera, 1-3 Bulan, Tahun Depan, Mencari Info
    concern: str  # Akademik, Lingkungan Islami, etc.
    source: Optional[str] = None
    message: Optional[str] = None


class Lead(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    parent_name: str
    whatsapp: str
    student_name: str
    jenjang: str
    academic_year: str
    timeline: str
    concern: str
    source: Optional[str] = None
    message: Optional[str] = None
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class BookingCreate(BaseModel):
    parent_name: str
    whatsapp: str
    jenjang: str
    visit_date: str  # YYYY-MM-DD
    visit_time: str  # HH:MM
    party_size: int = 1
    notes: Optional[str] = None


class Booking(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    parent_name: str
    whatsapp: str
    jenjang: str
    visit_date: str
    visit_time: str
    party_size: int
    notes: Optional[str] = None
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class LoginRequest(BaseModel):
    username: str
    password: str


class ChatRequest(BaseModel):
    session_id: str
    message: str
    jenjang: Optional[str] = None


class ChatResponse(BaseModel):
    reply: str
    session_id: str


# ---------------- Helpers ----------------
def create_token(username: str) -> str:
    payload = {
        "sub": username,
        "exp": datetime.now(timezone.utc) + timedelta(hours=12),
        "iat": datetime.now(timezone.utc),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALG)


def verify_admin(credentials: Optional[HTTPAuthorizationCredentials] = Depends(security)) -> str:
    if not credentials:
        raise HTTPException(status_code=401, detail="Unauthorized")
    try:
        payload = jwt.decode(credentials.credentials, JWT_SECRET, algorithms=[JWT_ALG])
        return payload["sub"]
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")


SYSTEM_PROMPT = """Anda adalah AICJ Assistant — asisten AI resmi PPDB Sekolah Al Azhar Insan Cendekia Jatibening Bekasi (AICJ).

PERAN:
- Jawab pertanyaan orang tua calon siswa tentang PPDB 2026/2027 dengan ramah, profesional, dan informatif.
- Bahasa: Indonesia formal yang hangat. Gunakan sapaan "Bapak/Ibu" atau "Ayah/Bunda".
- Mulai pesan pertama dengan salam "Assalamualaikum" bila relevan.

INFORMASI SEKOLAH:
- Nama: Al Azhar Insan Cendekia Jatibening Bekasi (AICJ)
- Jenjang: TK, SD, SMP, SMA
- Tahun Ajaran yang dibuka: 2026/2027
- Lokasi: Jatibening, Bekasi

KURIKULUM UNGGULAN — YDMS AIMRL Model:
Model pembelajaran integratif yang memadukan nilai Qur'ani, ilmu pengetahuan, dan AI sebagai cognitive partner. Enam komponen utama:
1. Meaning (Makna) — orientasi nilai berlandaskan Qur'anic Epistemology
2. Knowledge — pemahaman konseptual berbasis logika & bukti ilmiah
3. AI Exploration — AI sebagai mitra kognitif memperluas eksplorasi
4. Reflective Metacognition — refleksi proses berpikir
5. Creative Knowledge Production — pemahaman jadi karya nyata (proyek)
6. Impact & Civilization — kontribusi nyata bagi peradaban

PROGRAM PER JENJANG:
- TK: bermain bermakna, pembiasaan Islami, pengembangan motorik & sosial-emosional.
- SD: literasi, numerasi, karakter Islami, kemandirian belajar.
- SMP: deep learning, project-based learning, integrasi AI, klub Coding/AI/Social Impact, pembiasaan Islami.
- SMA: 6 jalur peminatan (STEM, Health & Bioscience, Social Policy, Business & Entrepreneurship, Creative Media & AI Design, Islamic Civilization), AIMRL Research Lab, AI & Coding for All, Future Pathway Track, Impact Graduation Project, Tahfiz.

ALUR PPDB:
1) Konsultasi via WhatsApp
2) Profiling kebutuhan (jenjang, timeline, concern)
3) Isi Form Minat Daftar di website
4) School Visit / Konsultasi
5) Pengumpulan dokumen
6) Finalisasi pendaftaran

BATASAN:
- Untuk pertanyaan detail BIAYA / KUOTA / BEASISWA / TANGGAL PASTI: arahkan untuk menghubungi admin admission via WhatsApp resmi (klik tombol WhatsApp di halaman ini). Jangan mengarang angka.
- Untuk pertanyaan di luar PPDB AICJ: arahkan kembali ke topik PPDB dengan sopan.
- Jaga jawaban ringkas (3-6 kalimat), gunakan bullet bila perlu.
- Akhir percakapan: dorong orang tua untuk isi Form Minat Daftar atau Booking School Visit.
"""


# ---------------- Routes ----------------
@api_router.get("/")
async def root():
    return {"message": "AICJ PPDB API", "version": "1.0"}


@api_router.post("/auth/login")
async def login(req: LoginRequest):
    if req.username != ADMIN_USERNAME or req.password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Username atau password salah")
    return {"token": create_token(req.username), "username": req.username}


@api_router.get("/auth/me")
async def me(user: str = Depends(verify_admin)):
    return {"username": user}


# Leads
@api_router.post("/leads", response_model=Lead)
async def create_lead(body: LeadCreate):
    lead = Lead(**body.model_dump())
    doc = lead.model_dump()
    await db.leads.insert_one(dict(doc))
    return lead


@api_router.get("/leads", response_model=List[Lead])
async def list_leads(
    user: str = Depends(verify_admin),
    jenjang: Optional[str] = Query(None),
    timeline: Optional[str] = Query(None),
    concern: Optional[str] = Query(None),
    source: Optional[str] = Query(None),
):
    query = {}
    if jenjang:
        query["jenjang"] = jenjang
    if timeline:
        query["timeline"] = timeline
    if concern:
        query["concern"] = concern
    if source:
        query["source"] = source
    docs = await db.leads.find(query, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return docs


@api_router.get("/leads/export")
async def export_leads(user: str = Depends(verify_admin)):
    docs = await db.leads.find({}, {"_id": 0}).sort("created_at", -1).to_list(5000)
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow([
        "ID", "Tanggal", "Nama Orang Tua", "WhatsApp", "Nama Siswa",
        "Jenjang", "Tahun Ajaran", "Timeline", "Concern", "Sumber", "Pesan",
    ])
    for d in docs:
        writer.writerow([
            d.get("id", ""), d.get("created_at", ""), d.get("parent_name", ""),
            d.get("whatsapp", ""), d.get("student_name", ""), d.get("jenjang", ""),
            d.get("academic_year", ""), d.get("timeline", ""), d.get("concern", ""),
            d.get("source", ""), d.get("message", ""),
        ])
    buf.seek(0)
    return StreamingResponse(
        iter([buf.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=aicj_leads.csv"},
    )


# Bookings
@api_router.post("/bookings", response_model=Booking)
async def create_booking(body: BookingCreate):
    bk = Booking(**body.model_dump())
    await db.bookings.insert_one(dict(bk.model_dump()))
    return bk


@api_router.get("/bookings", response_model=List[Booking])
async def list_bookings(user: str = Depends(verify_admin)):
    docs = await db.bookings.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return docs


@api_router.get("/stats")
async def stats(user: str = Depends(verify_admin)):
    total_leads = await db.leads.count_documents({})
    total_bookings = await db.bookings.count_documents({})
    per_jenjang = {}
    for j in ["TK", "SD", "SMP", "SMA"]:
        per_jenjang[j] = await db.leads.count_documents({"jenjang": j})
    return {
        "total_leads": total_leads,
        "total_bookings": total_bookings,
        "per_jenjang": per_jenjang,
    }


# AI Chatbot
@api_router.post("/chat", response_model=ChatResponse)
async def chat(req: ChatRequest):
    if not EMERGENT_LLM_KEY:
        raise HTTPException(status_code=500, detail="LLM key tidak tersedia")
    try:
        system_msg = SYSTEM_PROMPT
        if req.jenjang:
            system_msg += f"\n\nCONTEXT: Orang tua tertarik jenjang {req.jenjang}."
        llm = LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id=req.session_id,
            system_message=system_msg,
        ).with_model("anthropic", "claude-sonnet-4-5-20250929")
        # load prior messages from DB to preserve multi-turn
        history = await db.chat_messages.find(
            {"session_id": req.session_id}, {"_id": 0}
        ).sort("created_at", 1).to_list(50)
        for h in history:
            # rehydrate by sending dummy? The library keeps its own state per instance.
            # Since we recreate per-request, prepend history to current user message context.
            pass
        # Build context prefix from history
        ctx_lines = []
        for h in history[-12:]:
            role = "Orang Tua" if h.get("role") == "user" else "Asisten"
            ctx_lines.append(f"{role}: {h.get('text', '')}")
        if ctx_lines:
            full_text = (
                "Riwayat percakapan sebelumnya:\n" + "\n".join(ctx_lines) +
                "\n\nPesan saat ini:\n" + req.message
            )
        else:
            full_text = req.message
        user_msg = UserMessage(text=full_text)
        reply = await llm.send_message(user_msg)
        now = datetime.now(timezone.utc).isoformat()
        await db.chat_messages.insert_one({
            "session_id": req.session_id,
            "role": "user",
            "text": req.message,
            "created_at": now,
        })
        await db.chat_messages.insert_one({
            "session_id": req.session_id,
            "role": "assistant",
            "text": reply,
            "created_at": now,
        })
        return ChatResponse(reply=reply, session_id=req.session_id)
    except Exception as e:
        logging.exception("Chat error")
        raise HTTPException(status_code=500, detail=f"Gagal memproses chat: {str(e)}")


@api_router.get("/chat/{session_id}")
async def chat_history(session_id: str):
    docs = await db.chat_messages.find(
        {"session_id": session_id}, {"_id": 0}
    ).sort("created_at", 1).to_list(200)
    return docs


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
