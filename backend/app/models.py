from pydantic import BaseModel


class Question(BaseModel):
    id: int
    text: str
    type: str
    options: list[str] | None = None


class Answer(BaseModel):
    question_id: int
    value: str


class AnswerSubmission(BaseModel):
    answers: list[Answer]
