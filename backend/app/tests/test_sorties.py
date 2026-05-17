from app.services.sortie_service import validate_sortie_transition


def test_valid_transition():

    result = validate_sortie_transition(
        "SCHEDULED",
        "RELEASED"
    )

    assert result is True
    
import pytest

from fastapi import HTTPException


def test_invalid_transition():

    with pytest.raises(HTTPException):

        validate_sortie_transition(
            "SCHEDULED",
            "AIRBORNE"
        )