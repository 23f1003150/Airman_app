from datetime import datetime

from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.db.database import get_db

from app.models.training_progress import TrainingProgress
from app.models.training_progress import TrainingStatus

from app.models.sortie import Sortie
from app.models.sortie import SortieStatus

from app.core.security import require_roles

from app.services.sortie_service import validate_sortie_transition
from app.services.audit_service import create_audit_log


router = APIRouter(
    prefix="/training-progress",
    tags=["Training Progress"]
)


@router.post("/")
def create_training_progress(
    sortie_id: int,
    maneuver_score: int,
    communication_score: int,
    situational_awareness_score: int,
    remarks: str,
    db: Session = Depends(get_db),
    current_user=Depends(
        require_roles(
            ["INSTRUCTOR"]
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

    if sortie.status != SortieStatus.LANDED.value:
        raise HTTPException(
            status_code=400,
            detail="Training can only be submitted after landing"
        )

    scores = [
        maneuver_score,
        communication_score,
        situational_awareness_score
    ]

    for score in scores:
        if score < 1 or score > 5:
            raise HTTPException(
                status_code=400,
                detail="Scores must be between 1 and 5"
            )

    if not remarks.strip():
        raise HTTPException(
            status_code=400,
            detail="Remarks cannot be empty"
        )

    training = TrainingProgress(
        sortie_id=sortie.id,
        cadet_id=sortie.cadet_id,
        instructor_id=current_user["id"],
        lesson_type=sortie.lesson_type,
        maneuver_score=maneuver_score,
        communication_score=communication_score,
        situational_awareness_score=situational_awareness_score,
        remarks=remarks,
        status=TrainingStatus.SUBMITTED.value,
        submitted_at=datetime.utcnow()
    )

    db.add(training)

    old_status = sortie.status

    sortie.status = SortieStatus.TRAINING_SUBMITTED.value

    db.commit()

    db.refresh(training)

    create_audit_log(
        db=db,
        actor_id=current_user["id"],
        action="TRAINING_SUBMITTED",
        entity_type="training_progress",
        entity_id=training.id,
        old_value=old_status,
        new_value=sortie.status
    )

    return training


@router.get("/{sortie_id}")
def get_training_progress(
    sortie_id: int,
    db: Session = Depends(get_db)
):

    training = db.query(TrainingProgress).filter(
        TrainingProgress.sortie_id == sortie_id
    ).first()

    if not training:
        raise HTTPException(
            status_code=404,
            detail="Training progress not found"
        )

    return training


@router.patch("/{training_id}/approve")
def approve_training(
    training_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(
        require_roles(
            ["CFI"]
        )
    )
):

    training = db.query(TrainingProgress).filter(
        TrainingProgress.id == training_id
    ).first()

    if not training:
        raise HTTPException(
            status_code=404,
            detail="Training record not found"
        )

    sortie = db.query(Sortie).filter(
        Sortie.id == training.sortie_id
    ).first()

    validate_sortie_transition(
        sortie.status,
        SortieStatus.TRAINING_APPROVED.value
    )

    old_status = sortie.status

    training.status = TrainingStatus.APPROVED.value

    training.approved_by = current_user["id"]

    training.approved_at = datetime.utcnow()

    sortie.status = SortieStatus.TRAINING_APPROVED.value

    db.commit()

    create_audit_log(
        db=db,
        actor_id=current_user["id"],
        action="TRAINING_APPROVED",
        entity_type="training_progress",
        entity_id=training.id,
        old_value=old_status,
        new_value=sortie.status
    )

    return {
        "message": "Training approved successfully"
    }