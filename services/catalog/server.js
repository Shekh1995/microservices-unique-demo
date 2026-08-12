const express = require('express');
const redis = require('redis');

const app = express();
const port = process.env.PORT || 3002;

const client = redis.createClient({ url: process.env.REDIS_URL || 'redis://localhost:6379' });
client.on('error', (err) => console.error('Redis Error', err));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'catalog' });
});

app.get('/products', async (req, res) => {
  try {
    const cached = await client.get('catalog-products');
    if (cached) {
      return res.json({ service: 'catalog', source: 'cache', products: JSON.parse(cached) });
    }

    const products = [
      { id: 1, name: 'Laptop', price: 1200, stock: 12 },
      { id: 2, name: 'Phone', price: 800, stock: 30 },
      { id: 3, name: 'Monitor', price: 350, stock: 18 }
    ];

    await client.set('catalog-products', JSON.stringify(products), { EX: 60 });
    return res.json({ service: 'catalog', source: 'db', products });
  } catch (error) {
    return res.status(500).json({ error: 'Unable to fetch products' });
  }
});

app.listen(port, () => {
  console.log(`Catalog service running on port ${port}`);
});
