require('dotenv').config();
const { Bot } = require('grammy');

const bot = new Bot(process.env.BOT_API_KEY);



bot.command('start', async (ctx) => {
    await ctx.react('👍')
    await ctx.reply('Привет, бот запущен!');
})


bot.on('message', async (ctx) => {
    await ctx.reply('Надо подумать...');
})




bot.start();