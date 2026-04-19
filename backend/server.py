from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Bhumika Samarth Portfolio API")
api_router = APIRouter(prefix="/api")


# ============ Models ============
class Project(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    tech_stack: List[str]
    github_link: Optional[str] = None
    image_url: Optional[str] = None
    featured: bool = False
    order: int = 0
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class ProjectCreate(BaseModel):
    title: str
    description: str
    tech_stack: List[str]
    github_link: Optional[str] = None
    image_url: Optional[str] = None
    featured: bool = False
    order: int = 0


class ProjectUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    tech_stack: Optional[List[str]] = None
    github_link: Optional[str] = None
    image_url: Optional[str] = None
    featured: Optional[bool] = None
    order: Optional[int] = None


class ContactMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    message: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class ContactCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    message: str = Field(min_length=1, max_length=5000)


# ============ Routes ============
@api_router.get("/")
async def root():
    return {"message": "Bhumika Samarth Portfolio API"}


@api_router.get("/projects", response_model=List[Project])
async def get_projects():
    projects = await db.projects.find({}, {"_id": 0}).sort("order", 1).to_list(1000)
    return projects


@api_router.post("/projects", response_model=Project)
async def create_project(payload: ProjectCreate):
    project = Project(**payload.model_dump())
    await db.projects.insert_one(project.model_dump())
    return project


@api_router.put("/projects/{project_id}", response_model=Project)
async def update_project(project_id: str, payload: ProjectUpdate):
    update_data = {k: v for k, v in payload.model_dump().items() if v is not None}
    if not update_data:
        raise HTTPException(status_code=400, detail="No fields to update")
    result = await db.projects.update_one({"id": project_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Project not found")
    updated = await db.projects.find_one({"id": project_id}, {"_id": 0})
    return updated


@api_router.delete("/projects/{project_id}")
async def delete_project(project_id: str):
    result = await db.projects.delete_one({"id": project_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Project not found")
    return {"success": True, "id": project_id}


@api_router.post("/contact", response_model=ContactMessage)
async def create_contact(payload: ContactCreate):
    msg = ContactMessage(**payload.model_dump())
    await db.contact_messages.insert_one(msg.model_dump())
    return msg


@api_router.get("/contact", response_model=List[ContactMessage])
async def list_contact_messages():
    msgs = await db.contact_messages.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return msgs


# ============ Seed data ============
SEED_PROJECTS = [
    {
        "title": "SoloConnect",
        "description": "An AI-powered travel platform that connects solo travellers with curated destinations, intelligent itineraries, and safety-first recommendations tailored to personal preferences.",
        "tech_stack": ["React", "Node.js", "MongoDB", "OpenAI API", "Tailwind"],
        "github_link": "https://github.com/bhumika299",
        "image_url": "https://images.unsplash.com/photo-1604357209793-fca5dca89f97?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzV8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwbWFwJTIwcGhvbmUlMjBhcHB8ZW58MHx8fHwxNzc2NTk3NDA3fDA&ixlib=rb-4.1.0&q=85",
        "featured": True,
        "order": 1,
    },
    {
        "title": "Student Dropout Prediction",
        "description": "A machine learning model that forecasts academic dropout risk using attendance, performance, and socio-economic indicators to enable early institutional intervention.",
        "tech_stack": ["Python", "Scikit-learn", "Pandas", "Power BI"],
        "github_link": "https://github.com/bhumika299",
        "image_url": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
        "featured": True,
        "order": 2,
    },
    {
        "title": "Smart Home Security System",
        "description": "An IoT-based home security solution that integrates motion sensors, cloud alerts, and a real-time mobile dashboard for remote monitoring and automation.",
        "tech_stack": ["AWS IoT", "Embedded C", "ESP32", "MQTT", "Node.js"],
        "github_link": "https://github.com/bhumika299",
        "image_url": "https://images.unsplash.com/photo-1650682009477-52fd77302b78?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGhvbWUlMjB0YWJsZXQlMjBkYXNoYm9hcmR8ZW58MHx8fHwxNzc2NTk3NDA4fDA&ixlib=rb-4.1.0&q=85",
        "featured": False,
        "order": 3,
    },
    {
        "title": "Online Appointment System",
        "description": "A full-stack appointment booking platform with calendar sync, role-based dashboards, and automated notifications designed for clinics and consultancies.",
        "tech_stack": ["React", "Express.js", "MongoDB", "JWT"],
        "github_link": "https://github.com/bhumika299",
        "image_url": "https://images.pexels.com/photos/5417838/pexels-photo-5417838.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        "featured": False,
        "order": 4,
    },
]


async def seed_projects():
    count = await db.projects.count_documents({})
    if count == 0:
        for p in SEED_PROJECTS:
            project = Project(**p)
            await db.projects.insert_one(project.model_dump())
        logger.info("Seeded %d projects", len(SEED_PROJECTS))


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


@app.on_event("startup")
async def on_startup():
    await seed_projects()


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
