import mongoose from 'mongoose';

const emergencyEventSchema = new mongoose.Schema({
    intersectionId: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    vehicleType: { type: String, required: true }, // 'ambulance', 'fire_truck', 'police'
    laneId: { type: String, required: true },
    actionTaken: { type: String, default: 'GREEN_CORRIDOR_ACTIVATED' },
    status: { type: String, default: 'ACTIVE' } // 'ACTIVE', 'RESOLVED'
});

export default mongoose.model('EmergencyEvent', emergencyEventSchema);
