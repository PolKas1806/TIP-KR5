// База данных в памяти (массив изображений)
let images = [
  { 
    id: 1, 
    title: 'Горы', 
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&fit=crop', 
    category: 'природа',
    createdAt: '2024-01-01T10:00:00Z'
  },
  { 
    id: 2, 
    title: 'Океан', 
    url: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=300&fit=crop', 
    category: 'природа',
    createdAt: '2024-01-02T11:00:00Z'
  },
  { 
    id: 3, 
    title: 'Ночной город', 
    url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=300&fit=crop', 
    category: 'город',
    createdAt: '2024-01-03T12:00:00Z'
  },
  { 
    id: 4, 
    title: 'Лес', 
    url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&fit=crop', 
    category: 'природа',
    createdAt: '2024-01-04T13:00:00Z'
  }
];

// Вспомогательная функция для генерации нового ID
const getNextId = () => {
  if (images.length === 0) return 1;
  const maxId = Math.max(...images.map(img => img.id));
  return maxId + 1;
};

// Контроллеры
exports.getAllImages = (req, res) => {
  // Обработка query-параметра limit
  const { limit } = req.query;
  
  let result = [...images];
  
  // Если передан limit, ограничиваем количество результатов
  if (limit && !isNaN(parseInt(limit)) && parseInt(limit) > 0) {
    result = result.slice(0, parseInt(limit));
  }
  
  res.json({
    success: true,
    count: result.length,
    total: images.length,
    data: result
  });
};

exports.getImageById = (req, res) => {
  const id = parseInt(req.params.id);
  const image = images.find(img => img.id === id);
  
  if (!image) {
    return res.status(404).json({
      success: false,
      error: `Изображение с ID ${id} не найдено`
    });
  }
  
  res.json({
    success: true,
    data: image
  });
};

exports.getImagesByCategory = (req, res) => {
  const category = req.params.category.toLowerCase();
  
  const filteredImages = images.filter(img => 
    img.category.toLowerCase() === category
  );
  
  res.json({
    success: true,
    category: category,
    count: filteredImages.length,
    data: filteredImages
  });
};

exports.addImage = (req, res) => {
  const { title, url, category } = req.body;
  
  // Простая валидация
  if (!title || !url) {
    return res.status(400).json({
      success: false,
      error: 'Название и URL изображения обязательны'
    });
  }
  
  // Проверяем URL (базовая проверка)
  if (!url.startsWith('http')) {
    return res.status(400).json({
      success: false,
      error: 'URL должен начинаться с http:// или https://'
    });
  }
  
  const newImage = {
    id: getNextId(),
    title: title.trim(),
    url: url.trim(),
    category: (category || 'без категории').trim(),
    createdAt: new Date().toISOString()
  };
  
  images.push(newImage);
  
  console.log(`✅ Добавлено новое изображение: ${newImage.title} (ID: ${newImage.id})`);
  
  res.status(201).json({
    success: true,
    message: 'Изображение успешно добавлено',
    data: newImage
  });
};

exports.updateImage = (req, res) => {
  const id = parseInt(req.params.id);
  const { title, url, category } = req.body;
  
  const imageIndex = images.findIndex(img => img.id === id);
  
  if (imageIndex === -1) {
    return res.status(404).json({
      success: false,
      error: `Изображение с ID ${id} не найдено`
    });
  }
  
  // Обновляем только переданные поля
  const updatedImage = {
    ...images[imageIndex],
    title: title || images[imageIndex].title,
    url: url || images[imageIndex].url,
    category: category || images[imageIndex].category,
    updatedAt: new Date().toISOString()
  };
  
  images[imageIndex] = updatedImage;
  
  res.json({
    success: true,
    message: 'Изображение успешно обновлено',
    data: updatedImage
  });
};

exports.deleteImage = (req, res) => {
  const id = parseInt(req.params.id);
  
  const imageIndex = images.findIndex(img => img.id === id);
  
  if (imageIndex === -1) {
    return res.status(404).json({
      success: false,
      error: `Изображение с ID ${id} не найдено`
    });
  }
  
  const deletedImage = images.splice(imageIndex, 1)[0];
  
  res.json({
    success: true,
    message: 'Изображение успешно удалено',
    data: deletedImage
  });
};