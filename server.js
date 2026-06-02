const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const OpenAI = require("openai");

const app = express();

app.use(cors());
app.use(bodyParser.json());

const openai = new OpenAI({
    apiKey: "your API key"

app.post("/chat", async (req, res) => {

    const userMessage = req.body.message;

    try {

        const response = await openai.chat.completions.create({

            model: "gpt-4o-mini",

            messages: [
                {
                    role: "system",
                    content:
                    "You are a fake news detection assistant. Tell whether the news is likely REAL or FAKE with a short explanation."
                },

                {
                    role: "user",
                    content: userMessage
                }
            ]
        });

        res.json({
            reply: response.choices[0].message.content
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: "OpenAI API failed"
        });
    }
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});