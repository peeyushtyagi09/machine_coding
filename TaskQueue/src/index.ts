import express from "express";
import redis from "./redis.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("URL Shortener API is running!");
});

app.get("/test-redis", async (req, res) => {
    await redis.set("message", "hello from TypeScript");

    const value = await redis.get("message");

    res.json({
        message: value
    });
});

const PORT = 3000;
app.listen(PORT,() => {
    console.log(`Server running on port ${PORT}`);
});
