const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.url;
  const query = JSON.stringify(req.query);
  const body = req.method === 'GET' ? '' : JSON.stringify(req.body);
  
  console.log(`[${timestamp}] ${method} ${url}`);
  if (Object.keys(req.query).length > 0) {
    console.log(`  Query: ${query}`);
  }
  if (body && body !== '{}') {
    console.log(`  Body: ${body}`);
  }
  
  next(); // Передаем управление следующему middleware/обработчику
};

module.exports = logger;