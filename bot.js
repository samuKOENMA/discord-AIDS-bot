const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildScheduledEvents
    ]
});

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHANNEL_ID = '1401648334870941726';

client.on('ready', () => {
    console.log(`Bot ist online als ${client.user.tag}!`);
});

client.on('guildScheduledEventCreate', async (event) => {
    try {
        const channel = client.channels.cache.get(CHANNEL_ID);
        if (channel) {
            const eventUrl = `https://discord.com/events/${event.guildId}/${event.id}`;
            await channel.send(`🎮 **${event.name}**\n📅 **${event.scheduledStartAt.toLocaleString('de-DE', { 
                year: 'numeric', 
                month: '2-digit', 
                day: '2-digit', 
                hour: '2-digit', 
                minute: '2-digit' 
            })}**\n||@everyone|| ||${eventUrl}||`);
        }
    } catch (error) {
        console.error('Fehler beim Senden der Nachricht:', error);
    }
});

client.login(BOT_TOKEN);
