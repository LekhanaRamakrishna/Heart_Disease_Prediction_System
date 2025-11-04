"""
run_all.py

One-command Python script to:
- create a Python venv in backend/.venv
- install pip requirements
- run train_model.py to create heart_model.joblib
- run backend (Flask) and frontend (Vite) concurrently in the same terminal

Requirements on host machine: Python 3.8+, Node.js and npm installed.

Usage:
    python run_all.py
"""
import os, subprocess, sys, shutil
root = os.path.dirname(__file__)
backend = os.path.join(root, "backend")
frontend = os.path.join(root, "frontend")
venv_dir = os.path.join(backend, ".venv")

def run(cmd, cwd=None, env=None):
    print("=>", " ".join(cmd) if isinstance(cmd, list) else cmd)
    subprocess.check_call(cmd, cwd=cwd, env=env, shell=False)

# 1) create venv
if not os.path.exists(venv_dir):
    print("Creating virtual environment...")
    subprocess.check_call([sys.executable, "-m", "venv", venv_dir])

# 2) pip install requirements
pip_path = os.path.join(venv_dir, "Scripts" if os.name == "nt" else "bin", "pip")
print("Installing Python packages...")
run([pip_path, "install", "-r", os.path.join(backend, "requirements.txt")])

# 3) npm install frontend
print("Installing frontend dependencies (npm)...")
run(["npm", "install"], cwd=frontend)

# 4) train model
print("Training model...")
python_exec = os.path.join(venv_dir, "Scripts" if os.name == "nt" else "bin", "python")
run([python_exec, "train_model.py"], cwd=backend)

# 5) start backend and frontend concurrently in same terminal
print("Starting backend (Flask) and frontend (Vite).")
# Start backend as a subprocess
backend_proc = subprocess.Popen([python_exec, "app.py"], cwd=backend)
try:
    # Start frontend in current terminal (this will forward logs)
    # On Windows, 'npm' should be in PATH; on Unix the same.
    subprocess.check_call(["npm", "run", "dev"], cwd=frontend)
finally:
    print("Shutting down backend...")
    backend_proc.terminate()
    backend_proc.wait()