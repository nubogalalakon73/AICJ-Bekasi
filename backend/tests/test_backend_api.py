"""Backend tests for AICJ PPDB API"""
import os
import io
import csv
import uuid
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://aicj-ppdb-2026.preview.emergentagent.com').rstrip('/')
API = f"{BASE_URL}/api"


@pytest.fixture(scope="session")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="session")
def admin_token(session):
    r = session.post(f"{API}/auth/login", json={"username": "admin", "password": "admin123"})
    assert r.status_code == 200, f"login failed: {r.text}"
    return r.json()["token"]


@pytest.fixture(scope="session")
def auth_headers(admin_token):
    return {"Authorization": f"Bearer {admin_token}"}


# ---------------- Auth ----------------
class TestAuth:
    def test_login_success(self, session):
        r = session.post(f"{API}/auth/login", json={"username": "admin", "password": "admin123"})
        assert r.status_code == 200
        d = r.json()
        assert "token" in d and isinstance(d["token"], str) and len(d["token"]) > 0
        assert d["username"] == "admin"

    def test_login_wrong(self, session):
        r = session.post(f"{API}/auth/login", json={"username": "admin", "password": "wrong"})
        assert r.status_code == 401


# ---------------- Leads ----------------
class TestLeads:
    def test_create_lead(self, session):
        payload = {
            "parent_name": "TEST_Parent",
            "whatsapp": "08123450000",
            "student_name": "TEST_Student",
            "jenjang": "SD",
            "academic_year": "2026/2027",
            "timeline": "Segera",
            "concern": "Akademik",
            "source": "Instagram",
            "message": "test message"
        }
        r = session.post(f"{API}/leads", json=payload)
        assert r.status_code == 200, r.text
        d = r.json()
        assert d["parent_name"] == "TEST_Parent"
        assert d["jenjang"] == "SD"
        assert "id" in d
        TestLeads.created_id = d["id"]

    def test_get_leads_unauthorized(self, session):
        r = session.get(f"{API}/leads")
        assert r.status_code == 401

    def test_get_leads_with_auth(self, session, auth_headers):
        r = session.get(f"{API}/leads", headers=auth_headers)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        # verify our created lead is present
        ids = [d["id"] for d in data]
        assert TestLeads.created_id in ids

    def test_get_leads_filter_jenjang(self, session, auth_headers):
        r = session.get(f"{API}/leads", headers=auth_headers, params={"jenjang": "SD"})
        assert r.status_code == 200
        data = r.json()
        for d in data:
            assert d["jenjang"] == "SD"

    def test_get_leads_filter_combo(self, session, auth_headers):
        r = session.get(f"{API}/leads", headers=auth_headers,
                        params={"jenjang": "SD", "timeline": "Segera", "concern": "Akademik", "source": "Instagram"})
        assert r.status_code == 200
        for d in r.json():
            assert d["jenjang"] == "SD"
            assert d["timeline"] == "Segera"

    def test_export_csv_unauthorized(self, session):
        r = session.get(f"{API}/leads/export")
        assert r.status_code == 401

    def test_export_csv_with_auth(self, session, auth_headers):
        r = session.get(f"{API}/leads/export", headers=auth_headers)
        assert r.status_code == 200
        assert "text/csv" in r.headers.get("content-type", "")
        # verify CSV parseable & header row
        rows = list(csv.reader(io.StringIO(r.text)))
        assert len(rows) >= 1
        assert rows[0][0] == "ID"


# ---------------- Bookings ----------------
class TestBookings:
    def test_create_booking(self, session):
        payload = {
            "parent_name": "TEST_BookingParent",
            "whatsapp": "08123450001",
            "jenjang": "SMP",
            "visit_date": "2026-02-15",
            "visit_time": "10:00",
            "party_size": 3,
            "notes": "test booking"
        }
        r = session.post(f"{API}/bookings", json=payload)
        assert r.status_code == 200, r.text
        d = r.json()
        assert d["parent_name"] == "TEST_BookingParent"
        assert d["jenjang"] == "SMP"
        assert d["party_size"] == 3
        TestBookings.created_id = d["id"]

    def test_get_bookings_unauthorized(self, session):
        r = session.get(f"{API}/bookings")
        assert r.status_code == 401

    def test_get_bookings_with_auth(self, session, auth_headers):
        r = session.get(f"{API}/bookings", headers=auth_headers)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        ids = [d["id"] for d in data]
        assert TestBookings.created_id in ids


# ---------------- Stats ----------------
class TestStats:
    def test_stats_unauthorized(self, session):
        r = session.get(f"{API}/stats")
        assert r.status_code == 401

    def test_stats_with_auth(self, session, auth_headers):
        r = session.get(f"{API}/stats", headers=auth_headers)
        assert r.status_code == 200
        d = r.json()
        assert "total_leads" in d
        assert "total_bookings" in d
        assert "per_jenjang" in d
        for j in ["TK", "SD", "SMP", "SMA"]:
            assert j in d["per_jenjang"]


# ---------------- Chat ----------------
class TestChat:
    session_id = f"test-{uuid.uuid4()}"

    def test_chat_first_message(self, session):
        r = session.post(f"{API}/chat", json={
            "session_id": TestChat.session_id,
            "message": "Halo, anak saya nama Budi umur 7 tahun. Cocoknya jenjang apa?"
        }, timeout=60)
        assert r.status_code == 200, r.text
        d = r.json()
        assert "reply" in d and len(d["reply"]) > 0
        assert d["session_id"] == TestChat.session_id

    def test_chat_followup_multi_turn(self, session):
        # Follow-up that references the prior context (the name Budi)
        r = session.post(f"{API}/chat", json={
            "session_id": TestChat.session_id,
            "message": "Berdasarkan info anak saya tadi, apa keunggulan jenjang yang Anda rekomendasikan?"
        }, timeout=60)
        assert r.status_code == 200, r.text
        d = r.json()
        assert len(d["reply"]) > 0

    def test_chat_history(self, session):
        r = session.get(f"{API}/chat/{TestChat.session_id}")
        assert r.status_code == 200
        data = r.json()
        # Should have at least 4 messages (2 user + 2 assistant)
        assert len(data) >= 4
        roles = [m["role"] for m in data]
        assert "user" in roles and "assistant" in roles
