from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Email config (optional - stored in DB always, emailed only if key present)
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
NOTIFY_EMAIL = os.environ.get('NOTIFY_EMAIL', 'ctorres@unoaproyectos.com')

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO,
                    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


# ---------------- Models ----------------
class ContactCreate(BaseModel):
    nombre: str
    telefono: str
    email: EmailStr
    servicio: Optional[str] = ""
    mensaje: str


class Contact(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    nombre: str
    telefono: str
    email: str
    servicio: str = ""
    mensaje: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


def build_email_html(c: Contact) -> str:
    return f"""
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #eee;">
      <div style="background:#8B5A2B;color:#fff;padding:20px;">
        <h2 style="margin:0;">Nueva solicitud de contacto</h2>
      </div>
      <table style="width:100%;border-collapse:collapse;padding:20px;">
        <tr><td style="padding:12px;border-bottom:1px solid #eee;"><b>Nombre</b></td><td style="padding:12px;border-bottom:1px solid #eee;">{c.nombre}</td></tr>
        <tr><td style="padding:12px;border-bottom:1px solid #eee;"><b>Teléfono</b></td><td style="padding:12px;border-bottom:1px solid #eee;">{c.telefono}</td></tr>
        <tr><td style="padding:12px;border-bottom:1px solid #eee;"><b>Email</b></td><td style="padding:12px;border-bottom:1px solid #eee;">{c.email}</td></tr>
        <tr><td style="padding:12px;border-bottom:1px solid #eee;"><b>Servicio</b></td><td style="padding:12px;border-bottom:1px solid #eee;">{c.servicio or '-'}</td></tr>
        <tr><td style="padding:12px;"><b>Mensaje</b></td><td style="padding:12px;">{c.mensaje}</td></tr>
      </table>
    </div>
    """


async def try_send_email(c: Contact):
    if not RESEND_API_KEY:
        return
    try:
        import resend
        resend.api_key = RESEND_API_KEY
        params = {
            "from": SENDER_EMAIL,
            "to": [NOTIFY_EMAIL],
            "subject": f"Nueva solicitud de {c.nombre}",
            "html": build_email_html(c),
        }
        await asyncio.to_thread(resend.Emails.send, params)
    except Exception as e:
        logger.error(f"Email send failed: {e}")


# ---------------- Routes ----------------
@api_router.get("/")
async def root():
    return {"message": "Unoa Proyectos API"}


@api_router.post("/contact", response_model=Contact)
async def create_contact(payload: ContactCreate):
    contact = Contact(**payload.model_dump())
    doc = contact.model_dump()
    await db.contacts.insert_one(doc)
    await try_send_email(contact)
    return contact


@api_router.get("/contacts", response_model=List[Contact])
async def list_contacts():
    items = await db.contacts.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return items


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
