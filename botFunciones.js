function enviarOrden(datos) {
    const token = process.env.TELEGRAM_TOKEN;
    const miChatId = process.env.CHAT_ID;
    const TelegramBot = require('node-telegram-bot-api');
    const bot = new TelegramBot(token);
    
    const mensaje = '🐙 NUEVA ORDEN - EL PULPO\n\n' +
        '🎮 Juego: ' + datos.juego + '\n' +
        '🆔 ID: ' + datos.idJugador + '\n' +
        '📦 Paquete: ' + datos.paquete + '\n' +
        '💰 Monto: $' + datos.monto + '\n' +
        '💳 Pago: ' + datos.metodoPago + '\n\n' +
        '📢 Estado: Esperando comprobante.';
    
    bot.sendMessage(miChatId, mensaje);
}

module.exports = { enviarOrden };
