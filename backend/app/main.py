from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes.auth import router as auth_router
from app.api.routes.users import router as users_router
from app.api.routes.aircraft import router as aircraft_router
from app.api.routes.sorties import router as sorties_router
from app.api.routes.training_progress import router as training_router
from app.api.routes.defects import router as defects_router
from app.api.routes.audit_logs import router as audit_logs_router

from app.db.database import Base
from app.db.database import engine

# Import models
from app.models.user import User
from app.models.aircraft import Aircraft
from app.models.sortie import Sortie
from app.models.training_progress import TrainingProgress
from app.models.defect import Defect
from app.models.audit_log import AuditLog

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Airman Skynet API",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



app.include_router(auth_router)
app.include_router(users_router)
app.include_router(aircraft_router)
app.include_router(sorties_router)
app.include_router(training_router)
app.include_router(defects_router)
app.include_router(audit_logs_router)

@app.get("/")
def home():
    return {
        "message": "Airman Skynet Backend Running"
    }