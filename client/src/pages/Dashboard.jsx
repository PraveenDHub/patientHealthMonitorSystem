import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StatCard from '../components/StatCard';
import PatientList from '../components/PatientList';
import UploadSection from '../components/UploadSection';
import RecentAlerts from '../components/RecentAlerts';
import PatientDetail from '../components/PatientDetail';

const Dashboard = () => {
    const [stats, setStats] = useState({ total: 0, critical: 0, warning: 0, normal: 0 });
    const [recentAlerts, setRecentAlerts] = useState([]);
    const [patients, setPatients] = useState([]);
    const [view, setView] = useState('dashboard');
    const [selectedId, setSelectedId] = useState(null);

    const fetchData = async () => {
        try {
            const statsRes = await axios.get('http://localhost:5000/api/dashboard');
            setStats(statsRes.data.stats);
            setRecentAlerts(statsRes.data.recentAlerts);

            const patientsRes = await axios.get('http://localhost:5000/api/patients');
            setPatients(patientsRes.data);
        } catch (e) { console.error('Error fetching data:', e); }
    };

    useEffect(() => { fetchData(); }, []);

    // Poll for updates
    useEffect(() => {
        const interval = setInterval(fetchData, 5000);
        return () => clearInterval(interval);
    }, []);

    const handleSelectPatient = (id) => {
        setSelectedId(id);
        setView('patient');
    };

    const handleBack = () => {
        setView('dashboard');
        setSelectedId(null);
        fetchData();
    };

    if (view === 'patient') {
        return (
            <div className="container">
                <PatientDetail patientId={selectedId} onBack={handleBack} />
            </div>
        );
    }

    return (
        <div className="container">
            <div className="dashboard-grid">
                <StatCard title="Total Patients" value={stats.total} type="users" />
                <StatCard title="Critical Condition" value={stats.critical} type="critical" />
                <StatCard title="Warning Status" value={stats.warning} type="warning" />
                <StatCard title="Stable" value={stats.normal} type="normal" />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
                <div style={{ flex: '2 1 600px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <PatientList patients={patients} onSelect={handleSelectPatient} />
                </div>
                <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <UploadSection onUploadSuccess={fetchData} />
                    <RecentAlerts alerts={recentAlerts} />
                </div>
            </div>
        </div>
    );
};
export default Dashboard;
