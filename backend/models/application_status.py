from sqlalchemy import String, ForeignKey, UniqueConstraint, event, DDL
from sqlalchemy.orm import Mapped, mapped_column

from db.database import Base

class ApplicationStatus(Base):
    __tablename__ = "ApplicationStatuses"

    status_id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(50), unique=True)

event.listen(
    ApplicationStatus.__table__,
    "after_create",
    DDL("""
        INSERT INTO "ApplicationStatuses" (name) VALUES
        ('Applied'), ('OA'), ('Interviewing'), ('Offer'), ('Accepted'), ('Rejected'), ('Withdrawn')
    """),
)

