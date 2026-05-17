from enum import Enum

from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey

from sqlalchemy.sql import func

from app.models.base import Base


class DefectSeverity(str, Enum):
    LOW = "LOW"
    MEDIUM = "MEDIUM"
    HIGH = "HIGH"
    CRITICAL = "CRITICAL"


class Defect(Base):
    __tablename__ = "defects"

    id = Column(Integer, primary_key=True, index=True)

    aircraft_id = Column(Integer, ForeignKey("aircraft.id"))

    sortie_id = Column(Integer, ForeignKey("sorties.id"))

    reported_by = Column(Integer, ForeignKey("users.id"))

    severity = Column(String, nullable=False)

    description = Column(String, nullable=False)

    status = Column(String, default="OPEN")

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )