import http from "node:http";
import { URL } from "node:url";
import { mock } from "./mock.js";
const PORT = Number(process.env.PORT ?? 8081);
const TOKEN = process.env.BOT_TOKEN ?? "123456:TEST";
function send(res, body) {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: true, result: body }));
}
function err(res, desc) {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: false, description: desc }));
}
const server = http.createServer(async (req, res) => {
    const url = new URL(req.url ?? "/", `http://localhost:${PORT}`);
    const m = url.pathname.match(/^\/bot[^/]+\/(\w+)$/);
    if (!m) {
        err(res, "Not found");
        return;
    }
    const method = m[1];
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => {
        let params = {};
        try {
            params = raw ? JSON.parse(raw) : {};
        }
        catch { /* ignore */ }
        mock.record(method, params);
        switch (method) {
            case "getMe":
                send(res, mock.getMe());
                break;
            case "getUpdates":
                send(res, mock.getUpdates(params.offset));
                break;
            case "sendMessage":
                send(res, mock.sendMessage(params));
                break;
            case "deleteMessage":
                send(res, true);
                break;
            case "answerCallbackQuery":
                send(res, true);
                break;
            case "setWebhook":
            case "deleteWebhook":
                send(res, true);
                break;
            case "getWebhookInfo":
                send(res, { url: "", has_custom_certificate: false, pending_update_count: 0 });
                break;
            default:
                send(res, { method, echoed: params });
        }
    });
});
server.listen(PORT, () => {
    console.log(`Mock Telegram Bot API listening on http://localhost:${PORT}`);
    console.log(`Use base URL: http://localhost:${PORT}/bot${TOKEN}`);
});
