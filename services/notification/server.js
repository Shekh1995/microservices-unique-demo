const express = require('express');
const amqp = require('amqplib');

const app = express();
const port = process.env.PORT || 3004;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'notification' });
});

app.post('/send', (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'message is required' });
  }

  return res.json({
    service: 'notification',
    message: 'Notification queued successfully',
    payload: { message }
  });
});

async function startConsumer() {
  try {
    const connection = await amqp.connect(process.env.RABBITMQ_URL || 'amqp://guest:guest@localhost:5672');
    const channel = await connection.createChannel();
    await channel.assertQueue('orders.created');

    channel.consume('orders.created', (msg) => {
      if (msg) {
        const payload = JSON.parse(msg.content.toString());
        console.log('New order notification:', payload);
        channel.ack(msg);
      }
    });
  } catch (error) {
    console.error('Notification consumer failed:', error.message);
  }
}

startConsumer();

app.listen(port, () => {
  console.log(`Notification service running on port ${port}`);
});
