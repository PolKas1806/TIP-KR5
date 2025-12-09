const express = require('express');
const path = require('path');
const logger = require('./middleware/logger');
const galleryRoutes = require('./routes/gallery.routes');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

// Статические файлы
app.use(express.static(path.join(__dirname, 'public')));

// Маршруты
app.use('/api/gallery', galleryRoutes);

// HTML страница
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Обработка ошибок 404
app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

module.exports = app;