const cron = require('node-cron');
const fs = require('fs');
const { bot, userData, saveUserData } = require('./index');

const messages = JSON.parse(fs.readFileSync('data/messages.json'));

// Cron: كل يوم الساعة 9 صباحًا
cron.schedule('30 12 * * *', async () => {
    for (const id in userData) {
        const user = userData[id];
        const message = messages[user.day - 1];
        if (!message) continue;

        const text = `💡 *نصيحة اليوم:*\n${message.tip}\n\n🔥 *تحدي العادة:*\n${message.habit}`;
        await bot.telegram.sendMessage(id, text, {
            parse_mode: 'Markdown',
            reply_markup: {
                inline_keyboard: [
                    [{ text: "✅ تم التنفيذ", callback_data: `done_day_${user.day}` }]
                ]
            }
        });

        user.day++;
    }

    saveUserData();
});

bot.on('callback_query', async (ctx) => {
    const data = ctx.callbackQuery.data;

    if (data.startsWith("done_day_")) {
        const userId = ctx.chat.id;
        const dayNumber = data.split("_")[2];

        await ctx.answerCbQuery(); // يشيل التحميل بعد الضغط

        await ctx.reply(`✅ ممتاز! نفّذت تحدي يوم ${dayNumber} 💪 استمر!`);
    }
});

bot.launch();
console.log('🤖 Habit Bot is running...');
