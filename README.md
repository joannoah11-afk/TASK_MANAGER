# FastAPI Task Manager

A simple Task Manager Web Application consisting of a FastAPI backend and a plain HTML/CSS/JS frontend.

## Features
- User Registration & Login (JWT Authentication)
- Create, Read, Update, Delete (CRUD) tasks
- Mark tasks as completed
- Users can only access their own tasks
- Pagination and filtering
- Responsive UI

## Project Structure
- `backend/`: FastAPI application code
- `frontend/`: Plain HTML, CSS, JavaScript frontend
- `tests/`: Pytest tests for backend
- `Dockerfile`: Docker configuration for the application

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd <repo-dir>
   ```

2. **Backend Setup (Local):**
   ```bash
   # Create a virtual environment
   python -m venv venv
   source venv/bin/activate  # On Windows use `venv\Scripts\activate`

   # Install dependencies
   pip install -r requirements.txt

   # Start the FastAPI server
   uvicorn backend.app.main:app --reload
   ```
   The API will be available at http://127.0.0.1:8000.
   Interactive API docs are at http://127.0.0.1:8000/docs.

3. **Frontend Setup (Local):**
   Simply open `frontend/index.html` in your web browser. Or use a simple HTTP server:
   ```bash
   cd frontend
   python -m http.server 8080
   ```
   And go to http://localhost:8080.

## Environment Variables
Create a `.env` file in the root directory (refer to `.env.example`):
```env
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
DATABASE_URL=sqlite:///./sql_app.db
```

## Running Tests
Make sure your virtual environment is activated and run:
```bash
pytest backend/tests/
```

## Docker
Build and run the Docker image:
```bash
docker build -t fastapi-task-manager .
docker run -d -p 8000:8000 fastapi-task-manager
```
