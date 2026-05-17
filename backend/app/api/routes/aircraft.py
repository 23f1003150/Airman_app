from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.db.database import get_db

from app.models.aircraft import Aircraft
from app.models.aircraft import AircraftStatus

from app.core.security import require_roles

from app.services.audit_service import create_audit_log


router = APIRouter(
    prefix="/aircraft",
    tags=["Aircraft"]
)


@router.get("/")
def get_aircraft(
    db: Session = Depends(get_db)
):

    aircraft = db.query(Aircraft).all()

    return aircraft


@router.patch("/{aircraft_id}/ground")
def ground_aircraft(
    aircraft_id: int,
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

    old_status = aircraft.status

    aircraft.status = AircraftStatus.GROUNDED.value

    db.commit()

    create_audit_log(
        db=db,
        actor_id=current_user["id"],
        action="AIRCRAFT_GROUNDED",
        entity_type="aircraft",
        entity_id=aircraft.id,
        old_value=old_status,
        new_value=aircraft.status
    )

    return {
        "message": "Aircraft grounded successfully"
    }


@router.patch("/{aircraft_id}/ready")
def mark_aircraft_ready(
    aircraft_id: int,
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

    old_status = aircraft.status

    aircraft.status = AircraftStatus.READY.value

    db.commit()

    create_audit_log(
        db=db,
        actor_id=current_user["id"],
        action="AIRCRAFT_READY",
        entity_type="aircraft",
        entity_id=aircraft.id,
        old_value=old_status,
        new_value=aircraft.status
    )

    return {
        "message": "Aircraft marked READY"
    }
    
@router.post("/")
def create_aircraft(
    aircraft_data: dict,
    db: Session = Depends(get_db)
):

    aircraft = Aircraft(

        registration=
            aircraft_data["registration"],

        aircraft_type=
            aircraft_data["aircraft_type"],

        status=
            aircraft_data["status"],

        tbo_remaining_hours=
            aircraft_data[
                "tbo_remaining_hours"
            ]
    )

    db.add(aircraft)

    db.commit()

    db.refresh(aircraft)

    return aircraft
    
