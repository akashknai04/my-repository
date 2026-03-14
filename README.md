# AI Smart Traffic Intelligence System

An intelligent traffic management platform designed to reduce urban traffic congestion using artificial intelligence and real-time analytics.

## System Architecture
1. **AI Detection Engine** (Python, FastAPI, YOLOv8, OpenCV)
2. **Backend Traffic Control Server** (Node.js, Express, MongoDB)
3. **Frontend Dashboard** (React.js, TailwindCSS, Chart.js, Leaflet)

## Prerequisites
- Node.js (v18+)
- Python 3.9+
- MongoDB instance (running locally on default port 27017)

## Setup and Installation

### 1. Database Setup
Ensure MongoDB is installed and running locally on `mongodb://127.0.0.1:27017/`. The backend will automatically create the `smart_traffic` database.

### 2. Backend Setup
```bash
cd backend
npm install
npm run dev
```
Runs on `http://localhost:5000`

### 3. AI Detection Engine Setup
```bash
cd ai-engine
# Windows: python -m venv venv && venv\Scripts\activate
# Mac/Linux: python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
python main.py
```
Runs on `http://localhost:8000`

### 4. Frontend Dashboard Setup
```bash
cd frontend
npm install
npm run dev
```
Runs on `http://localhost:5173`

## Usage
Open the frontend dashboard in your browser. Click the **"Start Video Processing"** button to start the AI Engine simulation. The AI engine will push detection data to the backend, which recalculates traffic signal timings and pushes them to the dashboard dynamically.
Emergency vehicles have a 5% chance of appearing per processing cycle, overriding signals and creating a green corridor.
