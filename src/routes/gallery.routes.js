const express = require('express');
const router = express.Router();

// Импорт контроллера
const galleryController = require('../controllers/gallery.controller');

// GET /api/gallery - Получить все изображения
router.get('/', galleryController.getAllImages);

// GET /api/gallery/:id - Получить изображение по ID
router.get('/:id', galleryController.getImageById);

// GET /api/gallery/category/:category - Получить изображения по категории
router.get('/category/:category', galleryController.getImagesByCategory);

// POST /api/gallery - Добавить новое изображение
router.post('/', galleryController.addImage);

// PUT /api/gallery/:id - Обновить изображение
router.put('/:id', galleryController.updateImage);

// DELETE /api/gallery/:id - Удалить изображение
router.delete('/:id', galleryController.deleteImage);

module.exports = router;