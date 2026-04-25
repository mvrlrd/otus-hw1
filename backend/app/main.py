from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.models import AnswerSubmission, Question
from app.questions import QUESTIONS
from app.storage import get_all_submissions, save_answers

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/questions")
def list_questions() -> list[Question]:
    return QUESTIONS


@app.post("/answers")
def submit_answers(submission: AnswerSubmission) -> dict:
    save_answers(submission)
    return {"status": "ok"}
