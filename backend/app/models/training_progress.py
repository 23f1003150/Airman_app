from enum import Enum

from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey

from sqlalchemy.sql import func

from app.models.base import Base


class TrainingStatus(str, Enum):
    DRAFT = "DRAFT"
    SUBMITTED = "SUBMITTED"
    APPROVED = "APPROVED"
    REJECTED = "REJECTED"


class TrainingProgress(Base):
    __tablename__ = "training_progress"

    id = Column(Integer, primary_key=True, index=True)

    sortie_id = Column(Integer, ForeignKey("sorties.id"))

    cadet_id = Column(Integer, ForeignKey("users.id"))

    instructor_id = Column(Integer, ForeignKey("users.id"))

    lesson_type = Column(String, nullable=False)

    maneuver_score = Column(Integer)

    communication_score = Column(Integer)

    situational_awareness_score = Column(Integer)

    remarks = Column(String)

    status = Column(
        String,
        default=TrainingStatus.DRAFT.value
    )

    submitted_at = Column(DateTime, nullable=True)

    approved_by = Column(Integer, nullable=True)

    approved_at = Column(DateTime, nullable=True)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )