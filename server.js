const express = require('express');
const os = require('os');
const app = express();

// OpenShift strictly requires port 8080 by default
const port = 8080;

app.get('/', (req, res) => {
    res.status(200).json({
        deploymentStatus: "Success! 🚀",
        environment: "Red Hat OpenShift Sandbox",
        podHealth: {
            status: "Active & Running",
            architecture: os.arch(),
            platform: os.platform(),
            freeMemory: `${(os.freemem() / 1024 / 1024).toFixed(2)} MB`,
            totalMemory: `${(os.totalmem() / 1024 / 1024).toFixed(2)} MB`,
            systemUptime: `${os.uptime()} seconds`
        },
        message: "Ready for enterprise cloud tasks!"
    });
});

// Binding to 0.0.0.0 is crucial for OpenShift routing
app.listen(port, '0.0.0.0', () => {
    console.log(`Health Monitor API is running on port ${port}`);
});