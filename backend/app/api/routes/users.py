from fastapi import APIRouter
from fastapi import Depends

from app.core.security import require_roles


router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


mock_users = [
    {
        "id": 1,
        "full_name": "Admin User",
        "email": "admin@airman.com",
        "role": "ADMIN"
    },
    {
        "id": 2,
        "full_name": "Dispatch Officer",
        "email": "dispatcher@airman.com",
        "role": "DISPATCHER"
    },
    {
        "id": 3,
        "full_name": "Capt. Rao",
        "email": "instructor@airman.com",
        "role": "INSTRUCTOR"
    }
]


@router.get("/")
def get_users(
    current_user=Depends(
        require_roles(
            ["ADMIN"]
        )
    )
):
    return mock_users