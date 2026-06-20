"""Backend API tests for Unoa Proyectos contact endpoints."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://superficies-escobedo.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# --- Health / root ---
class TestRoot:
    def test_root(self, session):
        r = session.get(f"{API}/")
        assert r.status_code == 200
        assert r.json().get("message") == "Unoa Proyectos API"


# --- Contact creation ---
class TestContactCreate:
    def test_create_contact_valid(self, session):
        unique = uuid.uuid4().hex[:8]
        payload = {
            "nombre": f"TEST_Cliente_{unique}",
            "telefono": "8112345678",
            "email": f"test_{unique}@example.com",
            "servicio": "Deck para piso",
            "mensaje": "Quiero cotizar 20 m2 de deck en mi terraza.",
        }
        r = session.post(f"{API}/contact", json=payload)
        assert r.status_code == 200, f"Got {r.status_code}: {r.text}"
        data = r.json()
        # Data assertions
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert "created_at" in data and isinstance(data["created_at"], str)
        assert data["nombre"] == payload["nombre"]
        assert data["telefono"] == payload["telefono"]
        assert data["email"] == payload["email"]
        assert data["servicio"] == payload["servicio"]
        assert data["mensaje"] == payload["mensaje"]
        # Verify persistence via GET
        listing = session.get(f"{API}/contacts")
        assert listing.status_code == 200
        items = listing.json()
        assert any(i["id"] == data["id"] for i in items), "Created contact not found in GET /api/contacts"

    def test_create_contact_invalid_email(self, session):
        payload = {
            "nombre": "TEST_Cliente_Bad",
            "telefono": "8112345678",
            "email": "no-es-correo",
            "servicio": "Lambrin interior",
            "mensaje": "Mensaje de prueba",
        }
        r = session.post(f"{API}/contact", json=payload)
        assert r.status_code == 422, f"Expected 422 for invalid email, got {r.status_code}: {r.text}"

    def test_create_contact_missing_required(self, session):
        # missing nombre
        payload = {"telefono": "8112345678", "email": "ok@example.com", "mensaje": "x"}
        r = session.post(f"{API}/contact", json=payload)
        assert r.status_code == 422

    def test_create_contact_optional_servicio(self, session):
        unique = uuid.uuid4().hex[:8]
        payload = {
            "nombre": f"TEST_NoServicio_{unique}",
            "telefono": "8100000000",
            "email": f"opt_{unique}@example.com",
            "mensaje": "Sin servicio especificado",
        }
        r = session.post(f"{API}/contact", json=payload)
        assert r.status_code == 200, r.text
        assert r.json()["servicio"] == ""


# --- List contacts ---
class TestContactList:
    def test_list_contacts(self, session):
        r = session.get(f"{API}/contacts")
        assert r.status_code == 200
        items = r.json()
        assert isinstance(items, list)
        # Check schema does not leak _id from mongo
        for it in items[:5]:
            assert "_id" not in it
            assert "id" in it and "nombre" in it and "email" in it and "created_at" in it
