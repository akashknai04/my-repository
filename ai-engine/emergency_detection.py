import random

def detect_emergency_vehicles(detections):
    """
    Detects if any vehicle is an emergency vehicle.
    Since standard COCO models don't have ambulance/fire truck,
    we'd typically use a fine-tuned model or hear sirens on audio.
    For this MVP, we simulate a 5% chance of an emergency event
    so the dashboard override feature can be demonstrated.
    """
    # In a real world scenario, you would evaluate `det["type"] == 'ambulance'`
    
    # Randomly simulate an emergency vehicle for demonstration
    if random.random() < 0.05:
        emergency_types = ["ambulance", "fire_truck", "police"]
        lane_id = f"Lane_{random.randint(1, 4)}"
        
        return {
            "detected": True,
            "type": random.choice(emergency_types),
            "laneId": lane_id
        }
        
    return {
        "detected": False
    }
