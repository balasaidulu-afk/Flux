const express = require('express');
const cors = require('cors');
const Groq = require("groq-sdk");

const app = express();
app.use(cors());
app.use(express.json());

// 1. Setup Groq using the Environment Variable
const groq = new Groq({ 
    apiKey: process.env.GROQ_API_KEY 
});

// 2. Health Check (Helps keep the server awake for free)
app.get('/health', (req, res) => {
    res.status(200).send('Flux Server is Online 🚀');
});

// 3. The Main AI Route
app.post('/ask', async (req, res) => {
    try {
        const { prompt } = req.body;
        
        const chatCompletion = await groq.chat.completions.create({
            messages: [{ role: "user", content: prompt }],
            model: "llama-3.3-70b-versatile",
        });

        const aiText = chatCompletion.choices[0]?.message?.content || "";
        res.json({ text: aiText });
    } catch (error) {
        console.error("❌ Groq Error:", error.message);
        res.status(500).json({ text: "The Brain is resting. Try again in a minute." });
    }
});

// 4. Start Server (Uses Render's Port or 3000 locally)
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Flux Backend live on port ${PORT}`);
});