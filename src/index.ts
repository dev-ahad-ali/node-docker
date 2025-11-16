import express from "express";

const app = express();
const port = process.env.PORT || 5000;

app.get("/", (req, res) => {
    res.send("Hello from test node app for docker");
});

app.get("/ping", (_, res) => {
    res.send("pong");
});

const server = app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});

process.on("SIGTERM", () => {
    console.debug("SIGTERM signal received: closing HTTP server");
    server.close(() => {
        console.debug("HTTP server closed");
    });
});
