const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Read configuration from environment variables
const greeting = process.env.GREETING_MESSAGE || "Hello, World!";
const apiKey = process.env.SECRET_API_KEY || "No secret found!";

app.get('/', (req, res) => {
    res.send(`
    <h1>Welcome to the Helm-Deployed App!</h1>
    <p><strong>Greeting from ConfigMap:</strong> ${greeting}</p>
    <p><strong>API Key from Secret:</strong> ${apiKey}</p>
    <p><em>Note: Displaying secrets is for demo purposes only. Never do this in production!</em></p>
    `);
});

app.get('/healthz', (req, res) => {
    res.status(200).send('OK');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});