from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Session, select
from models import Users, Posts
from database import engine, create_db_and_tables
from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    create_db_and_tables()
    yield

app = FastAPI(lifespan=lifespan)

# CORS Middleware (Allows frontend to talk to backend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Endpoints ---

@app.post("/Users/signup")
async def signup(user: Users):
    with Session(engine) as session:
        session.add(user)
        session.commit()
        return True

@app.post("/Users/login")
async def login(_Users: Users):
    with Session(engine) as session:
        statement = select(Users).where(
            (Users.username == _Users.username) & 
            (Users.password == _Users.password)
        )
        result = session.exec(statement).first()
        if result:
            return result.id  # Return ID to be stored in cookie
        return False

@app.get("/Posts")
async def get_feed():
    with Session(engine) as session:
        return session.exec(select(Posts)).all()

@app.post("/Posts")
async def create_post(post: Posts):
    with Session(engine) as session:
        session.add(post)
        session.commit()
        return True

@app.get("/Users/{user_id}")
async def get_user(user_id: int):
    with Session(engine) as session:
        user = session.get(Users, user_id)
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        return user