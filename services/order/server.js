const express = require('express');
const amqp = require('amqplib');

const app = express();
const port = process.env.PORT || 3003;

app.use(express.json());

const orders = [
  { id: 'ORD-1001', status: 'pending', total: 1200 },
  { id: 'ORD-1002', status: 'shipped', total: 800 }
];

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'order' });
});

app.get('/orders', (req, res) => {
  res.json({ service: 'order', orders });
});

app.post('/orders', async (req, res) => {
  const { customerName, total } = req.body;

  if (!customerName || !total) {
    return res.status(400).json({ error: 'customerName and total are required' });
  }

  const order = {
    id: `ORD-${Date.now()}`,
    customerName,
    total,
    status: 'created'
  };

  orders.push(order);

  try {
    const connection = await amqp.connect(process.env.RABBITMQ_URL || 'amqp://guest:guest@localhost:5672');
    const channel = await connection.createChannel();
    await channel.assertQueue('orders.created');
    channel.sendToQueue('orders.created', Buffer.from(JSON.stringify(order)));
    await channel.close();
    await connection.close();
  } catch (error) {
    console.error('RabbitMQ send failed:', error.message);
  }

  return res.status(201).json({ message: 'Order created', order });
});

app.listen(port, () => {
  console.log(`Order service running on port ${port}`);
});
