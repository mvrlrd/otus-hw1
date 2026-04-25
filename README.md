<img width="674" height="550" alt="Снимок экрана 2026-04-25 в 21 47 11" src="https://github.com/user-attachments/assets/3c7f37ed-7e1c-44b0-ad63-396da65e820f" />
# Survey App

A minimal full-stack survey application built as a learning exercise with an AI coding assistant.

## Tech Stack

- **Python 3 + FastAPI** — lightweight async web framework with automatic request validation via Pydantic.
- **Uvicorn** — fast ASGI server to run the FastAPI app.
- **Pydantic** — data validation and serialization for request/response models.
- **React (Vite)** — fast dev server with HMR for building the single-page frontend.
- **Plain CSS** — no frameworks, keeps styling simple and dependency-free.
- **Fetch API** — native browser API for HTTP requests, no extra libraries needed.

## Project Structure

```
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py          # FastAPI app, CORS, routes
│   │   ├── models.py        # Pydantic models (Question, Answer, AnswerSubmission)
│   │   ├── questions.py     # Hardcoded list of survey questions
│   │   └── storage.py       # In-memory answer storage
│   └── requirements.txt
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx           # Survey form component
│   │   ├── App.css           # Form styling
│   │   ├── index.css         # Global styles
│   │   └── main.jsx          # React entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.10+
- Node.js 18+

### Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Frontend

In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

> Both servers must be running simultaneously. The backend runs on `http://localhost:8000`, the frontend on `http://localhost:5173`.

Open `http://localhost:5173` in your browser to use the app.

## API Reference

| Method | Endpoint     | Description                  | Request Body                                                                 | Response Example                          |
|--------|-------------|------------------------------|-----------------------------------------------------------------------------|-------------------------------------------|
| GET    | `/questions` | Returns all survey questions | —                                                                           | `[{"id": 1, "text": "What is your name?", "type": "text", "options": null}]` |
| POST   | `/answers`   | Submits user answers         | `{"answers": [{"question_id": 1, "value": "Alice"}, {"question_id": 3, "value": "Python"}]}` | `{"status": "ok"}`                        |

## How This Project Was Built

This application was built entirely using prompts given to [Claude Code](https://claude.com/claude-code). Each step below was a single prompt that produced working code.

**Step 1** — Designed the project directory structure and file list.

<details>
<summary>Full prompt</summary>

You are a senior full-stack developer helping a student build their first full-stack app.

Goal: Design the project structure for a minimal survey (questionnaire) application
with a Python backend and React frontend.

Requirements:
- Backend: Python with FastAPI, no database — store answers in memory (a Python list).
- Frontend: React (created with Vite), minimal dependencies.
- The app has exactly two API endpoints and one page.
- Keep it as simple as possible while following clean code practices.

Task:
1. Propose a directory structure for the project. Put backend and frontend
in separate folders at the root level (backend/ and frontend/).
2. List every file that needs to be created, with a one-line description of its purpose.
3. Do NOT generate any code yet — only the structure and file list.

Output format: A tree view of the directory structure, then a table
(filename | purpose) for each file.

</details>

**Step 2** — Created Pydantic models and hardcoded survey questions.

<details>
<summary>Full prompt</summary>

Now implement the backend, step by step. Start with the data layer.

Context: We are building a FastAPI backend for a survey app.
Questions are hardcoded. User answers are stored in a Python list in memory.

Task — create these files:

1. backend/requirements.txt — only fastapi, uvicorn, and pydantic.
2. backend/app/models.py — Pydantic models:
   - Question with fields: id (int), text (str), type (str — "text" or "single_choice"),
and optional options (list[str]) for single-choice questions.
   - Answer with fields: question_id (int), value (str).
   - AnswerSubmission with field: answers (list[Answer]).
3. backend/app/questions.py — a module that exports a hardcoded list of 4 questions:
   - "What is your name?" (text)
   - "How old are you?" (text)
   - "What is your favorite programming language?" (single_choice, options:
Python / JavaScript / Go / Rust)
   - "Would you recommend this course to a friend?" (single_choice, options:
Yes / No / Maybe)

Constraints:
- No comments for obvious code. Only comment non-trivial logic.
- Use type hints.
- Keep it minimal — no unnecessary abstractions.

</details>

**Step 3** — Built the FastAPI app with two endpoints and CORS support.

<details>
<summary>Full prompt</summary>

Now create the API layer and the application entry point.

Task — create these files:

1. backend/app/storage.py — a module-level list that stores submitted answers.
Provide two functions: save_answers(submission) and get_all_submissions().
2. backend/app/main.py — the FastAPI application with:
   - CORS middleware configured to allow requests from http://localhost:5173
(Vite dev server).
   - GET /questions — returns the list of questions from questions.py.
   - POST /answers — accepts an AnswerSubmission, saves it via storage.py,
returns {"status": "ok"}.
   - No auth, no error handling beyond what FastAPI gives by default.
3. backend/app/__init__.py — empty file.

Constraints:
- The entire main.py should be under 30 lines.
- Do NOT add logging, health checks, or anything not listed above.

</details>

**Step 4** — Verified both API endpoints with curl.

<details>
<summary>Full prompt</summary>

Start the backend and verify both endpoints work.

Steps:
1. Create a Python virtual environment in backend/, install dependencies
from requirements.txt.
2. Run the server with uvicorn on port 8000.
3. Test GET http://localhost:8000/questions with curl — confirm it returns
a JSON array of 4 questions.
4. Test POST http://localhost:8000/answers with curl, sending a JSON body like:
{"answers": [{"question_id": 1, "value": "Alice"}, {"question_id": 3, "value": "Python"}]}
— confirm it returns {"status": "ok"}.
5. Show me the curl commands and their outputs.

Do NOT proceed to the frontend until both endpoints return correct responses.

</details>

**Step 5** — Scaffolded the React frontend with Vite.

<details>
<summary>Full prompt</summary>

Now create the React frontend using Vite.

Task:
1. Scaffold a new React project with Vite in the frontend/ directory.
Use JavaScript (not TypeScript) to keep it simple.
2. Remove all boilerplate files that we won't need (logos, default CSS, etc.).
3. Create a clean App.jsx that renders just a heading "Survey" for now.
4. Verify the dev server starts on port 5173.

Constraints:
- Do NOT install any extra packages (no axios, no UI libraries).
Use the native fetch API for HTTP requests.
- Keep the default Vite config; only change it if absolutely necessary.

</details>

**Step 6** — Implemented the survey form component with styling.

<details>
<summary>Full prompt</summary>

Implement the survey UI as a single component.

Task — create/edit these files:

1. frontend/src/App.jsx — the main (and only) component. It should:
   - On mount, fetch questions from http://localhost:8000/questions.
   - Render each question:
       - For "text" type — show a label and a text input.
     - For "single_choice" type — show a label and radio buttons for each option.
   - Have a "Submit" button at the bottom.
   - On submit, POST the collected answers to http://localhost:8000/answers
as {"answers": [{"question_id": ..., "value": "..."}, ...]}.
   - After a successful response, replace the form with a "Thank you!" message.
   - While questions are loading, show "Loading...".
   - If the fetch fails, show "Failed to load questions."
2. frontend/src/App.css — minimal styling:
   - Center the form, max-width 600px.
   - Basic spacing between questions.
   - A visible styled submit button.
   - No CSS frameworks — just plain CSS, under 40 lines.

Constraints:
- Everything in one component — no splitting into sub-components.
- Use React useState and useEffect hooks only.
- No form libraries. Manage state with a simple object {[questionId]: value}.
- Disable the submit button until all questions are answered.

</details>

**Step 7** — Ran end-to-end integration test and fixed a bug (`q.title` → `q.text`).

<details>
<summary>Full prompt</summary>

Test the full flow end-to-end.

Steps:
1. Make sure the backend is running on port 8000.
2. Make sure the frontend dev server is running on port 5173.
3. Open the frontend in the browser and verify:
   - All 4 questions are displayed.
   - Text inputs and radio buttons work.
   - The submit button is disabled until all fields are filled.
   - After clicking submit, "Thank you!" appears.
4. After submitting, call GET /questions and POST /answers via curl
to confirm data was saved in memory.

If anything is broken, fix it before finishing.

</details>
