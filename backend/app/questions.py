from app.models import Question

QUESTIONS: list[Question] = [
    Question(id=1, text="What is your name?", type="text"),
    Question(id=2, text="How old are you?", type="text"),
    Question(
        id=3,
        text="What is your favorite programming language?",
        type="single_choice",
        options=["Python", "JavaScript", "Go", "Rust"],
    ),
    Question(
        id=4,
        text="Would you recommend this course to a friend?",
        type="single_choice",
        options=["Yes", "No", "Maybe"],
    ),
]
