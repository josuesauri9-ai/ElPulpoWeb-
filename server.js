const express = require('express');
const path = require('path');
require('dotenv').config();

const { enviarOrden } = require('./botFunciones');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/pedido', (req, res) => {
    const datosPedido = {
        juego: req.body.juego || 'Free Fire',
        idJugador: req.body.idJugador || req.body.id || 'Sin ID',
        paquete: req.body.paquete || 'Paquete no especificado',
        monto: req.body.monto || '0.00',
        metodoPago: req.body.metodoPago || req.body.pago || 'No especificado'
    };
    
    enviarOrden(datosPedido);
    res.json({ success: true, message: 'Pedido recibido. Te avisaremos por Telegram.' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`El Pulpo activo en puerto ${PORT}`);
});
