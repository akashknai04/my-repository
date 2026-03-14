import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity, AlertTriangle, Video, Map as MapIcon, BarChart3, Clock } from 'lucide-react';
import TrafficMap from './TrafficMap';
import AnalyticsCharts from './AnalyticsCharts';

const BACKEND_URL = 'http://localhost:5000/api/traffic/dashboard';
const AI_START_URL = 'http://localhost:8000/start';

export default function Dashboard() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [simulationRunning, setSimulationRunning] = useState(false);

    const generateMockData = () => {
        return {
            currentTraffic: {
                lanes: [
                    { laneId: 'Lane_1', vehicleCount: 12, congestionLevel: 'HIGH', vehicleTypes: { car: 8, bus: 1, truck: 1, motorcycle: 2 } },
                    { laneId: 'Lane_2', vehicleCount: 5, congestionLevel: 'MEDIUM', vehicleTypes: { car: 4, bus: 0, truck: 0, motorcycle: 1 } },
                    { laneId: 'Lane_3', vehicleCount: 2, congestionLevel: 'LOW', vehicleTypes: { car: 2, bus: 0, truck: 0, motorcycle: 0 } },
                    { laneId: 'Lane_4', vehicleCount: 15, congestionLevel: 'HIGH', vehicleTypes: { car: 10, bus: 2, truck: 0, motorcycle: 3 } }
                ],
                signalTimings: [
                    { laneId: 'Lane_1', greenDuration: 42 },
                    { laneId: 'Lane_2', greenDuration: 25 },
                    { laneId: 'Lane_3', greenDuration: 15 },
                    { laneId: 'Lane_4', greenDuration: 48 }
                ]
            },
            activeEmergencies: [],
            history: []
        }
    }

    const fetchData = async () => {
        try {
            const response = await axios.get(BACKEND_URL);
            setData(response.data);
            setLoading(false);
        } catch (error) {
            if (loading) console.error('Error fetching traffic data. Setting visual mock data until backend is ready.', error.message);
            setData(generateMockData());
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 3000); // Poll every 3s
        return () => clearInterval(interval);
    }, []);

    const toggleSimulation = async () => {
        try {
            if (!simulationRunning) {
                await axios.post(AI_START_URL);
            } else {
                await axios.post('http://localhost:8000/stop');
            }
            setSimulationRunning(!simulationRunning);
        } catch (e) {
            console.error('Could not connect to AI Engine simulator', e);
            alert('AI Engine simulator not running on port 8000. Fallback to offline animation mode.');
            setSimulationRunning(!simulationRunning);
        }
    }

    if (loading) return <div className="flex h-screen items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div></div>;

    const currentLanes = data?.currentTraffic?.lanes || [];
    const signals = data?.currentTraffic?.signalTimings || [];
    const emergencies = data?.activeEmergencies || [];
    const hasEmergency = emergencies.length > 0;

    return (
        <div className="p-6 max-w-7xl mx-auto space-y-6 animate-fade-in fade-in-0 duration-500">
            {/* Header */}
            <div className="flex justify-between items-center bg-card p-4 rounded-xl border border-gray-800 shadow-xl transition-all">
                <div className="flex items-center space-x-4">
                    <div className="p-3 bg-blue-500/20 rounded-lg">
                        <Activity className="text-blue-400 w-8 h-8" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-teal-400 to-emerald-400">
                            Nexus AI Traffic Intelligence
                        </h1>
                        <p className="text-gray-400 text-sm mt-1">Real-time Intersection Monitoring & Analytics</p>
                    </div>
                </div>

                <button
                    onClick={toggleSimulation}
                    className={`px-6 py-2.5 rounded-lg shadow-lg font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 ${simulationRunning ? 'bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30 hover:shadow-red-500/20' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 hover:bg-emerald-500/30 hover:shadow-emerald-500/20'}`}>
                    {simulationRunning ? 'Stop AI Engine' : 'Start Video Processing'}
                </button>
            </div>

            {/* Emergency Banner */}
            {hasEmergency && (
                <div className="glass-panel border-red-500/80 p-5 rounded-xl flex items-center justify-between animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                    <div className="flex items-center space-x-4">
                        <div className="bg-red-500/20 p-2 rounded-full">
                            <AlertTriangle className="text-red-500 w-8 h-8" />
                        </div>
                        <div>
                            <h3 className="text-red-400 font-extrabold text-xl tracking-wide uppercase">Emergency Override Activated</h3>
                            <p className="text-red-300/80 mt-1">Prioritizing green corridor for <span className="font-bold text-white">{emergencies[0].vehicleType.replace('_', ' ')}</span> in <span className="font-bold text-white shadow-sm">{emergencies[0].laneId.replace('_', ' ')}</span></p>
                        </div>
                    </div>
                    <div className="text-red-500 font-bold tracking-widest text-xl px-6 py-2 border-2 border-red-500/50 rounded-xl bg-red-500/10">
                        ACTIVE
                    </div>
                </div>
            )}

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                {/* Signal Status Cards */}
                <div className="lg:col-span-1 space-y-4">
                    <h2 className="text-xl font-bold flex items-center space-x-2 text-gray-200"><Clock className="w-5 h-5 text-gray-400" /> <span>Signal Timings</span></h2>
                    <div className="space-y-3">
                        {signals.length > 0 ? signals.map((sig, idx) => (
                            <div key={idx} className="glass-panel p-4 rounded-xl flex items-center justify-between border-l-4 border-l-blue-500/50 transition-all hover:bg-white/5">
                                <div>
                                    <div className="text-gray-400 text-sm font-semibold mb-1">{sig.laneId.replace('_', ' ')}</div>
                                    <div className="text-3xl font-black text-white">{sig.greenDuration}<span className="text-base text-gray-500 font-normal">s</span></div>
                                </div>
                                <div className={`w-14 h-14 rounded-full border-[5px] flex items-center justify-center transition-all duration-500
                      ${hasEmergency && emergencies[0].laneId === sig.laneId ? 'border-green-500 shadow-[0_0_25px_rgba(34,197,94,0.6)]'
                                        : (hasEmergency ? 'border-red-500/40' : 'border-emerald-500/80')}`}>
                                    <div className={`w-9 h-9 rounded-full ${hasEmergency && emergencies[0].laneId === sig.laneId ? 'bg-green-500 shadow-[0_0_15px_#22c55e]' : (hasEmergency ? 'bg-red-500 opacity-50' : 'bg-emerald-500 shadow-[0_0_10px_#10b981]')} ${hasEmergency && emergencies[0].laneId === sig.laneId ? 'animate-pulse' : ''}`}></div>
                                </div>
                            </div>
                        )) : <div className="text-gray-500 italic p-4 text-center glass-panel rounded-xl">Waiting for AI engine...</div>}
                    </div>
                </div>

                {/* Video feed & Map */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="glass-panel p-5 rounded-2xl flex flex-col h-[380px] border border-gray-800 shadow-xl overflow-hidden relative group">
                        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 to-transparent pointer-events-none"></div>
                        <div className="flex items-center justify-between mb-4 relative z-10">
                            <h2 className="text-xl font-bold flex items-center space-x-2 text-white"><Video className="w-6 h-6 text-blue-400" /> <span>Live AI Camera Feed</span></h2>
                            {simulationRunning ? (
                                <span className="flex items-center space-x-2 text-xs text-green-400 bg-green-500/10 border border-green-500/20 px-3 py-1.5 rounded-full font-semibold"><div className="w-2 h-2 rounded-full bg-green-400 animate-ping"></div><span>LIVE</span></span>
                            ) : (
                                <span className="flex items-center space-x-2 text-xs text-gray-400 bg-gray-500/10 border border-gray-500/20 px-3 py-1.5 rounded-full font-semibold"><div className="w-2 h-2 rounded-full bg-gray-400"></div><span>OFFLINE</span></span>
                            )}
                        </div>
                        <div className="flex-1 bg-[#050505] rounded-xl border border-gray-800 flex items-center justify-center overflow-hidden relative z-10">
                            {simulationRunning ? (
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    {/* Mock YOLO video visual */}
                                    <div className="w-full h-full relative" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=1200&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'contrast(1.1) brightness(0.9)' }}>
                                        <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay"></div>

                                        {/* Scanning line animation */}
                                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent shadow-[0_0_15px_#60A5FA] animate-[scan_2s_linear_infinite]" style={{ animation: 'scan 2.5s linear infinite' }}></div>

                                        {/* Simulated BBoxes dynamic */}
                                        {currentLanes && currentLanes[0] && (
                                            <div className="absolute top-[35%] left-[20%] w-24 h-24 border-2 border-emerald-400 bg-emerald-400/10 flex flex-col items-start transition-all duration-300 transform hover:scale-105">
                                                <div className="bg-emerald-400 text-black text-[10px] font-bold px-1 uppercase tracking-wider">car 0.94</div>
                                            </div>
                                        )}
                                        {currentLanes && currentLanes[2] && (
                                            <div className="absolute top-[50%] left-[45%] w-32 h-36 border-2 border-emerald-400 bg-emerald-400/10 flex flex-col items-start transition-all duration-500">
                                                <div className="bg-emerald-400 text-black text-[10px] font-bold px-1 uppercase tracking-wider">truck 0.88</div>
                                            </div>
                                        )}
                                        {currentLanes && currentLanes[1] && (
                                            <div className="absolute top-[40%] left-[70%] w-20 h-20 border-2 border-emerald-400 bg-emerald-400/10 flex flex-col items-start transition-all duration-700">
                                                <div className="bg-emerald-400 text-black text-[10px] font-bold px-1 uppercase tracking-wider">car 0.91</div>
                                            </div>
                                        )}

                                        {/* Emergency BBox mock */}
                                        {hasEmergency && (
                                            <div className="absolute top-[45%] left-[55%] w-28 h-28 border-[3px] border-red-500 bg-red-500/20 animate-pulse flex flex-col items-start">
                                                <div className="bg-red-500 text-white text-[10px] font-bold px-1 uppercase tracking-wider">{emergencies[0].vehicleType} 0.99</div>
                                            </div>
                                        )}

                                        <style dangerouslySetInnerHTML={{
                                            __html: `
                                @keyframes scan {
                                   0% { top: 0%; opacity: 0; }
                                   10% { opacity: 1; }
                                   90% { opacity: 1; }
                                   100% { top: 100%; opacity: 0; }
                                }
                            `}} />
                                    </div>
                                </div>
                            ) : (
                                <div className="text-gray-500 text-center flex flex-col items-center">
                                    <Video className="w-12 h-12 mb-3 opacity-30" />
                                    <span className="text-sm font-medium tracking-wide">CAMERA STREAM INACTIVE</span>
                                    <span className="text-xs text-gray-600 mt-1">Start Video Processing to view</span>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="glass-panel p-5 rounded-2xl flex flex-col h-[350px] shadow-xl border border-gray-800">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold flex items-center space-x-2 text-white"><MapIcon className="w-5 h-5 text-emerald-400" /> <span>Intersection Map</span></h2>
                        </div>
                        <div className="flex-1 bg-[#050505] rounded-xl border border-gray-800 overflow-hidden relative z-0 shadow-inner">
                            <TrafficMap currentLanes={currentLanes} emergencies={emergencies} />
                        </div>
                    </div>
                </div>

                {/* Analytics & Congestion */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="space-y-4">
                        <h2 className="text-xl font-bold flex items-center space-x-2 text-gray-200"><BarChart3 className="w-5 h-5 text-purple-400" /> <span>Lane Congestion</span></h2>
                        <div className="space-y-3">
                            {currentLanes.length > 0 ? currentLanes.map((lane, idx) => (
                                <div key={idx} className="glass-panel p-4 rounded-xl transition-all hover:bg-white/5 border border-gray-800/80">
                                    <div className="flex justify-between items-center mb-3">
                                        <span className="text-gray-200 font-bold tracking-wide">{lane.laneId.replace('_', ' ')}</span>
                                        <span className={`text-[10px] uppercase px-2 py-1 rounded-full font-black tracking-wider
                           ${lane.congestionLevel === 'HIGH' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                                                lane.congestionLevel === 'MEDIUM' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                                                    'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'}`}>
                                            {lane.congestionLevel}
                                        </span>
                                    </div>
                                    <div className="w-full bg-gray-900 rounded-full h-2.5 mb-3 overflow-hidden border border-gray-800">
                                        <div className={`h-full rounded-full transition-all duration-1000 ease-out
                          ${lane.congestionLevel === 'HIGH' ? 'bg-gradient-to-r from-red-600 to-red-400 shadow-[0_0_8px_#ef4444]' :
                                                lane.congestionLevel === 'MEDIUM' ? 'bg-gradient-to-r from-amber-600 to-amber-400 shadow-[0_0_8px_#f59e0b]' :
                                                    'bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-[0_0_8px_#10b981]'}`}
                                            style={{ width: `${Math.min((lane.vehicleCount / 20) * 100, 100)}%` }}></div>
                                    </div>
                                    <div className="flex justify-between items-center text-xs text-gray-400 font-medium">
                                        <span className="bg-gray-800/50 px-2 py-1 rounded">Count: <span className="text-white font-bold">{lane.vehicleCount}</span></span>
                                        <div className="flex space-x-2">
                                            <span title="Cars" className="opacity-80">🚗 {lane.vehicleTypes.car || 0}</span>
                                            <span title="Heavy" className="opacity-80">🚌 {(lane.vehicleTypes.bus || 0) + (lane.vehicleTypes.truck || 0)}</span>
                                        </div>
                                    </div>
                                </div>
                            )) : <div className="text-gray-500 italic p-4 text-center glass-panel rounded-xl">No lane data available...</div>}
                        </div>
                    </div>
                </div>

            </div>

            {/* Charts Row */}
            <div className="glass-panel p-6 rounded-2xl border border-gray-800 shadow-xl mt-8">
                <AnalyticsCharts historyData={data?.history || []} currentLanes={currentLanes} />
            </div>

        </div>
    );
}
