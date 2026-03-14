def process_lanes(detections, frame_width):
    """
    Groups vehicle detections into logical lanes based on X coordinates.
    Calculates congestion level per lane.
    """
    # Assuming 4 lanes for a standard intersection camera view
    lane_width = frame_width / 4 if frame_width else 1024 / 4
    
    lanes = {
        "Lane_1": {"count": 0, "types": {"car": 0, "bus": 0, "truck": 0, "motorcycle": 0}},
        "Lane_2": {"count": 0, "types": {"car": 0, "bus": 0, "truck": 0, "motorcycle": 0}},
        "Lane_3": {"count": 0, "types": {"car": 0, "bus": 0, "truck": 0, "motorcycle": 0}},
        "Lane_4": {"count": 0, "types": {"car": 0, "bus": 0, "truck": 0, "motorcycle": 0}}
    }
    
    for det in detections:
        # Get center X of bounding box
        x1, y1, x2, y2 = det["bbox"]
        center_x = (x1 + x2) / 2
        
        # Determine lane index
        lane_idx = int(center_x // lane_width)
        lane_idx = min(lane_idx, 3) # Bound to 0-3
        
        lane_id = f"Lane_{lane_idx + 1}"
        lanes[lane_id]["count"] += 1
        
        vtype = det["type"]
        if vtype in lanes[lane_id]["types"]:
            lanes[lane_id]["types"][vtype] += 1
            
    # Format for backend
    lanes_data = []
    for lane_id, data in lanes.items():
        congestion = "LOW"
        if data["count"] > 10:
            congestion = "HIGH"
        elif data["count"] > 5:
            congestion = "MEDIUM"
            
        lanes_data.append({
            "laneId": lane_id,
            "vehicleCount": data["count"],
            "congestionLevel": congestion,
            "vehicleTypes": data["types"]
        })
        
    return lanes_data
