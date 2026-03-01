from pydantic import BaseModel
from typing import Optional
class TodoBase(BaseModel):
    title:str
    description: str | None=None
    completed: bool=False
class TodoCreate(TodoBase):
    pass
class Todo(TodoCreate):
    id:int
    class Config:
        from_attributes=True
class TodoUpdate(BaseModel):
    title:Optional[str] =None
    description: Optional[str] =None
    completed: Optional[bool] =None