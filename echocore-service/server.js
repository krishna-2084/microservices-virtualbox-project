// Import express
const express = require('express');

// Create app
const app = express();
const PORT = 3000;

// Health check
app.get('/api/status', (req, res) => {
    res.json({
        service: "EchoCore",
        status: "Online"
    });
});

// Greeting API
app.get('/api/greet', (req, res) => {
    const name = req.query.name || "Guest";
    res.json({
        message: `Hello ${name}`,
        from: "EchoCore VM"
    });
});

// Microservice call to VM-2 (PulseLogic)
app.get('/api/pulse-check', async (req, res) => {
    try {
        const response = await fetch('http://192.168.56.103:4000/api/info');
        const data = await response.json();

        res.json({
            gateway: "EchoCore",
            downstream_service: "PulseLogic",
            response: data
        });
    } catch (error) {
        res.status(500).json({
            error: "PulseLogic service unreachable",
            details: error.message
        });
    }
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 EchoCore running on port ${PORT}`);
});
