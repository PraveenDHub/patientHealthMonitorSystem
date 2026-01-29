import React from 'react';
import { AlertTriangle, Info, XCircle } from 'lucide-react';

const RecentAlerts = ({ alerts = [] }) => {
    return (
        <div className="card" style={{ height: '100%', maxHeight: '400px', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ marginBottom: '1rem' }}>Recent Alerts</h3>
            {alerts.length === 0 ? (
                <div style={{ color: 'var(--text-secondary)', textAlign: 'center', marginTop: '2rem' }}>No recent alerts</div>
            ) : (
                <div style={{ overflowY: 'auto', flex: 1 }}>
                    {alerts.map((alert, idx) => (
                        <div key={idx} className="fade-in" style={{
                            display: 'flex',
                            gap: '1rem',
                            padding: '0.75rem',
                            marginBottom: '0.75rem',
                            borderRadius: '0.5rem',
                            background: alert.type === 'Critical' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                            borderLeft: `4px solid ${alert.type === 'Critical' ? '#ef4444' : '#f59e0b'}`
                        }}>
                            <div>
                                {alert.type === 'Critical' ? <XCircle size={20} color="#ef4444" /> : <AlertTriangle size={20} color="#f59e0b" />}
                            </div>
                            <div>
                                <div style={{ fontWeight: 500 }}>{alert.message}</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                                    {alert.patientName} • {new Date(alert.timestamp).toLocaleString()}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
export default RecentAlerts;
