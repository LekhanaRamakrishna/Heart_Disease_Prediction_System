# Heart Disease Prediction (React + Flask)

## Quickstart (single command)
Requirements: Python 3.8+, Node.js & npm.

From project root run:
```bash
python run_all.py
```

This will:
- create a Python virtual environment at `backend/.venv`
- install Python requirements
- install frontend npm packages
- train the model using `backend/heart.csv` and save `backend/heart_model.joblib`
- start the Flask backend on port 5000 and Vite dev server (frontend)

Open browser at http://localhost:5173 (Vite default) — the React app proxies requests to the Flask backend at `/api/predict`.

If you prefer to run parts separately:
- Backend: activate the venv in `backend/.venv` and run `python app.py`
- Frontend: run `npm install` then `npm run dev` inside the `frontend` folder


# ❤ Heart Disease Prediction System

A web-based machine learning project that predicts the likelihood of heart disease using patient health parameters.

## 🚀 Tech Stack
- *Frontend:* React (JavaScript)
- *Backend:* Flask (Python)
- *ML Model:* Random Forest Classifier

## 🧩 Setup Instructions

### Backend
```bash
cd backend
pip install -r requirements.txt
python app.py

### Frontend
npm install
npm start