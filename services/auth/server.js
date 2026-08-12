const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'auth' });
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'email and password are required' });
  }

  const token = jwt.sign(
    { sub: email, role: 'user' },
    process.env.JWT_SECRET || 'change-me-in-production',
    { expiresIn: '1h' }
  );

  return res.json({
    message: 'User authenticated successfully',
    service: 'auth',
    token
  });
});

app.listen(port, () => {
  console.log(`Auth service running on port ${port}`);
});
