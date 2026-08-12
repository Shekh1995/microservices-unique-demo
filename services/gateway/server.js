const express = require('express');
const axios = require('axios');

const app = express();
const port = process.env.PORT || 8080;

app.use(express.json());

const services = {
  auth: process.env.AUTH_SERVICE_URL || 'http://auth:3001',
  catalog: process.env.CATALOG_SERVICE_URL || 'http://catalog:3002',
  order: process.env.ORDER_SERVICE_URL || 'http://order:3003',
  notification: process.env.NOTIFICATION_SERVICE_URL || 'http://notification:3004'
};

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'gateway' });
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const response = await axios.post(`${services.auth}/login`, req.body);
    res.json(response.data);
  } catch (error) {
    res.status(503).json({ error: 'Auth service unavailable' });
  }
});

app.get('/api/catalog/products', async (req, res) => {
  try {
    const response = await axios.get(`${services.catalog}/products`);
    res.json(response.data);
  } catch (error) {
    res.status(503).json({ error: 'Catalog service unavailable' });
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    const response = await axios.get(`${services.order}/orders`);
    res.json(response.data);
  } catch (error) {
    res.status(503).json({ error: 'Order service unavailable' });
  }
});

app.post('/api/notifications/send', async (req, res) => {
  try {
    const response = await axios.post(`${services.notification}/send`, req.body);
    res.json(response.data);
  } catch (error) {
    res.status(503).json({ error: 'Notification service unavailable' });
  }
});

app.listen(port, () => {
  console.log(`Gateway running on port ${port}`);
});
