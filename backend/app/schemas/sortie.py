from datetime import datetime

from pydantic import BaseModel


class SortieCreate(BaseModel):
    sortie_number: str
    cadet_id: int
    instructor_id: int
    aircraft_id: int
    lesson_type: str
    scheduled_start: datetime
    scheduled_end: datetime


class SortieResponse(BaseModel):
    id: int
    sortie_number: str
    status: str
    lesson_type: str
    delay_minutes: int

    class Config:
        from_attributes = True