const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Servir archivos estáticos desde el directorio raíz
app.use(express.static(path.join(__dirname)));

// Ruta principal - sirve index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Rutas para las secciones del sitio (anclas)
app.get('/inicio', (req, res) => {
    res.redirect('/#inicio');
});

app.get('/leyendas', (req, res) => {
    res.redirect('/#leyendas');
});

app.get('/regiones', (req, res) => {
    res.redirect('/#guardianes');
});

app.get('/galeria', (req, res) => {
    res.redirect('/#galeria');
});

// Ruta de salud/health check
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'Servidor funcionando correctamente',
        timestamp: new Date().toISOString()
    });
});

// Manejo de rutas no encontradas (404)
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(` Servidor corriendo en http://localhost:${PORT}`);
    console.log(` Sirviendo archivos estáticos desde: ${__dirname}`);
});
