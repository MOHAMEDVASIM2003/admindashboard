const express = require('express');
const router = express.Router();
const Invoice = require('../Model/Invoicedetail');

// Get all invoices
router.get('/all', async (req, res) => {
  try {
    const invoices = await Invoice.find().sort({ createdAt: -1 });
    res.json(invoices);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a new invoice
router.post('/add', async (req, res) => {
  try {
    const { client, date, due, items, status } = req.body;
    if (!client || !date || !due || !items || !items.length) {
      return res.status(400).json({ error: 'client, date, due, and at least one item are required' });
    }
    const amount = items.reduce((sum, item) => sum + item.qty * item.price, 0);

    // Auto-generate invoice ID
    const count = await Invoice.countDocuments();
    const invoiceId = 'INV-' + String(count + 1).padStart(3, '0');

    const invoice = await Invoice.create({
      invoiceId, client, date, due, items, amount,
      status: status || 'pending',
    });
    res.json(invoice);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update invoice status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const invoice = await Invoice.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json(invoice);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete an invoice
router.delete('/:id', async (req, res) => {
  try {
    await Invoice.findByIdAndDelete(req.params.id);
    res.json('success');
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Seed default invoices if empty
router.post('/seed', async (req, res) => {
  try {
    const count = await Invoice.countDocuments();
    if (count > 0) return res.json('already seeded');
    const defaults = [
      { invoiceId: 'INV-001', client: 'Acme Corp', date: '2024-01-15', due: '2024-02-15', items: [{ description: 'Web Development', qty: 1, price: 2400 }], amount: 2400, status: 'paid' },
      { invoiceId: 'INV-002', client: 'Globex Inc', date: '2024-01-20', due: '2024-02-20', items: [{ description: 'UI/UX Design', qty: 1, price: 1800 }], amount: 1800, status: 'pending' },
      { invoiceId: 'INV-003', client: 'Initech', date: '2024-01-22', due: '2024-02-22', items: [{ description: 'Cloud Migration', qty: 1, price: 3200 }], amount: 3200, status: 'overdue' },
      { invoiceId: 'INV-004', client: 'Umbrella Ltd', date: '2024-01-25', due: '2024-02-25', items: [{ description: 'SEO Audit', qty: 1, price: 950 }], amount: 950, status: 'paid' },
      { invoiceId: 'INV-005', client: 'Stark Industries', date: '2024-01-28', due: '2024-02-28', items: [{ description: 'API Integration', qty: 2, price: 2800 }], amount: 5600, status: 'pending' },
      { invoiceId: 'INV-006', client: 'Wayne Enterprises', date: '2024-02-01', due: '2024-03-01', items: [{ description: 'Security Audit', qty: 1, price: 4100 }], amount: 4100, status: 'paid' },
      { invoiceId: 'INV-007', client: 'Oscorp', date: '2024-02-05', due: '2024-03-05', items: [{ description: 'Database Optimization', qty: 1, price: 1350 }], amount: 1350, status: 'overdue' },
    ];
    await Invoice.insertMany(defaults);
    res.json('seeded');
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
