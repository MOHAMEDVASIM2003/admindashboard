const express = require('express');
const router = express.Router();
const Team = require('../Model/Teamdetail');

// Get all team members
router.get('/all', async (req, res) => {
  try {
    const members = await Team.find().sort({ createdAt: -1 });
    res.json(members);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new team member
router.post('/add', async (req, res) => {
  try {
    const { name, role, dept, color, projects, tasks } = req.body;
    if (!name || !role || !dept) {
      return res.status(400).json({ error: 'name, role and dept are required' });
    }
    const avatar = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    const member = await Team.create({
      name, role, dept, avatar,
      color: color || '#3b82f6',
      projects: projects || 0,
      tasks: tasks || 0,
    });
    res.json(member);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a team member
router.delete('/:id', async (req, res) => {
  try {
    await Team.findByIdAndDelete(req.params.id);
    res.json('success');
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Seed default members if empty
router.post('/seed', async (req, res) => {
  try {
    const count = await Team.countDocuments();
    if (count > 0) return res.json('already seeded');
    const defaults = [
      { name: 'Sarah Connor', role: 'CEO & Founder', dept: 'Executive', avatar: 'SC', color: '#3b82f6', projects: 12, tasks: 34 },
      { name: 'James Wilson', role: 'CTO', dept: 'Engineering', avatar: 'JW', color: '#8b5cf6', projects: 8, tasks: 27 },
      { name: 'Mia Patel', role: 'Lead Designer', dept: 'Design', avatar: 'MP', color: '#ec4899', projects: 10, tasks: 41 },
      { name: 'Tom Harrison', role: 'Senior Dev', dept: 'Engineering', avatar: 'TH', color: '#10b981', projects: 6, tasks: 52 },
      { name: 'Lisa Chen', role: 'Marketing Lead', dept: 'Marketing', avatar: 'LC', color: '#f59e0b', projects: 5, tasks: 23 },
      { name: 'Ryan Fox', role: 'Sales Manager', dept: 'Sales', avatar: 'RF', color: '#ef4444', projects: 7, tasks: 18 },
      { name: 'Nina Gomez', role: 'HR Manager', dept: 'HR', avatar: 'NG', color: '#06b6d4', projects: 4, tasks: 15 },
      { name: 'Chris Park', role: 'DevOps', dept: 'Engineering', avatar: 'CP', color: '#6366f1', projects: 9, tasks: 38 },
    ];
    await Team.insertMany(defaults);
    res.json('seeded');
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
