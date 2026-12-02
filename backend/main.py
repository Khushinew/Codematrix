
from fastapi import FastAPI #import fastAPI
from fastapi.middleware.cors import CORSMiddleware #import CORS

app = FastAPI()   #instance of fastapi

#connection of frontend and backend
app.add_middleware(
    CORSMiddleware,
    allow_origins = ["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

#API endpoint
@app.get("/")
def home():
    return{"message": "Welcome to CodeMatrix!"}

