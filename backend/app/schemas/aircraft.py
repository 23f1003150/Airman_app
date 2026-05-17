from pydantic import BaseModel


class AircraftResponse(BaseModel):
    id: int
    registration: str
    aircraft_type: str
    status: str
    tbo_remaining_hours: int

    class Config:
        from_attributes = True