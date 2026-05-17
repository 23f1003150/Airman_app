from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.db.database import get_db

from app.models.audit_log import AuditLog

from app.core.security import require_roles


router = APIRouter(
    prefix="/audit-logs",
    tags=["Audit Logs"]
)


@router.get("/")
def get_audit_logs(
    db: Session = Depends(get_db),
    current_user=Depends(
        require_roles(
            ["ADMIN", "DISPATCHER"]
        )
    )
):

    logs = db.query(AuditLog).all()

    return logs