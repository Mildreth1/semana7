const express = require('express');
const app = express();

// Middleware obligatorio para procesar datos en formato JSON
app.use(express.json());

// Array en memoria para almacenar los reportes temporalmente
let reportes = [];

// Ruta GET: Consultar todos los reportes registrados
app.get('/reportes', (req, res) => {
  res.json(reportes);
});

// Ruta POST: Registrar un nuevo reporte comunitario
app.post('/reportes', (req, res) => {
  const reporte = {
    id: reportes.length + 1,
    tipo: req.body.tipo,
    descripcion: req.body.descripcion
  };

  reportes.push(reporte);

  res.json({
    mensaje: "Reporte registrado",
    reporte: reporte
  });
});

// Puerto de escucha
app.listen(3000, () => {
  console.log('Servidor ejecutándose en puerto 3000');
});
