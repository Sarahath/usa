const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data', 'submissions.json');

app.use(cors());
app.use(express.json());

// Serve static files for client and admin
app.use('/client', express.static(path.join(__dirname, 'client')));
app.use('/admin', express.static(path.join(__dirname, 'admin')));

// Redirect root to client
app.get('/', (req, res) => {
    res.redirect('/client');
});

// Helper to read data
const readData = () => {
    if (!fs.existsSync(DATA_FILE)) {
        return [];
    }
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data || '[]');
};

// API: Get all submissions
app.get('/api/submissions', (req, res) => {
    try {
        const data = readData();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: 'Failed to read data' });
    }
});

// API: Submit new form data
app.post('/api/submissions', (req, res) => {
    try {
        const data = readData();
        const newEntry = {
            id: Date.now(),
            name: req.body.name,
            className: req.body.className,
            department: req.body.department,
            timestamp: new Date().toISOString()
        };
        data.push(newEntry);
        
        // Ensure data directory exists
        const dir = path.dirname(DATA_FILE);
        if (!fs.existsSync(dir)){
            fs.mkdirSync(dir, { recursive: true });
        }
        
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
        res.status(201).json({ message: 'Submission saved successfully', entry: newEntry });
    } catch (err) {
        res.status(500).json({ error: 'Failed to save data' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Client App: http://localhost:${PORT}/client`);
    console.log(`Admin Dashboard: http://localhost:${PORT}/admin`);
});
