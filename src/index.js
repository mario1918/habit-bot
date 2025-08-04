require('dotenv').config();
const { Telegraf } = require('telegraf');
const fs = require('fs');

const bot = new Telegraf(process.env.BOT_TOKEN);

// Load user data
let userData = {};
if (fs.existsSync('data/users.json')) {
  userData = JSON.parse(fs.readFileSync('data/users.json'));
}

// Save user data
function saveUserData() {
  fs.writeFileSync('data/users.json', JSON.stringify(userData, null, 2));
}

// Start command
bot.start((ctx) => {
  const id = ctx.chat.id;
  if (!userData[id]) {
    userData[id] = { day: 1 };
    saveUserData();
  }
  ctx.reply('أهلاً بك في "خطوة كل يوم"! هيوصلك كل يوم نصيحة + تحدي عادة. 🚀');
});

// Export bot instance
module.exports = { bot, userData, saveUserData };
