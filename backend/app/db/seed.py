from app.db.database import SessionLocal

from app.models.aircraft import Aircraft


db = SessionLocal()


aircraft_list = [
    Aircraft(
        registration="VT-ABC",
        aircraft_type="Cessna 172",
        status="READY",
        tbo_remaining_hours=120
    ),

    Aircraft(
        registration="VT-SKY",
        aircraft_type="Piper PA-28",
        status="GROUNDED",
        tbo_remaining_hours=45
    ),

    Aircraft(
        registration="VT-AIR",
        aircraft_type="Diamond DA40",
        status="READY",
        tbo_remaining_hours=90
    )
]


for aircraft in aircraft_list:
    db.add(aircraft)

db.commit()

print("Aircraft seed data inserted")