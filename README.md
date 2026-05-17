# AIRMAN SKYNET

AIRMAN SKYNET is a full stack aircraft dispatch and training management system developed for the AIRMAN Aeronautics technical assessment.

The project focuses on:
- aircraft operations
- sortie lifecycle management
- training approval workflows
- defect tracking
- audit logging
- role-based access control


## Tech Stack

### Backend
- FastAPI
- SQLAlchemy
- SQLite
- Pytest

### Frontend
- React
- TypeScript
- Vite

## Main Features

### Authentication & Roles
The system supports multiple operational roles:
- Admin
- Dispatcher
- Instructor
- CFI
- Maintenance Officer
- Cadet

Backend APIs are protected using RBAC checks.

## Sortie Workflow

Implemented sortie lifecycle:

SCHEDULED  
→ RELEASED  
→ AIRBORNE  
→ LANDED  
→ TRAINING_SUBMITTED  
→ TRAINING_APPROVED  
→ CLOSED

Invalid transitions are blocked.



## Aircraft Operations
- View aircraft status
- Ground aircraft
- Mark aircraft ready
- Prevent grounded aircraft dispatch


## Training Management
- Instructor submits training progress
- CFI approves training
- Score validation
- Workflow synchronization with sortie status


## Defect Management
- Create defects
- Automatic aircraft grounding
- Resolve defects
- Restore aircraft readiness


## Audit Logging
Operational actions are tracked using audit logs:
- sortie status changes
- aircraft operations
- training approvals
- defect actions


# Backend Setup

## Create virtual environment
```bash
cd backend
python -m venv venv
```
## Activate virtual environment
```bash
venv\Scripts\activate
```
## Install dependencies
```bash
pip install -r requirements.txt
```

## Run backend

```bash
uvicorn app.main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

---

# Frontend Setup

## Install packages

```bash
npm install
```

```bash
cd frontend
```

## Run frontend

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

# API Docs

FastAPI Swagger Docs:

```text
http://127.0.0.1:8000/docs
```

---

# Sample Users

```text
  Role | Email | Password |
| Admin | admin@airman.com | admin123 |
| Dispatcher | dispatcher@airman.com | dispatch123 |
| Instructor | instructor@airman.com | instructor123 |
| CFI | cfi@airman.com | cfi123 |
| Maintenance | maintenance@airman.com | maint123 |
```

# Running Tests

```bash
pytest
```

---

# Future Improvements
- JWT authentication
- PostgreSQL support
- Docker deployment
- Real-time dashboard updates

# Author
Rishav Kumar Singh
IIT Madras B.S. Data Science & Applications