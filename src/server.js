//Codigo node.js que nos servira para mandarlo llamaar desde App.jsx 
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Base de datos temporal en memoria
let sensorData = {
  temperature: 0,
  soil_humidity: 0,
  luminosity: 0
};

// Primer paso: El ESP32 envía datos aquí (POST)
app.post('/api/update-sensors', (req, res) => {
  sensorData = req.body;
  console.log("Datos recibidos del ESP32:", sensorData);
  res.status(200).send("Datos actualizados");
});

// Segundo paso : React consulta los datos aquí (GET)
app.get('/api/sensors', (req, res) => {
  res.json(sensorData);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));