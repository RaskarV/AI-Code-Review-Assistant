from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from ai_service import analyze_code


app = FastAPI(
    title="AI Code Review Assistant API",
    description="Backend API for AI-powered code review and bug detection",
    version="1.0.0"
)


# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class CodeReviewRequest(BaseModel):
    language: str
    code: str


@app.get("/")
def home():
    return {
        "message": "AI Code Review Assistant API is running successfully!"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


@app.post("/review-code")
def review_code(request: CodeReviewRequest):

    if not request.code.strip():
        raise HTTPException(
            status_code=400,
            detail="Code cannot be empty"
        )

    try:
        review_result = analyze_code(
            language=request.language,
            code=request.code
        )

        return {
            "message": "Code analyzed successfully",
            "language": request.language,
            "review": review_result
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error while analyzing code: {str(e)}"
        )