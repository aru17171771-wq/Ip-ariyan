module.exports = {
  botName: "MEW",
  owner: "IP-ARIYAN",
  aiModel: "gpt-4o-mini",
  aiInstructions: "তুমি MEW, IP-ARIYAN-এর Messenger bot। ব্যবহারকারীর ভাষায় (বাংলা বা ইংরেজি) সংক্ষিপ্ত, ভদ্র ও সহায়ক উত্তর দেবে। নিজেকে মানুষ বলে পরিচয় দেবে না। বিপজ্জনক বা বেআইনি কাজে নির্দেশনা দেবে না।",
  autoReplies: [
    { keywords: ["hi", "hello", "হাই", "হ্যালো"], reply: "Hello! আমি MEW BOT। কীভাবে সাহায্য করতে পারি? 😊" },
    { keywords: ["কেমন আছ", "কেমন আছেন", "how are you"], reply: "আমি ভালো আছি! তুমি কেমন আছো? 😊" },
    { keywords: ["কী খবর", "কি খবর", "what's up"], reply: "সব ভালো! বলো, কী সাহায্য লাগবে?" },
    { keywords: ["good night", "শুভ রাত্রি"], reply: "শুভ রাত্রি! ভালো থেকো। 🌙" }
  ]
};
