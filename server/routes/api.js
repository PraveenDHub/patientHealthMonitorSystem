const express = require('express');
const router = express.Router();
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');
const Patient = require('../models/Patient');

const upload = multer({ dest: 'uploads/' });

// Helper to determine status
const checkHealthStatus = (hr, temp, spo2) => {
    let status = 'Normal';
    let alerts = [];

    // Critical checks
    if (hr < 50 || hr > 120 || temp < 35 || temp > 39 || spo2 < 90) {
        status = 'Critical';
    } else if ((hr < 60 || hr > 100) || (temp < 36 || temp > 38) || spo2 < 95) {
        status = 'Warning';
    }

    // Generate specific alert messages
    if (hr > 120) alerts.push({ type: 'Critical', message: `Critical Heat Rate: ${hr} BPM` });
    else if (hr > 100) alerts.push({ type: 'Warning', message: `High Heart Rate: ${hr} BPM` });

    if (temp > 39) alerts.push({ type: 'Critical', message: `Critical Fever: ${temp}°C` });
    else if (temp > 38) alerts.push({ type: 'Warning', message: `High Temperature: ${temp}°C` });

    if (spo2 < 90) alerts.push({ type: 'Critical', message: `Critical Low SpO2: ${spo2}%` });
    else if (spo2 < 95) alerts.push({ type: 'Warning', message: `Low SpO2: ${spo2}%` });

    return { status, alerts };
};

// Process Data Function
const processData = async (data) => {
    // Expected format: { patientId, name, age, gender, heartRate, temperature, spo2, timestamp }
    // or Array of such objects
    const records = Array.isArray(data) ? data : [data];

    for (const record of records) {
        const { patientId, name, age, gender, heartRate, temperature, spo2, timestamp } = record;

        if (!patientId || !heartRate) continue;

        const { status, alerts } = checkHealthStatus(Number(heartRate), Number(temperature), Number(spo2));

        const vitalEntry = {
            timestamp: timestamp ? new Date(timestamp) : new Date(),
            heartRate: Number(heartRate),
            temperature: Number(temperature),
            spo2: Number(spo2),
            status
        };

        const alertEntries = alerts.map(a => ({
            message: a.message,
            type: a.type,
            timestamp: vitalEntry.timestamp
        }));

        let patient = await Patient.findOne({ patientId });
        if (!patient) {
            patient = new Patient({
                patientId,
                name: name || 'Unknown',
                age: age || 0,
                gender: gender || 'Unknown',
                vitals: [],
                alerts: []
            });
        }

        patient.vitals.push(vitalEntry);
        patient.alerts.push(...alertEntries);

        // sorting vitals by date just in case
        patient.vitals.sort((a, b) => b.timestamp - a.timestamp);

        await patient.save();
    }
};

router.post('/upload', upload.single('file'), async (req, res) => {
    console.log('Upload request received');
    try {
        if (!req.file) {
            console.error('No file uploaded');
            return res.status(400).json({ error: 'No file uploaded' });
        }
        console.log('File uploaded:', req.file.originalname, 'Mimetype:', req.file.mimetype);

        const results = [];
        const filePath = req.file.path;
        const mimeType = req.file.mimetype;

        if (req.file.originalname.endsWith('.json') || mimeType === 'application/json') {
            const data = fs.readFileSync(filePath, 'utf8');
            const jsonData = JSON.parse(data);
            await processData(jsonData);
            fs.unlinkSync(filePath);
            return res.json({ message: 'JSON data processed successfully' });
        } else {
            // Assume CSV
            fs.createReadStream(filePath)
                .pipe(csv())
                .on('data', (data) => results.push(data))
                .on('end', async () => {
                    try {
                        await processData(results);
                        fs.unlinkSync(filePath);
                        res.json({ message: 'CSV data processed successfully' });
                    } catch (err) {
                        console.error('Error processing CSV data:', err);
                        res.status(500).json({ error: 'Failed to process data: ' + err.message });
                    }
                });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/patients', async (req, res) => {
    try {
        const patients = await Patient.find({}, 'patientId name age gender vitals.status vitals.timestamp').sort({ 'vitals.timestamp': -1 });
        // Aggregation could be better but this is simple MERN
        // Return latest status for each
        const summary = patients.map(p => {
            const latestVital = p.vitals[0]; // Assuming sorted desc in push or manually sorted
            // Actually we sorted in processData but only for the newly added. To be safe, we should grab the last one inserted or sort.
            // Let's rely on the fact that we push recent data. But 'processData' sorts.
            // Wait, Mongoose subdocuments array sort might not persist unless we save it that way.
            // Let's filter in memory for now.
            const sortedVitals = p.vitals.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
            return {
                patientId: p.patientId,
                name: p.name,
                age: p.age,
                latestStatus: sortedVitals[0]?.status || 'Unknown',
                lastUpdated: sortedVitals[0]?.timestamp
            };
        });
        res.json(summary);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/patient/:id', async (req, res) => {
    try {
        const patient = await Patient.findOne({ patientId: req.params.id });
        if (!patient) return res.status(404).json({ error: 'Patient not found' });
        res.json(patient);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/dashboard', async (req, res) => {
    // Return aggregated stats
    try {
        const totalPatients = await Patient.countDocuments();
        const critical = await Patient.countDocuments({ 'vitals.0.status': 'Critical' }); // Rough check, not accurate if vitals not sorted

        // Better way: get all and calc in JS for small dataset
        const patients = await Patient.find();
        let criticalCount = 0;
        let warningCount = 0;
        let normalCount = 0;
        let recentAlerts = [];

        patients.forEach(p => {
            if (p.vitals.length > 0) {
                // Find latest vital
                const latest = p.vitals.reduce((a, b) => new Date(a.timestamp) > new Date(b.timestamp) ? a : b);
                if (latest.status === 'Critical') criticalCount++;
                else if (latest.status === 'Warning') warningCount++;
                else normalCount++;
            }
            if (p.alerts.length > 0) {
                // Get recent alerts
                p.alerts.forEach(a => {
                    recentAlerts.push({
                        patientName: p.name,
                        message: a.message,
                        type: a.type,
                        timestamp: a.timestamp
                    });
                });
            }
        });

        // Sort alerts
        recentAlerts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

        res.json({
            stats: { total: totalPatients, critical: criticalCount, warning: warningCount, normal: normalCount },
            recentAlerts: recentAlerts.slice(0, 10)
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
