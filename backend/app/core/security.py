from fastapi import Header
from fastapi import HTTPException
from fastapi import Depends


# Mock current user using headers
def get_current_user(
    x_user_role: str = Header(None),
    x_user_id: int = Header(None)
):
    if not x_user_role or not x_user_id:
        raise HTTPException(
            status_code=401,
            detail="Authentication headers missing"
        )

    return {
        "id": x_user_id,
        "role": x_user_role
    }


# RBAC checker
def require_roles(allowed_roles: list):

    def role_checker(
        current_user: dict = Depends(get_current_user)
    ):

        if current_user["role"] not in allowed_roles:
            raise HTTPException(
                status_code=403,
                detail="Permission denied"
            )

        return current_user

    return role_checker