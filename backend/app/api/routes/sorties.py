from datetime import datetime

from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.db.database import get_db

from app.models.sortie import Sortie
from app.models.sortie import SortieStatus

from app.models.aircraft import Aircraft
from app.models.aircraft import AircraftStatus

from app.schemas.sortie import SortieCreate

from app.core.security import require_roles

from app.services.sortie_service import validate_sortie_transition
from app.services.audit_service import create_audit_log


router = APIRouter(
    prefix="/sorties",
    tags=["Sorties"]
)


@router.post("/")
def create_sortie(
    sortie_data: SortieCreate,
    db: Session = Depends(get_db),
    current_user=Depends(
        require_roles(
            ["DISPATCHER", "ADMIN"]
        )
    )
):

    aircraft = db.query(Aircraft).filter(
        Aircraft.id == sortie_data.aircraft_id
    ).first()

    if not aircraft:
        raise HTTPException(
            status_code=404,
            detail="Aircraft not found"
        )

    if aircraft.status == AircraftStatus.GROUNDED.value:
        raise HTTPException(
            status_code=400,
            detail="Grounded aircraft cannot be assigned"
        )

    sortie = Sortie(
        sortie_number=sortie_data.sortie_number,
        cadet_id=sortie_data.cadet_id,
        instructor_id=sortie_data.instructor_id,
        aircraft_id=sortie_data.aircraft_id,
        lesson_type=sortie_data.lesson_type,
        scheduled_start=sortie_data.scheduled_start,
        scheduled_end=sortie_data.scheduled_end,
        status=SortieStatus.SCHEDULED.value
    )

    db.add(sortie)

    aircraft.status = AircraftStatus.SCHEDULED.value

    db.commit()

    db.refresh(sortie)

    create_audit_log(
        db=db,
        actor_id=current_user["id"],
        action="SORTIE_CREATED",
        entity_type="sortie",
        entity_id=sortie.id,
        new_value=sortie.status
    )

    return sortie


@router.get("/")
def get_sorties(
    db: Session = Depends(get_db)
):

    sorties = db.query(Sortie).all()

    return sorties


@router.get("/{sortie_id}")
def get_sortie(
    sortie_id: int,
    db: Session = Depends(get_db)
):

    sortie = db.query(Sortie).filter(
        Sortie.id == sortie_id
    ).first()

    if not sortie:
        raise HTTPException(
            status_code=404,
            detail="Sortie not found"
        )

    return sortie


@router.patch("/{sortie_id}/release")
def release_sortie(
    sortie_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(
        require_roles(
            ["DISPATCHER", "ADMIN"]
        )
    )
):

    sortie = db.query(Sortie).filter(
        Sortie.id == sortie_id
    ).first()

    if not sortie:
        raise HTTPException(
            status_code=404,
            detail="Sortie not found"
        )

    validate_sortie_transition(
        sortie.status,
        SortieStatus.RELEASED.value
    )

    aircraft = db.query(Aircraft).filter(
        Aircraft.id == sortie.aircraft_id
    ).first()

    if aircraft.status == AircraftStatus.GROUNDED.value:
        raise HTTPException(
            status_code=400,
            detail="Grounded aircraft cannot be released"
        )

    old_status = sortie.status

    sortie.status = SortieStatus.RELEASED.value

    db.commit()

    create_audit_log(
        db=db,
        actor_id=current_user["id"],
        action="SORTIE_RELEASED",
        entity_type="sortie",
        entity_id=sortie.id,
        old_value=old_status,
        new_value=sortie.status
    )

    return {
        "message": "Sortie released successfully"
    }


@router.patch("/{sortie_id}/airborne")
def mark_airborne(
    sortie_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(
        require_roles(
            ["DISPATCHER", "ADMIN"]
        )
    )
):

    sortie = db.query(Sortie).filter(
        Sortie.id == sortie_id
    ).first()

    if not sortie:
        raise HTTPException(
            status_code=404,
            detail="Sortie not found"
        )

    validate_sortie_transition(
        sortie.status,
        SortieStatus.AIRBORNE.value
    )

    aircraft = db.query(Aircraft).filter(
        Aircraft.id == sortie.aircraft_id
    ).first()

    old_status = sortie.status

    sortie.status = SortieStatus.AIRBORNE.value

    sortie.actual_start = datetime.utcnow()

    aircraft.status = AircraftStatus.AIRBORNE.value

    db.commit()

    create_audit_log(
        db=db,
        actor_id=current_user["id"],
        action="SORTIE_AIRBORNE",
        entity_type="sortie",
        entity_id=sortie.id,
        old_value=old_status,
        new_value=sortie.status
    )

    return {
        "message": "Sortie marked airborne"
    }


@router.patch("/{sortie_id}/landed")
def mark_landed(
    sortie_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(
        require_roles(
            ["DISPATCHER", "ADMIN"]
        )
    )
):

    sortie = db.query(Sortie).filter(
        Sortie.id == sortie_id
    ).first()

    if not sortie:
        raise HTTPException(
            status_code=404,
            detail="Sortie not found"
        )

    validate_sortie_transition(
        sortie.status,
        SortieStatus.LANDED.value
    )

    aircraft = db.query(Aircraft).filter(
        Aircraft.id == sortie.aircraft_id
    ).first()

    old_status = sortie.status

    sortie.status = SortieStatus.LANDED.value

    sortie.actual_end = datetime.utcnow()

    aircraft.status = AircraftStatus.LANDED.value

    db.commit()

    create_audit_log(
        db=db,
        actor_id=current_user["id"],
        action="SORTIE_LANDED",
        entity_type="sortie",
        entity_id=sortie.id,
        old_value=old_status,
        new_value=sortie.status
    )

    return {
        "message": "Sortie landed successfully"
    }
    

@router.patch("/{sortie_id}/close")
def close_sortie(
    sortie_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(
        require_roles(
            ["DISPATCHER", "ADMIN"]
        )
    )
):

    sortie = db.query(Sortie).filter(
        Sortie.id == sortie_id
    ).first()

    if not sortie:
        raise HTTPException(
            status_code=404,
            detail="Sortie not found"
        )

    validate_sortie_transition(
        sortie.status,
        SortieStatus.CLOSED.value
    )

    old_status = sortie.status

    sortie.status = SortieStatus.CLOSED.value

    db.commit()

    create_audit_log(
        db=db,
        actor_id=current_user["id"],
        action="SORTIE_CLOSED",
        entity_type="sortie",
        entity_id=sortie.id,
        old_value=old_status,
        new_value=sortie.status
    )

    return {
        "message": "Sortie closed successfully"
    }