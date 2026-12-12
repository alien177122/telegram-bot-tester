const state = {
    me: { id: 1, is_bot: true, first_name: "TestBot", username: "test_bot" },
    updates: [],
    messages: [],
    requests: [],
};
let nextMsgId = 100;
let nextUpdateId = 1;
export const mock = {
    getMe: () => state.me,
    getUpdates: (offset) => {
        const filtered = offset ? state.updates.filter((u) => u.update_id >= offset) : state.updates;
        return filtered;
    },
    addUpdate: (u) => { state.updates.push(u); },
    sendMessage: (params) => {
        const msg = { message_id: nextMsgId++, chat_id: params.chat_id, text: params.text, date: Math.floor(Date.now() / 1000) };
        state.messages.push(msg);
        return msg;
    },
    getSentMessages: () => state.messages,
    record: (method, params) => state.requests.push({ method, params, ts: Date.now() }),
    getRequests: () => state.requests,
    reset: () => { state.updates = []; state.messages = []; state.requests = []; nextMsgId = 100; nextUpdateId = 1; },
    pushMessage: (chatId, userId, text) => {
        state.updates.push({
            update_id: nextUpdateId++,
            message: { message_id: nextMsgId++, date: Math.floor(Date.now() / 1000), chat: { id: chatId, type: "private" }, from: { id: userId, is_bot: false, first_name: "User" }, text },
        });
    },
};
