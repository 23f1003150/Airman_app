from fastapi import HTTPException

from app.models.sortie import SortieStatus


VALID_TRANSITIONS = {
    SortieStatus.SCHEDULED.value: [
        SortieStatus.RELEASED.value,
        SortieStatus.CANCELLED.value
    ],

    SortieStatus.RELEASED.value: [
        SortieStatus.AIRBORNE.value
    ],

    SortieStatus.AIRBORNE.value: [
        SortieStatus.LANDED.value
    ],

    SortieStatus.LANDED.value: [
        SortieStatus.TRAINING_SUBMITTED.value
    ],

    SortieStatus.TRAINING_SUBMITTED.value: [
        SortieStatus.TRAINING_APPROVED.value
    ],

    SortieStatus.TRAINING_APPROVED.value: [
        SortieStatus.CLOSED.value
    ]
}


def validate_sortie_transition(
    current_status: str,
    new_status: str
):

    allowed = VALID_TRANSITIONS.get(
        current_status,
        []
    )

    if new_status not in allowed:

        raise HTTPException(
            status_code=400,
            detail=f"Invalid transition: {current_status} -> {new_status}"
        )

    return True