import React from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

export default function AnalyticsCharts({ historyData, currentLanes }) {

    // Custom theme configurations for ChartJS
    ChartJS.defaults.color = '#94a3b8';
    ChartJS.defaults.font.family = "'Inter', sans-serif";

    // 1. Line Chart: Vehicle Flow Over Time
    const labels = ['10:00', '10:05', '10:10', '10:15', '10:20', '10:25', 'Now'];

    // Real data handling mock
    let flowData = [45, 52, 38, 65, 59, 48, currentLanes.reduce((acc, l) => acc + l.vehicleCount, 0) || 55];

    if (historyData && historyData.length >= 7) {
        flowData = historyData.slice(0, 7).reverse().map(h =>
            h.lanes.reduce((acc, l) => acc + l.vehicleCount, 0)
        );
    }

    const lineData = {
        labels,
        datasets: [
            {
                label: 'Total Vehicle Flow',
                data: flowData,
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.15)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#0B0F19',
                pointBorderColor: '#3b82f6',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                pointHoverBackgroundColor: '#fff',
            }
        ]
    };

    const lineOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                titleColor: '#fff',
                bodyColor: '#cbd5e1',
                borderColor: 'rgba(59, 130, 246, 0.3)',
                borderWidth: 1,
                padding: 10,
                displayColors: false,
                callbacks: {
                    label: (context) => `${context.parsed.y} Vehicles`
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: 'rgba(255,255,255,0.03)', drawBorder: false },
                border: { display: false },
                ticks: { font: { size: 11 } }
            },
            x: {
                grid: { display: false },
                border: { display: false },
                ticks: { font: { size: 11 } }
            }
        }
    };

    // 2. Bar Chart: Vehicle Types Breakdown
    const typesAcc = { car: 0, bus: 0, truck: 0, motorcycle: 0 };
    currentLanes.forEach(l => {
        if (l.vehicleTypes) {
            typesAcc.car += l.vehicleTypes.car || 0;
            typesAcc.bus += l.vehicleTypes.bus || 0;
            typesAcc.truck += l.vehicleTypes.truck || 0;
            typesAcc.motorcycle += l.vehicleTypes.motorcycle || 0;
        }
    });

    // Mock data if 0
    if (typesAcc.car === 0) { typesAcc.car = 24; typesAcc.bus = 3; typesAcc.truck = 2; typesAcc.motorcycle = 6; }

    const barData = {
        labels: ['Cars', 'Buses', 'Trucks', 'Motorcycles'],
        datasets: [
            {
                label: 'Vehicle Types',
                data: [typesAcc.car, typesAcc.bus, typesAcc.truck, typesAcc.motorcycle],
                backgroundColor: [
                    'rgba(59, 130, 246, 0.9)', // blue
                    'rgba(245, 158, 11, 0.9)', // amber
                    'rgba(239, 68, 68, 0.9)',  // red
                    'rgba(16, 185, 129, 0.9)', // green
                ],
                hoverBackgroundColor: [
                    '#60a5fa',
                    '#fbbf24',
                    '#f87171',
                    '#34d399',
                ],
                borderRadius: 8,
                borderWidth: 0,
                barThickness: 'flex',
                maxBarThickness: 40
            }
        ]
    };

    const barOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                titleColor: '#fff',
                bodyColor: '#cbd5e1',
                padding: 10,
                displayColors: true,
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: 'rgba(255,255,255,0.03)', drawBorder: false },
                border: { display: false },
                ticks: { font: { size: 11 } }
            },
            x: {
                grid: { display: false },
                border: { display: false },
                ticks: { font: { size: 12, weight: 'bold' } }
            }
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="h-[280px]">
                <div className="flex justify-between items-end mb-6">
                    <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider">Traffic Flow Analysis</h3>
                    <span className="text-xs bg-blue-500/10 text-blue-400 px-2 py-1 rounded border border-blue-500/20">Past 30 Mins</span>
                </div>
                <div className="h-[85%]"><Line data={lineData} options={lineOptions} /></div>
            </div>
            <div className="h-[280px]">
                <div className="flex justify-between items-end mb-6">
                    <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider">Current Vehicle Composition</h3>
                    <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded border border-emerald-500/20">Live Snapshot</span>
                </div>
                <div className="h-[85%]"><Bar data={barData} options={barOptions} /></div>
            </div>
        </div>
    );
}
