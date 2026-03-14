import mongoose from 'mongoose';

const trafficDataSchema = new mongoose.Schema({
    intersectionId: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    lanes: [{
        laneId: String,
        vehicleCount: Number,
        congestionLevel: String, // 'LOW', 'MEDIUM', 'HIGH'
        vehicleTypes: {
            car: Number,
            bus: Number,
            truck: Number,
            motorcycle: Number
        }
    }],
    signalTimings: [{
        laneId: String,
        greenDuration: Number
    }]
});

export default mongoose.model('TrafficData', trafficDataSchema);
