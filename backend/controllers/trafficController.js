import TrafficData from '../models/TrafficData.js';
import EmergencyEvent from '../models/EmergencyEvent.js';

// Calculate signal timings based on vehicle counts
export const processTrafficData = async (req, res) => {
    try {
        const { intersectionId, lanes, emergencyVehicle } = req.body;

        // Check for emergency vehicles
        if (emergencyVehicle && emergencyVehicle.detected) {
            const newEvent = new EmergencyEvent({
                intersectionId,
                vehicleType: emergencyVehicle.type,
                laneId: emergencyVehicle.laneId,
            });
            await newEvent.save();

            // Override logic: Green corridor for the emergency lane
            const signalTimings = lanes.map(lane => ({
                laneId: lane.laneId,
                greenDuration: lane.laneId === emergencyVehicle.laneId ? 60 : 10 // Max green for emergency lane
            }));

            return res.status(200).json({ status: 'EMERGENCY_OVERRIDE', signalTimings, message: 'Green corridor activated' });
        }

        // Normal adaptive logic
        let totalVehicles = 0;
        lanes.forEach(lane => totalVehicles += lane.vehicleCount);

        const baseCycleTime = 120; // 120 seconds total cycle

        // Calculate proportional green time
        const signalTimings = lanes.map(lane => {
            let greenDuration = 15; // Minimum green time
            if (totalVehicles > 0) {
                const proportion = lane.vehicleCount / totalVehicles;
                greenDuration = Math.max(15, Math.round(proportion * (baseCycleTime - (lanes.length * 15))) + 15);
            }
            return { laneId: lane.laneId, greenDuration };
        });

        const trafficRecord = new TrafficData({ intersectionId, lanes, signalTimings });
        await trafficRecord.save();

        res.status(200).json({ status: 'NORMAL', signalTimings });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error processing traffic data' });
    }
};

export const getDashboardData = async (req, res) => {
    try {
        const latestTraffic = await TrafficData.findOne().sort({ timestamp: -1 });
        const activeEmergencies = await EmergencyEvent.find({ status: 'ACTIVE' }).sort({ timestamp: -1 }).limit(1);

        // Fetch historical for charts
        const history = await TrafficData.find().sort({ timestamp: -1 }).limit(10);

        // Resolve outdated emergencies -> auto-resolve logic for demo map
        if (activeEmergencies.length > 0 && latestTraffic) {
            const timeDiff = new Date() - activeEmergencies[0].timestamp;
            if (timeDiff > 15000) { // Resolve after 15s
                activeEmergencies[0].status = 'RESOLVED';
                await activeEmergencies[0].save();
                activeEmergencies.pop();
            }
        }

        res.status(200).json({
            currentTraffic: latestTraffic,
            activeEmergencies,
            history
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error fetching latest traffic data' });
    }
}
