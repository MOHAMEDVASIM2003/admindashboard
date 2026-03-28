const express = require('express');
const router = express.Router();
const Contact = require('../Model/Contactdetail');

// Get all contacts
router.get('/all', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new contact
router.post('/add', async (req, res) => {
  try {
    const { name, role, email, phone, status, color } = req.body;
    if (!name || !role || !email) {
      return res.status(400).json({ error: 'name, role and email are required' });
    }
    const avatar = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    const contact = await Contact.create({
      name, role, email, avatar,
      phone: phone || '',
      status: status || 'active',
      color: color || '#3b82f6',
    });
    res.json(contact);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a contact
router.delete('/:id', async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json('success');
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Seed default contacts if empty
router.post('/seed', async (req, res) => {
  try {
    const count = await Contact.countDocuments();
    if (count > 0) return res.json('already seeded');
    const defaults = [
      { name: 'Alice Johnson', role: 'Product Manager', email: 'alice@example.com', phone: '+1 234 567 8901', status: 'active', avatar: 'AJ', color: '#3b82f6' },
      { name: 'Bob Smith', role: 'Developer', email: 'bob@example.com', phone: '+1 234 567 8902', status: 'active', avatar: 'BS', color: '#10b981' },
      { name: 'Carol White', role: 'Designer', email: 'carol@example.com', phone: '+1 234 567 8903', status: 'inactive', avatar: 'CW', color: '#f59e0b' },
      { name: 'David Lee', role: 'Marketing', email: 'david@example.com', phone: '+1 234 567 8904', status: 'active', avatar: 'DL', color: '#ef4444' },
      { name: 'Eva Green', role: 'Sales', email: 'eva@example.com', phone: '+1 234 567 8905', status: 'inactive', avatar: 'EG', color: '#8b5cf6' },
      { name: 'Frank Brown', role: 'Support', email: 'frank@example.com', phone: '+1 234 567 8906', status: 'active', avatar: 'FB', color: '#06b6d4' },
    ];
    await Contact.insertMany(defaults);
    res.json('seeded');
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
