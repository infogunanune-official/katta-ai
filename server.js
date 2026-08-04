import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public')); // serves our website files

// Keep conversation history in memory
let history = [];

app.post('/chat', async (req, res) => {
  const userMessage = req.body.message;
  history.push({ role: 'user', content: userMessage });

  try {
    const response = await fetch('http://localhost:11434/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'llama3.2',
        messages: history,
        stream: false,
      }),
    });

    const data = await response.json();
    const reply = data.message.content;

    history.push({ role: 'assistant', content: reply });
    res.json({ reply });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running! Open http://localhost:${PORT} in your browser`);
});