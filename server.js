const express = require("express");

const app = express();

// Azure provides the PORT environment variable
const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Hello from Node.js application running on Azure App Service!");
});

app.get("/health", (req, res) => {
    res.json({
        status: "OK",
        message: "Application is healthy"
    });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
