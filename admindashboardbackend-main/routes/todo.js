const express = require('express');
const router = express.Router();
const Todo = require('../Model/Tododetail');

// Get all todos
router.get('/all', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new todo
router.post('/add', async (req, res) => {
  try {
    const { text, priority } = req.body;
    if (!text) return res.status(400).json({ error: 'text is required' });
    const todo = await Todo.create({ text, priority: priority || 'medium' });
    res.json(todo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Toggle done status
router.patch('/:id/toggle', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ error: 'not found' });
    todo.done = !todo.done;
    await todo.save();
    res.json(todo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a todo
router.delete('/:id', async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.json('success');
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Seed default todos if empty
router.post('/seed', async (req, res) => {
  try {
    const count = await Todo.countDocuments();
    if (count > 0) return res.json('already seeded');
    const defaults = [
      { text: 'Review Q4 sales report', done: false, priority: 'high' },
      { text: 'Update product inventory', done: true, priority: 'medium' },
      { text: 'Schedule team standup', done: false, priority: 'low' },
      { text: 'Fix dashboard bug', done: false, priority: 'high' },
      { text: 'Send invoice to client', done: true, priority: 'medium' },
      { text: 'Prepare monthly analytics', done: false, priority: 'low' },
    ];
    await Todo.insertMany(defaults);
    res.json('seeded');
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
