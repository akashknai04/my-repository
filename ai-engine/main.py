from fastapi import FastAPI, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import cv2
import threading
import time
import requests
from detect import detect_vehicles
from lane_detection import process_lanes
from emergency_detection import detect_emergency_vehicles

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global state for simulation
is_processing = False
backend_url = "http://localhost:5000/api/traffic/process"

def process_video_stream():
    global is_processing
    # Mock video simulation
    
    # In a real scenario you would process frame by frame continuously.
    # For MVP we simulate capturing a frame, running detection, and sending to backend every 3 seconds.
    while is_processing:
        # 1. Detection (Creating a dummy dark 400x400 frame to pass to detect)
        import numpy as np
        frame = np.zeros((400, 400, 3), dtype=np.uint8)
        
        detections = detect_vehicles(frame)
        
        # 2. Lane Analysis (Mock lanes configuration)
        lanes_data = process_lanes(detections, frame.shape[1])
        
        # 3. Emergency Vehicle Detection
        emergency_data = detect_emergency_vehicles(detections)
        
        # 4. Prepare payload for backend
        payload = {
            "intersectionId": "INT-001",
            "lanes": lanes_data,
            "emergencyVehicle": emergency_data
        }
        
        # Send to backend
        try:
            requests.post(backend_url, json=payload)
            print(f"Sent traffic data: {payload}")
        except Exception as e:
            print(f"Error sending to backend (Is backend running on port 5000?): {e}")
            
        time.sleep(3) # Simulate processing interval
        

@app.post("/start")
def start_processing(background_tasks: BackgroundTasks):
    global is_processing
    if not is_processing:
        is_processing = True
        background_tasks.add_task(process_video_stream)
        return {"status": "Processing started"}
    return {"status": "Already processing"}

@app.post("/stop")
def stop_processing():
    global is_processing
    is_processing = False
    return {"status": "Processing stopped"}

@app.get("/status")
def get_status():
    return {"is_processing": is_processing}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
