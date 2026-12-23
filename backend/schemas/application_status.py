from pydantic import BaseModel


class StatusRead(BaseModel):
    status_id: int
    name: str

