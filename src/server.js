const express = require('express');
const path = require('path');

// Middleware
const logger = require('./middleware/logger');

// Инициализация Express
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware для парсинга JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Кастомный middleware для логирования
app.use(logger);

// Раздача статических файлов из папки public
app.use(express.static(path.join(__dirname, 'public')));

// Главная страница
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Импорт маршрутов галереи
const galleryRoutes = require('./routes/gallery.routes');
app.use('/api/gallery', galleryRoutes);

// 404 обработчик
app.use((req, res) => {
  res.status(404).json({ error: 'Страница не найдена' });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`✅ Сервер запущен на порту ${PORT}`);
  console.log(`🌐 Откройте в браузере: http://localhost:${PORT}`);
});

module.exports = app;