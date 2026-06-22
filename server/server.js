const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const Message = require("./models/Message");

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  const { userId, message } = req.body;

  try {
    // Save USER message
    await Message.create({
      userId,
      role: "user",
      content: message,
    });

    // AI reply (temporary for now)
    const aiResult = await fetch("http://localhost:11434/api/generate", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    model: "llama3",
    prompt: message,
    stream: false
  })
});

const data = await aiResult.json();
const aiResponse = data.response;
    // Save AI message
    await Message.create({
      userId,
      role: "assistant",
      content: aiResponse,
    });

    res.json({ reply: aiResponse });

  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.get("/", (req, res) => {
  res.send("Backend is running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});