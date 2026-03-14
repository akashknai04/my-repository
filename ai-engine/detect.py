from ultralytics import YOLO
import numpy as np
import os
import random

def detect_vehicles(frame):
    """
    Simulated or YOLOv8 model vehicle detection.
    Returns a list of structured detection objects.
    """
    
    # In a full production env, we initialize model = YOLO('yolov8n.pt') 
    # For MVP we simulate realistic bounded boxes due to python env constraints.
    detections = []
    
    # Simulate processing a clear intersection frame
    vehicle_types = ["car", "motorcycle", "bus", "truck"]
    weights = [0.70, 0.15, 0.05, 0.10]
    
    # Simulate busy traffic (10 to 35 vehicles)
    num_vehicles = random.randint(10, 35)
    
    for _ in range(num_vehicles):
        v_type = random.choices(vehicle_types, weights=weights)[0]
        # Random bounding box info (mock)
        x1 = random.randint(0, 300)
        y1 = random.randint(0, 300)
        x2 = x1 + random.randint(20, 50)
        y2 = y1 + random.randint(20, 50)
        
        conf = random.uniform(0.75, 0.98)
        
        detections.append({
            "type": v_type,
            "confidence": round(conf, 2),
            "bbox": [x1, y1, x2, y2]
        })
        
    return detections
