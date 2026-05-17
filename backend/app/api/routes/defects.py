from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.db.database import get_db

from app.models.defect import Defect
from app.models.defect import DefectSeverity

from app.models.aircraft import Aircraft
from app.models.aircraft import AircraftStatus

from app.core.security import require_roles

from app.services.audit_service import create_audit_log


router = APIRouter(
    prefix="/defects",
    tags=["Defects"]
)


@router.post("/")
def create_defect(
    aircraft_id: int,
    sortie_id: int,
    severity: str,
    description: str,
    db: Session = Depends(get_db),
    current_user=Depends(
        require_roles(
            ["MAINTENANCE_OFFICER", "ADMIN"]
        )
    )
):

    aircraft = db.query(Aircraft).filter(
        Aircraft.id == aircraft_id
    ).first()

    if not aircraft:
        raise HTTPException(
            status_code=404,
            detail="Aircraft not found"
        )

    defect = Defect(
        aircraft_id=aircraft_id,
        sortie_id=sortie_id,
        reported_by=current_user["id"],
        severity=severity,
        description=description,
        status="OPEN"
    )

    db.add(defect)

    old_status = aircraft.status

    aircraft.status = AircraftStatus.GROUNDED.value

    db.commit()

    db.refresh(defect)

    create_audit_log(
        db=db,
        actor_id=current_user["id"],
        action="DEFECT_CREATED",
        entity_type="defect",
        entity_id=defect.id,
        old_value=old_status,
        new_value=aircraft.status
    )

    return defect


@router.get("/")
def get_defects(
    db: Session = Depends(get_db)
):

    defects = db.query(Defect).all()

    return defects


@router.patch("/{defect_id}/resolve")
def resolve_defect(
    defect_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(
        require_roles(
            ["MAINTENANCE_OFFICER", "ADMIN"]
        )
    )
):

    defect = db.query(Defect).filter(
        Defect.id == defect_id
    ).first()

    if not defect:
        raise HTTPException(
            status_code=404,
            detail="Defect not found"
        )

    aircraft = db.query(Aircraft).filter(
        Aircraft.id == defect.aircraft_id
    ).first()

    defect.status = "RESOLVED"

    old_status = aircraft.status

    aircraft.status = AircraftStatus.READY.value

    db.commit()

    create_audit_log(
        db=db,
        actor_id=current_user["id"],
        action="DEFECT_RESOLVED",
        entity_type="defect",
        entity_id=defect.id,
        old_value=old_status,
        new_value=aircraft.status
    )

    return {
        "message": "Defect resolved successfully"
    }