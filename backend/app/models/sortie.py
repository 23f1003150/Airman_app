from enum import Enum

from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey

from sqlalchemy.sql import func

from app.models.base import Base


class SortieStatus(str, Enum):
    SCHEDULED = "SCHEDULED"
    RELEASED = "RELEASED"
    AIRBORNE = "AIRBORNE"
    LANDED = "LANDED"
    TRAINING_SUBMITTED = "TRAINING_SUBMITTED"
    TRAINING_APPROVED = "TRAINING_APPROVED"
    CLOSED = "CLOSED"
    CANCELLED = "CANCELLED"
    AIRCRAFT_GROUNDED = "AIRCRAFT_GROUNDED"
    RECOVERY_REQUIRED = "RECOVERY_REQUIRED"


class Sortie(Base):
    __tablename__ = "sorties"

    id = Column(Integer, primary_key=True, index=True)

    sortie_number = Column(String, unique=True, nullable=False)

    cadet_id = Column(Integer, ForeignKey("users.id"))

    instructor_id = Column(Integer, ForeignKey("users.id"))

    aircraft_id = Column(Integer, ForeignKey("aircraft.id"))

    base_id = Column(Integer, nullable=True)

    lesson_type = Column(String, nullable=False)

    scheduled_start = Column(DateTime)

    scheduled_end = Column(DateTime)

    actual_start = Column(DateTime, nullable=True)

    actual_end = Column(DateTime, nullable=True)

    status = Column(
        String,
        default=SortieStatus.SCHEDULED.value
    )

    delay_minutes = Column(Integer, default=0)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )