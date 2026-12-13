# telegram-bot-tester

Mock Telegram Bot API server + test helpers for bot testing.

## Features

- Drop-in mock of Bot API endpoints
- Request/response recording
- Webhook simulation
- Vitest/Jest helpers (planned)

## Quick start

```bash
npm install
PORT=8081 BOT_TOKEN=123456:TEST npm run dev
# point your bot to http://localhost:8081/bot<TOKEN>
```

## License

MIT