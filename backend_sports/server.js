const express = require('express');
const cors = require('cors');
const path = require('path');

const plataformaRoutes = require('./routes/plataformaRoutes');
const juegoRoutes = require('./routes/juegoRoutes');
const equipoRoutes = require('./routes/equipo_juegoRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(__dirname));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.use('/api/plataformas', plataformaRoutes);
app.use('/api/juegos', juegoRoutes);
app.use('/api/equipos', equipoRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
