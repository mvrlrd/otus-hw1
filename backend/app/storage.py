from app.models import AnswerSubmission

submissions: list[AnswerSubmission] = []


def save_answers(submission: AnswerSubmission) -> None:
    submissions.append(submission)


def get_all_submissions() -> list[AnswerSubmission]:
    return submissions
