import React from 'react';
import { Eye } from 'lucide-react';

const PatientList = ({ patients, onSelect }) => {
    return (
        <div className="card">
            <h3 style={{ marginBottom: '1.5rem' }}>Patient Directory</h3>
            <div style={{ overflowX: 'auto' }}>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Status</th>
                            <th>Last Update</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {patients.map(p => (
                            <tr key={p.patientId}>
                                <td>{p.patientId}</td>
                                <td>{p.name}</td>
                                <td>{p.age}</td>
                                <td>
                                    <span className={`status-badge status-${p.latestStatus}`}>
                                        {p.latestStatus}
                                    </span>
                                </td>
                                <td style={{ color: 'var(--text-secondary)' }}>
                                    {p.lastUpdated ? new Date(p.lastUpdated).toLocaleDateString() : 'N/A'}
                                </td>
                                <td>
                                    <button className="btn" style={{ padding: '0.5rem', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }} onClick={() => onSelect(p.patientId)}>
                                        <Eye size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {patients.length === 0 && (
                            <tr>
                                <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                                    No patients found. Upload data to get started.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PatientList;
