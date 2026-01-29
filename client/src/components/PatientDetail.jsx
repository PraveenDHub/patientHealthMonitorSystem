import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ArrowLeft, User } from 'lucide-react';
import HealthChart from './HealthChart';

const PatientDetail = ({ patientId, onBack }) => {
    const [patient, setPatient] = useState(null);

    useEffect(() => {
        const fetchPatient = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/patient/${patientId}`);
                setPatient(res.data);
            } catch (e) {
                console.error(e);
            }
        };
        if (patientId) fetchPatient();
    }, [patientId]);

    if (!patient) return <div className="text-center p-8">Loading...</div>;

    // Sort by timestamp asc for charts
    const chartData = [...patient.vitals].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

    return (
        <div className="fade-in">
            <button onClick={onBack} className="btn" style={{ marginBottom: '1rem', color: 'var(--text-secondary)', background: 'transparent' }}>
                <ArrowLeft size={20} /> Back to Dashboard
            </button>

            <div className="card" style={{ marginBottom: '1.5rem', display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ background: 'var(--bg-primary)', padding: '1rem', borderRadius: '50%' }}>
                    <User size={40} color="var(--accent-blue)" />
                </div>
                <div>
                    <h1 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{patient.name}</h1>
                    <div style={{ color: 'var(--text-secondary)' }}>
                        ID: {patient.patientId} • {patient.age} Years • {patient.gender}
                    </div>
                </div>
                <div style={{ marginLeft: 'auto' }}>
                    <span className={`status-badge status-${patient.vitals[0]?.status || 'Normal'}`} style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                        {patient.vitals[patient.vitals.length - 1]?.status || 'Unknown'}
                    </span>
                </div>
            </div>

            <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                <HealthChart title="Heart Rate (BPM)" data={chartData} dataKey="heartRate" color="#f59e0b" />
                <HealthChart title="Temperature (°C)" data={chartData} dataKey="temperature" color="#ef4444" />
                <HealthChart title="SpO2 (%)" data={chartData} dataKey="spo2" color="#10b981" />
            </div>

            <div className="card">
                <h3>Vitals History</h3>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Time</th>
                            <th>Heart Rate</th>
                            <th>Temperature</th>
                            <th>SpO2</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[...patient.vitals].reverse().slice(0, 20).map((v, i) => (
                            <tr key={i}>
                                <td>{new Date(v.timestamp).toLocaleString()}</td>
                                <td>{v.heartRate} BPM</td>
                                <td>{v.temperature} °C</td>
                                <td>{v.spo2} %</td>
                                <td><span className={`status-badge status-${v.status}`}>{v.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
export default PatientDetail;
