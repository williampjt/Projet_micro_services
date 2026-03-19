const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/mydatabase',
});

let mockAccounts = [
  { id: '1', name: 'Compte Principal', balance: 254500.50, type: 'MAIN' },
  { id: '2', name: 'Épargne Luxe', balance: 1200000.00, type: 'SAVINGS' },
];

let mockUser = {
  id: 'user_1',
  firstName: 'William',
  lastName: 'De Luxembourg',
  email: 'william@luxe-bank.com'
};

app.get('/api/user', (req, res) => {
  res.json(mockUser);
});

app.get('/api/accounts', async (req, res) => {
  try {
    res.json(mockAccounts);
  } catch (err) {
    console.error('DB Error, falling back to mock:', err.message);
    res.json(mockAccounts);
  }
});

app.post('/api/accounts', (req, res) => {
  const { name, type, initialBalance } = req.body;
  const newAccount = {
    id: (mockAccounts.length + 1).toString(),
    name: name || 'Nouveau Sous-Compte',
    balance: parseFloat(initialBalance) || 0,
    type: type || 'SUB'
  };
  mockAccounts.push(newAccount);
  res.status(201).json(newAccount);
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', database: 'connected (simulated)' });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Luxe Bank Backend listening at http://0.0.0.0:${port}`);
});
