const express = require('express');
const app = express();

app.use(express.json());

let transfers = [];

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Ziraat → M-Pesa (Personal)</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body style="font-family:sans-serif;padding:20px">
        <h2>Ziraat → M-Pesa</h2>
        <input id="amount" type="number" placeholder="Amount in TRY" />
        <br/><br/>
        <button onclick="send()">Send</button>
        <p id="msg"></p>

        <script>
          function send() {
            const amount = document.getElementById('amount').value;
            fetch('/send', {
              method: 'POST',
              headers: {'Content-Type': 'application/json'},
              body: JSON.stringify({ amount })
            })
            .then(res => res.json())
            .then(data => {
              document.getElementById('msg').innerText = data.message;
            });
          }
        </script>
      </body>
    </html>
  `);
});

app.post('/send', (req, res) => {
  const { amount } = req.body;
  transfers.push({ amount, date: new Date() });
  res.json({ message: 'Transfer recorded (personal use)' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server running'));
