import React from 'react';
import { Activity, AlertTriangle, Users, CheckCircle } from 'lucide-react';

const icons = {
    users: Users,
    critical: AlertTriangle,
    warning: Activity, // or similar
    normal: CheckCircle
};

const colors = {
    users: 'text-blue-500', // mapped in CSS via style
    critical: '#ef4444',
    warning: '#f59e0b',
    normal: '#10b981'
};

const StatCard = ({ title, value, type }) => {
    const Icon = icons[type] || Activity;
    const color = colors[type];

    return (
        <div className="card fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="stat-label">{title}</span>
                <Icon size={20} color={color} />
            </div>
            <div className="stat-value">{value}</div>
        </div>
    );
};

export default StatCard;
