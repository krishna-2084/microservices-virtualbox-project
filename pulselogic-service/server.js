const express = require('express');
const app = express();
const PORT = 4000;

app.get('/api/info', (req, res) => {
    res.json({
        service: "PulseLogic",
        role: "Secondary Microservice",
        message: "Data successfully served from RaleyBridge VM",
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`⚡ PulseLogic running on port ${PORT}`);
});
