export interface RecordedRequest { method: string; params: unknown; ts: number; }

const state = {
  me: { id: 1, is_bot: true, first_name: "TestBot", username: "test_bot" },
  updates: [] as unknown[],
  messages: [] as { chat_id: number; text: string; message_id: number }[],
  requests: [] as RecordedRequest[],
};

let nextMsgId = 100;
let nextUpdateId = 1;

export const mock = {
  getMe: () => state.me,
  getUpdates: (offset?: number) => {
    const filtered = offset ? state.updates.filter((u: any) => u.update_id >= offset) : state.updates;
    return filtered;
  },
  addUpdate: (u: unknown) => { state.updates.push(u); },
  sendMessage: (params: { chat_id: number; text: string }) => {
    const msg = { message_id: nextMsgId++, chat_id: params.chat_id, text: params.text, date: Math.floor(Date.now() / 1000) };
    state.messages.push(msg);
    return msg;
  },
  getSentMessages: () => state.messages,
  record: (method: string, params: unknown) => state.requests.push({ method, params, ts: Date.now() }),
  getRequests: () => state.requests,
  reset: () => { state.updates = []; state.messages = []; state.requests = []; nextMsgId = 100; nextUpdateId = 1; },
  pushMessage: (chatId: number, userId: number, text: string) => {
    state.updates.push({
      update_id: nextUpdateId++,
      message: { message_id: nextMsgId++, date: Math.floor(Date.now() / 1000), chat: { id: chatId, type: "private" }, from: { id: userId, is_bot: false, first_name: "User" }, text },
    });
  },
};