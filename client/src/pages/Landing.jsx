import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, ShieldCheck, Heart } from 'lucide-react';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="fade-in">
            {/* Hero Section */}
            <section style={{
                height: '80vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                background: 'radial-gradient(circle at center, rgba(59, 130, 246, 0.1) 0%, transparent 70%)'
            }}>
                <h1 className="hero-text-glow" style={{ fontSize: '4rem', fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.1 }}>
                    Next-Gen <br />
                    <span style={{
                        background: 'linear-gradient(to right, var(--accent-blue), var(--accent-purple))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>Patient Monitoring</span>
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', marginBottom: '2.5rem' }}>
                    Advanced health analytics, real-time alerts, and comprehensive patient history tracking in one professional dashboard. Software-only solution.
                </p>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                        onClick={() => navigate('/login')}
                        className="btn btn-primary"
                        style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}
                    >
                        Get Started
                    </button>
                    <button
                        onClick={() => navigate('/register')}
                        className="btn"
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', padding: '1rem 2.5rem', fontSize: '1.1rem' }}
                    >
                        Create Account
                    </button>
                </div>
            </section>

            {/* Features Preview */}
            <section style={{ padding: '4rem 2rem', background: 'var(--bg-secondary)' }}>
                <div className="container dashboard-grid">
                    <div className="card glass-card" style={{ textAlign: 'center', padding: '2rem' }}>
                        <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                            <Activity size={40} color="var(--accent-blue)" />
                        </div>
                        <h3>Real-Time Vitals</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>Visualize Heart Rate, Temperature, and SpO2 with interactive charts.</p>
                    </div>
                    <div className="card glass-card" style={{ textAlign: 'center', padding: '2rem' }}>
                        <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                            <ShieldCheck size={40} color="var(--status-normal)" />
                        </div>
                        <h3>Smart Alerts</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>Automatic detection of critical conditions with instant warning system.</p>
                    </div>
                    <div className="card glass-card" style={{ textAlign: 'center', padding: '2rem' }}>
                        <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                            <Heart size={40} color="var(--status-critical)" />
                        </div>
                        <h3>Patient History</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>Track long-term health trends and store detailed patient records.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Landing;
