require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const { enviarOrden } = require('./botFunciones');

const token = process.env.TELEGRAM_TOKEN;
const miChatId = process.env.CHAT_ID;
const bot = new TelegramBot(token, { polling: true });

console.log('🐙 El Pulpo está VIVO');

bot.on('message', (msg) => {
    if (msg.chat.id.toString() !== miChatId) {
        bot.sendMessage(msg.chat.id, '🐙 Usa nuestra Web para comprar.');
    }
});

bot.onText(/\/test/, (msg) => {
    if (msg.chat.id.toString() === miChatId) {
        enviarOrden({
            juego: 'Free Fire',
            idJugador: '12345',
            paquete: 'Diamantes',
            monto: '5.0',
            metodoPago: 'Pago Movil'
        });
    }
});
