from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import select
from typing import List

from core.config import settings
from core.security import get_current_user_id
from db.database import get_db
from models.application_status import ApplicationStatus
from schemas.application_status import StatusRead

router = APIRouter(prefix=settings.API_PREFIX+"/statuses")

# The same fixed list for every user, in the order they were seeded.
@router.get("", response_model=List[StatusRead])
def get_statuses(user_id: int = Depends(get_current_user_id), db: Session = Depends(get_db)):
    stmt = (
        select(ApplicationStatus.status_id, ApplicationStatus.name)
        .select_from(ApplicationStatus)
        .order_by(ApplicationStatus.status_id)
    )
    return db.execute(stmt).all()
