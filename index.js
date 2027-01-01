const fs = require("fs");
const login = require("fca-unofficial");
const OpenAI = require("openai");
const config = require("./config");

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

function getAppState() {
  if (process.env.APPSTATE_JSON) {
    try { return JSON.parse(process.env.APPSTATE_JSON); }
    catch { throw new Error("APPSTATE_JSON secret must contain valid JSON."); }
  }
  if (fs.existsSync("./appstate.json")) {
    return JSON.parse(fs.readFileSync("./appstate.json", "utf8"));
  }
  throw new Error("Missing APPSTATE_JSON. Add it as a private GitHub Actions secret.");
}

function findAutoReply(message) {
  const text = message.toLowerCase();
  return config.autoReplies.find(rule =>
    rule.keywords.some(keyword => text.includes(keyword.toLowerCase()))
  );
}

async function askAI(message) {
  if (!openai) return "AI reply চালু করতে OPENAI_API_KEY সেট করতে হবে।";
  const response = await openai.chat.completions.create({
    model: config.aiModel,
    messages: [
      { role: "system", content: config.aiInstructions },
      { role: "user", content: message }
    ],
    max_tokens: 350
  });
  return response.choices?.[0]?.message?.content?.trim() || "দুঃখিত, এখন উত্তর তৈরি করতে পারছি না।";
}

login({ appState: getAppState() }, (err, api) => {
  if (err) {
    console.error("Messenger login failed:", err);
    process.exit(1);
  }

  api.setOptions({ listenEvents: true, selfListen: false, autoMarkRead: false });
  console.log(`${config.botName} is online. Owner: ${config.owner}`);

  api.listenMqtt(async (listenErr, event) => {
    if (listenErr) return console.error("Listener error:", listenErr);
    if (!event || event.type !== "message" || !event.body ||
        event.senderID === api.getCurrentUserID()) return;

    const message = event.body.trim();
    const lower = message.toLowerCase();

    const send = (text) => api.sendMessage(
      text,
      event.threadID,
      (sendErr) => { if (sendErr) console.error("Send error:", sendErr); },
      event.messageID
    );

    if (lower === "!help") {
      return send("🤖 MEW BOT\n!help - কমান্ড তালিকা\n!ping - বট পরীক্ষা\n!owner - মালিকের নাম\n!info - বটের তথ্য\nঅন্য যেকোনো প্রশ্ন করলে AI উত্তর দেওয়ার চেষ্টা করবে।");
    }
    if (lower === "!ping") return send("🏓 MEW BOT অনলাইন!");
    if (lower === "!owner") return send(`Owner: ${config.owner}`);
    if (lower === "!info") return send(`Bot: ${config.botName}\nVersion: 2.0.0\nAI: ${openai ? "ON" : "OFF"}\nOwner: ${config.owner}`);

    const rule = findAutoReply(message);
    if (rule) return send(rule.reply);

    try {
      const answer = await askAI(message);
      send(answer);
    } catch (aiErr) {
      console.error("AI error:", aiErr);
      send("দুঃখিত, AI উত্তর দিতে পারছে না। API key বা সংযোগ পরীক্ষা করো।");
    }
  });
});
