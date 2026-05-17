from enum import Enum

from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func

from app.models.base import Base


class AircraftStatus(str, Enum):
    READY = "READY"
    SCHEDULED = "SCHEDULED"
    AIRBORNE = "AIRBORNE"
    LANDED = "LANDED"
    GROUNDED = "GROUNDED"
    MAINTENANCE = "MAINTENANCE"


class Aircraft(Base):
    __tablename__ = "aircraft"

    id = Column(Integer, primary_key=True, index=True)

    registration = Column(String, unique=True, nullable=False)

    aircraft_type = Column(String, nullable=False)

    base_id = Column(Integer, nullable=True)

    status = Column(
        String,
        default=AircraftStatus.READY.value
    )

    tbo_remaining_hours = Column(Integer, default=100)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )