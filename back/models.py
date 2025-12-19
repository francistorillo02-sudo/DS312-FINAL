from sqlmodel import SQLModel, Field
from typing import Optional

class Users(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    username: str
    password: str
    email: str

class Posts(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    userid: int
    content: str
    gamertag: str  # Added to make rendering the feed easier