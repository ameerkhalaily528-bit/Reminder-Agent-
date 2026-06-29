# WhatsApp Chatbot Backend

A minimal WhatsApp chatbot backend built with Node.js, Express, and Twilio. Incoming messages are echoed back to the sender using TwiML.

## Setup

1. Install dependencies:

```bash
npm install
```

2. (Optional) Create a `.env` file to set the server port:

```bash
PORT=3000
```

3. Start the server:

```bash
npm start
```

The server listens on `http://localhost:3000` by default.

## Webhook

Twilio sends incoming WhatsApp messages to:

```
POST /webhook
```

The endpoint reads the message body from Twilio's `Body` field and replies with TwiML that echoes the same text.

## Local testing with Twilio

To receive real WhatsApp messages locally, expose your server with a tunnel (for example [ngrok](https://ngrok.com/)):

```bash
ngrok http 3000
```

Then set your Twilio WhatsApp sandbox **"When a message comes in"** webhook URL to:

```
https://<your-ngrok-url>/webhook
```

Make sure the HTTP method is set to **POST**.
