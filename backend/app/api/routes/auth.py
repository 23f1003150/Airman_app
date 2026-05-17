from fastapi import APIRouter

router = APIRouter(
    prefix="/auth",
    tags=["Auth"]
)


mock_users = [

    {
        "id": 1,
        "full_name": "System Admin",
        "email": "admin@airman.com",
        "password": "admin123",
        "role": "ADMIN"
    },

    {
        "id": 2,
        "full_name": "Flight Dispatcher",
        "email": "dispatcher@airman.com",
        "password": "dispatch123",
        "role": "DISPATCHER"
    },

    {
        "id": 3,
        "full_name": "Instructor Officer",
        "email": "instructor@airman.com",
        "password": "instructor123",
        "role": "INSTRUCTOR"
    },

    {
        "id": 4,
        "full_name": "Chief Flying Instructor",
        "email": "cfi@airman.com",
        "password": "cfi123",
        "role": "CFI"
    },

    {
        "id": 5,
        "full_name": "Cadet Pilot",
        "email": "cadet@airman.com",
        "password": "cadet123",
        "role": "CADET"
    },

    {
        "id": 6,
        "full_name": "Maintenance Officer",
        "email": "maintenance@airman.com",
        "password": "maint123",
        "role": "MAINTENANCE_OFFICER"
    }

]

@router.post("/login")
def login(
    email: str,
    password: str
):

    for user in mock_users:

        if (
            user["email"] == email
            and user["password"] == password
        ):

            return {
                "message": "Login successful",
                "user": user
            }

    raise HTTPException(
        status_code=401,
        detail="Invalid credentials"
    )

@router.get("/me")
def get_me():
    return {
        "message": "Use headers for authentication"
    }