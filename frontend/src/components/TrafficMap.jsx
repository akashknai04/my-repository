import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function TrafficMap({ currentLanes, emergencies }) {
    // Center of New York/San Francisco or any mock intersection
    const position = [37.7749, -122.4194];

    const getColor = (level) => {
        if (level === 'HIGH') return '#ef4444'; // Red
        if (level === 'MEDIUM') return '#f59e0b'; // Amber
        return '#10b981'; // Green
    };

    // Mock lane positions offset from center for visual distribution
    const lanePositions = [
        [37.7752, -122.4194], // North
        [37.7749, -122.4190], // East
        [37.7746, -122.4194], // South
        [37.7749, -122.4198], // West
    ];

    return (
        <MapContainer
            center={position}
            zoom={18}
            style={{ height: '100%', width: '100%', background: '#090e17' }}
            zoomControl={false}
            attributionControl={false}
            dragging={false}
        >
            <TileLayer
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />

            {/* Center Intersection Marker */}
            <CircleMarker center={position} radius={14} pathOptions={{ color: '#3b82f6', fillColor: '#3b82f6', fillOpacity: 0.2, weight: 2 }}>
                <Popup className="bg-gray-800 text-white border-0 shadow-xl rounded-lg font-['Inter']">
                    <strong className="text-blue-400">Main Intersection</strong> <br />
                    ID: INT-001 <br />
                    Status: Active
                </Popup>
            </CircleMarker>

            {/* Center pulse effect */}
            <CircleMarker center={position} radius={6} pathOptions={{ color: '#60a5fa', fillColor: '#60a5fa', fillOpacity: 1, weight: 0 }} />

            {/* Lane Markers */}
            {currentLanes && currentLanes.map((lane, i) => {
                const isEmergency = emergencies && emergencies.length > 0 && emergencies[0].laneId === lane.laneId;
                const color = isEmergency ? '#ef4444' : getColor(lane.congestionLevel);

                return (
                    <CircleMarker
                        key={i}
                        center={lanePositions[i % 4]}
                        radius={isEmergency ? 12 : 8}
                        pathOptions={{
                            color: color,
                            fillColor: color,
                            fillOpacity: isEmergency ? 0.9 : 0.7,
                            weight: isEmergency ? 3 : 2
                        }}
                    >
                        <Popup className="font-['Inter']">
                            <div className="text-center min-w-[100px]">
                                <b className="uppercase tracking-wider text-xs border-b pb-1 mb-1 block">{lane.laneId.replace('_', ' ')}</b>
                                <div className="flex justify-between items-center text-sm my-1">
                                    <span className="text-gray-500">Status:</span>
                                    <strong style={{ color }}>{isEmergency ? 'EMERGENCY' : lane.congestionLevel}</strong>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-500">Count:</span>
                                    <strong>{lane.vehicleCount}</strong>
                                </div>
                            </div>
                        </Popup>
                    </CircleMarker>
                )
            })}
        </MapContainer>
    );
}
