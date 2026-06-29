require('dotenv').config();

const express = require('express');
const twilio = require('twilio');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: false }));

app.post('/webhook', (req, res) => {
  const userMessage = req.body.Body || '';

  const twiml = new twilio.twiml.MessagingResponse();
  twiml.message(userMessage);

  res.type('text/xml');
  res.send(twiml.toString());
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
