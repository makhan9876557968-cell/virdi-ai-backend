const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors()); // Flutter Web ਲਈ ਇਹ ਬਹੁਤ ਜ਼ਰੂਰੀ ਹੈ

app.get('/', (req, res) => {
    res.send("Virdi AI Server is Running...");
});

app.post('/generate-mcqs', async (req, res) => {
    try {
        const { prompt, limit } = req.body;

        const response = await axios.post(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                model: "llama-3.3-70b-versatile",
                messages: [
                    {
                        role: "system",
                        content: `You are Virdi Coaching AI Teacher. Expert in Punjab Teaching Exams. Create exactly ${limit} MCQs in Punjabi language. Format: Question, 4 Options (A, B, C, D), and Answer Key at the end.`
                    },
                    {
                        role: "user",
                        content: `Topic: ${prompt}`
                    }
                ],
                temperature: 0.7
            },
            {
                headers: {
                    'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        res.json({ success: true, data: response.data.choices[0].message.content });

    } catch (error) {
        console.error("Error details:", error.response ? error.response.data : error.message);
        res.status(500).json({ success: false, error: "AI Server Busy" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is live on port ${PORT}`);
});