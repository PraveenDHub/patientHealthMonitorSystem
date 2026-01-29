import React, { useState } from 'react';
import axios from 'axios';
import { Upload, Check, AlertCircle } from 'lucide-react';

const UploadSection = ({ onUploadSuccess }) => {
    const [file, setFile] = useState(null);
    const [status, setStatus] = useState('idle'); // idle, uploading, success, error

    const handleFileChange = (e) => {
        if (e.target.files[0]) setFile(e.target.files[0]);
    };

    const handleUpload = async () => {
        if (!file) return;
        setStatus('uploading');
        const formData = new FormData();
        formData.append('file', file);

        try {
            await axios.post('http://localhost:5000/api/upload', formData);
            setStatus('success');
            onUploadSuccess();
            setTimeout(() => { setStatus('idle'); setFile(null); }, 3000);
        } catch (e) {
            console.error(e);
            setStatus('error');
            setTimeout(() => setStatus('idle'), 3000);
        }
    };

    return (
        <div className="card" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Upload Patient Data</h3>
            <div style={{ padding: '2rem', border: '2px dashed var(--border-color)', borderRadius: '0.5rem', textAlign: 'center', position: 'relative' }}>
                <input
                    type="file"
                    accept=".csv,.json"
                    onChange={handleFileChange}
                    style={{ position: 'absolute', width: '100%', height: '100%', top: 0, left: 0, opacity: 0, cursor: 'pointer' }}
                />
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <Upload size={32} color="var(--text-secondary)" />
                    <div style={{ color: 'var(--text-secondary)' }}>
                        {file ? file.name : 'Click to upload CSV or JSON'}
                    </div>
                </div>
            </div>

            {file && (
                <button
                    className="btn btn-primary"
                    style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}
                    onClick={handleUpload}
                    disabled={status === 'uploading'}
                >
                    {status === 'uploading' ? 'Uploading...' : 'Process Data'}
                </button>
            )}

            {status === 'success' && <div style={{ color: '#10b981', marginTop: '0.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}><Check size={16} /> Upload Successful</div>}
            {status === 'error' && <div style={{ color: '#ef4444', marginTop: '0.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}><AlertCircle size={16} /> Upload Failed</div>}
        </div>
    );
};

export default UploadSection;
