// 🐺 ALPHA AND OMEGA WOLF XMD - SETTINGS - NEW BAILEYS 7
// Commands 100% SAME - Only fixed for ESM + ENV

import dotenv from "dotenv";
dotenv.config();

export default {
  // BOT INFO
  botName: "ALPHA AND OMEGA",
  botFull: "🐺 𓃵 ALPHA AND OMEGA 𓃵 🐺",
  version: "2.5.0 PREMIUM",
  prefix: process.env.PREFIX || ".",

  // OWNER - YOUR NUMBER
  ownerNumber: process.env.OWNER_NUMBER || "239166265317",
  owner: [
    process.env.OWNER_NUMBER || "239166265317",
    `${process.env.OWNER_NUMBER || "239166265317"}@s.whatsapp.net`,
    `${process.env.OWNER_NUMBER || "239166265317"}@lid`
  ],
  ownerName: "Simon Tech Inc",
  company: "Simon Tech Inc",

  // LINKS
  pfpUrl: process.env.PFP_URL || "https://files.catbox.moe/gqz6zv.jpg",
  channelLink: "https://whatsapp.com/channel/0029Vb97vPwChq6GqI44n61S",
  channelJid: "120363405065075853@newsletter",

  // SYSTEM
  totalCmd: 0, // Real count is calculated by main.js from plugins/, no fake number
  port: process.env.PORT || 3000,
  pairing: true,
  pairingNumber: process.env.SESSION_NUMBER || "239166265317",
  autoJoinChannel: false, // OFF - no delay on connect

  // AI - GROQ
  groqKey: process.env.GROQ_API_KEY || "",
  groqModel: process.env.GROQ_MODEL || "openai/gpt-oss-120b",

  // STICKER
  packName: "ALPHA AND OMEGA WOLF",
  packAuthor: "Simon Tech Inc",
  pack: "🐺 WOLF XMD",

  // AUTO FEATURES DEFAULT - ALL OFF FOR SPEED
  auto: {
    autovv: false,
    antidelete: false,
    autoread: false,
    autotyping: false,
    autoreact: false,
    reactEmoji: "🐺"
  },

  // NSFW
  nsfw: false,

  // ECONOMY
  economy: {
    startMoney: 1000,
    dailyAmount: 5000
  },

  // MESSAGES
  mess: {
    owner: "🐺 Owner only! This command is for Simon Tech Inc only! 👑",
    group: "👥 This command is for groups only!",
    admin: "👑 Admin only! You need to be admin!",
    botAdmin: "🤖 Bot needs to be admin!",
    wait: "⏳ WOLF is processing... 🐺",
    done: "✅ Done! 🐺 ALPHA AND OMEGA",
    nsfw: "🔞 NSFW disabled in this group! Owner use .antinsfw off",
    viewonce: "👁️ Reply view-once message with .vv to bypass!"
  }
};
