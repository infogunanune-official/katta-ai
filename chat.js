import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const history = [];

console.log("Conversational AI ready (running free, locally via Ollama). Type 'exit' to quit.\n");

function askQuestion() {
  rl.question('You: ', async (input) => {
    if (input.trim().toLowerCase() === 'exit') {
      rl.close();
      return;
    }

    history.push({ role: 'user', content: input });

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

      console.log(`AI: ${reply}\n`);
      history.push({ role: 'assistant', content: reply });
    } catch (err) {
      console.error('Error:', err.message);
    }

    askQuestion();
  });
}

askQuestion();