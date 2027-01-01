const login = require("fca-unofficial");

const OWNER = process.env.OWNER_ID || "IP-ARIYAN";
const BOT_NAME = process.env.BOT_NAME || "Mew";
const encodedState = process.env.APPSTATE_BASE64;

if (!encodedState) {
  console.error("Missing APPSTATE_BASE64 environment variable.");
  process.exit(1);
}

let appState;
try {
  appState = JSON.parse(Buffer.from(encodedState, "base64").toString("utf8"));
  if (!Array.isArray(appState)) throw new Error("Appstate JSON must be an array.");
} catch (error) {
  console.error("Invalid APPSTATE_BASE64:", error.message);
  process.exit(1);
}

const cooldowns = new Map();

login({ appState }, (error, api) => {
  if (error) {
    console.error("Messenger login failed:", error);
    process.exit(1);
  }

  api.setOptions({ listenEvents: true, selfListen: false, logLevel: "silent" });
  console.log(`${BOT_NAME} started. Owner: ${OWNER}`);

  api.listenMqtt((listenError, event) => {
    if (listenError) {
      console.error("Listener error:", listenError);
      return;
    }
    if (!event || event.type !== "message" || !event.body ||
        event.senderID === api.getCurrentUserID()) return;

    const message = String(event.body).trim();
    const command = message.toLowerCase();
    const threadID = event.threadID;

    if (/^(hi|hello|হাই|হ্যালো|আসসালামু আলাইকুম)$/i.test(message)) {
      const now = Date.now();
      const last = cooldowns.get(event.senderID) || 0;
      if (now - last > 60_000) {
        cooldowns.set(event.senderID, now);
        api.sendMessage(
          `হ্যালো! আমি ${BOT_NAME} 🤖\nকীভাবে সাহায্য করতে পারি?\nOwner: ${OWNER}`,
          threadID
        );
      }
      return;
    }

    if (command === "!help" || command === "/help") {
      return api.sendMessage(
        `${BOT_NAME} Commands:\n!help - কমান্ড তালিকা\n!owner - বটের মালিক\n!ping - বট চালু আছে কি না\n!info - বটের তথ্য`,
        threadID
      );
    }
    if (command === "!owner") {
      return api.sendMessage(`Bot Owner: ${OWNER}`, threadID);
    }
    if (command === "!ping") {
      return api.sendMessage("Pong! ✅ Mew is online.", threadID);
    }
    if (command === "!info") {
      return api.sendMessage(`Bot: ${BOT_NAME}\nOwner: ${OWNER}\nPlatform: Messenger`, threadID);
    }
  });
});

process.on("unhandledRejection", error => console.error("Unhandled rejection:", error));
process.on("uncaughtException", error => console.error("Uncaught exception:", error));
