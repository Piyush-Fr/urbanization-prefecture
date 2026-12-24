from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from api.routes import router

app = FastAPI(title="Japan Population API", version="1.0.0")

# Setup CORS for the Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Compress JSON responses (the map shapes shrink ~70%)
app.add_middleware(GZipMiddleware, minimum_size=1000)

app.include_router(router)

@app.get("/")
async def root():
    return {"message": "Welcome to the Japan Population API. Use /docs to view endpoints."}
