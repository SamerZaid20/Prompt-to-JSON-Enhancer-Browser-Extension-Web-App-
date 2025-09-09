import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Helper: تحويل prompt إلى JSON منظم
function promptToJSON(prompt) {
  return {
    context: "General AI prompt",
    problem: "Transform user input into structured format",
    input: prompt,
    expected_output: "Structured JSON with context, problem, and input",
    timestamp: new Date().toISOString()
  };
}

// Route لواجهة الويب
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Prompt-to-JSON Enhancer</title>
      <style>
        body { font-family: Arial; margin: 40px; background: #f4f4f4; }
        form { background: #fff; padding: 20px; border-radius: 10px; width: 400px; }
        textarea, input { width: 100%; margin-bottom: 15px; padding: 10px; border-radius: 5px; border: 1px solid #ccc; }
        button { padding: 10px 15px; background: #0078d7; color: #fff; border: none; border-radius: 5px; cursor: pointer; }
        button:hover { background: #005bb5; }
      </style>
    </head>
    <body>
      <h1>📄 Prompt-to-JSON Enhancer</h1>
      <form id="promptForm">
        <label>Enter your prompt:</label><br>
        <textarea id="promptInput" rows="5"></textarea><br>
        <button type="submit">Enhance to JSON</button>
      </form>
      <pre id="result" style="background:#eee; padding:15px; margin-top:20px; border-radius:5px;"></pre>

      <script>
        const form = document.getElementById("promptForm");
        form.addEventListener("submit", async (e) => {
          e.preventDefault();
          const prompt = document.getElementById("promptInput").value;
          const res = await fetch("/enhance", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt })
          });
          const data = await res.json();
          document.getElementById("result").textContent = JSON.stringify(data, null, 2);
        });
      </script>
    </body>
    </html>
  `);
});

// Route لتحويل prompt إلى JSON
app.post("/enhance", (req, res) => {
  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ error: "Prompt is required" });

  const enhancedJSON = promptToJSON(prompt);
  res.json(enhancedJSON);
});

// تشغيل السيرفر
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
