
// server.js

const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

// Load environment variables
dotenv.config({ path: './config/.env' });

// Initialize express app
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected...'))
.catch(err => console.log(err));

// === REST API ROUTES === //

// @route   GET /users
// @desc    Get all users
app.get('/users', async (req, res) => {
  try {
    const users = await User.find(); // Get all users from DB
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// @route   POST /users
// @desc    Add a new user
app.post('/users', async (req, res) => {
  try {
    const newUser = new User(req.body); // Create new User from request body
    const savedUser = await newUser.save(); // Save to DB
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// @route   PUT /users/:id
// @desc    Edit a user by ID
app.put('/users/:id', async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// @route   DELETE /users/:id
// @desc    Delete a user by ID
app.delete('/users/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
