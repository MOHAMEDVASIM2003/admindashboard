import React, { useState, useEffect } from 'react';
import { Box, Card, CircularProgress } from '@mui/material';
import { fetchInvoices, addInvoice, deleteInvoice, updateInvoiceStatus } from '../api/apiService';

const statusStyle = {
  paid: { bg: '#d1fae5', color: '#065f46' },
  pending: { bg: '#fef3c7', color: '#92400e' },
  overdue: { bg: '#fee2e2', color: '#991b1b' },
};

const emptyItem = { description: '', qty: 1, price: 0 };

const Invoice = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [viewInvoice, setViewInvoice] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ client: '', date: '', due: '', status: 'pending', items: [{ ...emptyItem }] });

  useEffect(() => {
    fetchInvoices()
      .then(data => setInvoices(data))
      .finally(() => setLoading(false));
  }, []);

  const filtered = invoices.filter(i => filter === 'all' ? true : i.status === filter);

  const total = { paid: 0, pending: 0, overdue: 0 };
  invoices.forEach(i => { total[i.status]++; });

  const resetForm = () => {
    setForm({ client: '', date: '', due: '', status: 'pending', items: [{ ...emptyItem }] });
    setShowModal(false);
  };

  const updateItem = (index, field, value) => {
    const updated = form.items.map((item, i) => i === index ? { ...item, [field]: value } : item);
    setForm({ ...form, items: updated });
  };

  const addItem = () => setForm({ ...form, items: [...form.items, { ...emptyItem }] });

  const removeItem = (index) => {
    if (form.items.length === 1) return;
    setForm({ ...form, items: form.items.filter((_, i) => i !== index) });
  };

  const formTotal = form.items.reduce((sum, item) => sum + (item.qty * item.price), 0);

  const handleAdd = async () => {
    if (!form.client.trim() || !form.date || !form.due || !form.items[0].description.trim()) {
      alert('Please fill Client, Date, Due Date, and at least one item description');
      return;
    }
    setSubmitting(true);
    try {
      const newInvoice = await addInvoice(form);
      setInvoices(prev => [newInvoice, ...prev]);
      resetForm();
    } catch {
      const offlineInvoice = {
        ...form,
        _id: 'local_' + Date.now(),
        invoiceId: 'INV-' + String(invoices.length + 1).padStart(3, '0'),
        amount: formTotal,
      };
      setInvoices(prev => [offlineInvoice, ...prev]);
      resetForm();
    }
    setSubmitting(false);
  };

  const handleDelete = async (id) => {
    try { await deleteInvoice(id); } catch {}
    setInvoices(prev => prev.filter(i => i._id !== id));
  };

  const handleStatusChange = async (inv, newStatus) => {
    try {
      const updated = await updateInvoiceStatus(inv._id, newStatus);
      setInvoices(prev => prev.map(i => i._id === inv._id ? updated : i));
    } catch {
      setInvoices(prev => prev.map(i => i._id === inv._id ? { ...i, status: newStatus } : i));
    }
  };

  const formatAmount = (amount) => '$' + Number(amount).toLocaleString();

  const inputStyle = { width: '100%', padding: '10px 12px', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' };

  return (
    <Box sx={{ width: '100%', minHeight: '100%', padding: '20px', boxSizing: 'border-box', position: 'relative' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1, flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '22px', fontWeight: 600, marginBottom: '4px' }}>Invoices</h2>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Manage and track invoices</p>
        </div>
        <button onClick={() => setShowModal(true)} style={{ padding: '10px 20px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px' }}>
          + New Invoice
        </button>
      </Box>

      {/* Summary cards */}
      <Box sx={{ display: 'flex', gap: '16px', mt: 3, mb: 3, flexWrap: 'wrap' }}>
        {[
          { label: 'Paid', count: total.paid, color: '#10b981', bg: '#d1fae5' },
          { label: 'Pending', count: total.pending, color: '#f59e0b', bg: '#fef3c7' },
          { label: 'Overdue', count: total.overdue, color: '#ef4444', bg: '#fee2e2' },
        ].map(s => (
          <Card key={s.label} sx={{ flex: 1, minWidth: '130px', borderRadius: '10px', border: '1px solid #e5e7eb', boxShadow: 'none', p: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ fontSize: '13px', color: '#6b7280', margin: 0 }}>{s.label}</p>
              <Box sx={{ padding: '4px 10px', borderRadius: '20px', background: s.bg }}>
                <p style={{ fontSize: '13px', fontWeight: 700, color: s.color, margin: 0 }}>{s.count}</p>
              </Box>
            </Box>
          </Card>
        ))}
      </Box>

      {/* Filter */}
      <Box sx={{ display: 'flex', gap: '8px', mb: 2 }}>
        {['all', 'paid', 'pending', 'overdue'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: '6px 14px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px',
            background: filter === f ? '#3b82f6' : '#f3f4f6',
            color: filter === f ? '#fff' : '#374151', fontWeight: 500, textTransform: 'capitalize'
          }}>{f}</button>
        ))}
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}><CircularProgress /></Box>
      ) : (
        <Card sx={{ borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
          <Box sx={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <thead>
                <tr style={{ background: '#f9fafb' }}>
                  {['Invoice', 'Client', 'Date', 'Due Date', 'Amount', 'Status', 'Action'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#6b7280', fontWeight: 600, fontSize: '12px', borderBottom: '1px solid #e5e7eb' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={7} style={{ padding: '24px', textAlign: 'center', color: '#9ca3af' }}>No invoices found</td></tr>
                ) : filtered.map((inv, i) => (
                  <tr key={inv._id} style={{ borderBottom: '1px solid #f3f4f6', background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                    <td style={{ padding: '12px 16px', fontWeight: 600, color: '#3b82f6' }}>{inv.invoiceId}</td>
                    <td style={{ padding: '12px 16px', color: '#111827' }}>{inv.client}</td>
                    <td style={{ padding: '12px 16px', color: '#6b7280' }}>{inv.date}</td>
                    <td style={{ padding: '12px 16px', color: '#6b7280' }}>{inv.due}</td>
                    <td style={{ padding: '12px 16px', fontWeight: 600, color: '#111827' }}>{formatAmount(inv.amount)}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <select
                        value={inv.status}
                        onChange={e => handleStatusChange(inv, e.target.value)}
                        style={{
                          padding: '3px 8px', borderRadius: '20px', fontSize: '12px', fontWeight: 600, border: 'none', cursor: 'pointer',
                          background: statusStyle[inv.status].bg, color: statusStyle[inv.status].color, textTransform: 'capitalize', outline: 'none'
                        }}
                      >
                        <option value="paid">Paid</option>
                        <option value="pending">Pending</option>
                        <option value="overdue">Overdue</option>
                      </select>
                    </td>
                    <td style={{ padding: '12px 16px', whiteSpace: 'nowrap' }}>
                      <button onClick={() => setViewInvoice(inv)} style={{ border: 'none', background: 'none', color: '#3b82f6', cursor: 'pointer', fontSize: '13px', fontWeight: 500, marginRight: '8px' }}>View</button>
                      <button onClick={() => handleDelete(inv._id)} style={{ border: 'none', background: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '13px', fontWeight: 500 }}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Box>
        </Card>
      )}

      {/* ─── New Invoice Modal ─── */}
      {showModal && (
        <Box onClick={() => resetForm()} sx={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <Box onClick={e => e.stopPropagation()} sx={{ background: '#fff', borderRadius: '16px', padding: '28px', width: '100%', maxWidth: '560px', maxHeight: '85vh', overflowY: 'auto', boxShadow: '0 10px 40px rgba(0,0,0,0.15)' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 600, margin: '0 0 20px' }}>New Invoice</h3>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ fontSize: '13px', fontWeight: 500, color: '#374151', display: 'block', marginBottom: '4px' }}>Client Name *</label>
              <input value={form.client} onChange={e => setForm({ ...form, client: e.target.value })} placeholder="e.g. Acme Corp" style={inputStyle} />
            </div>

            <div style={{ display: 'flex', gap: '12px', marginBottom: '14px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: '13px', fontWeight: 500, color: '#374151', display: 'block', marginBottom: '4px' }}>Invoice Date *</label>
                <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} style={inputStyle} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: '13px', fontWeight: 500, color: '#374151', display: 'block', marginBottom: '4px' }}>Due Date *</label>
                <input type="date" value={form.due} onChange={e => setForm({ ...form, due: e.target.value })} style={inputStyle} />
              </div>
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ fontSize: '13px', fontWeight: 500, color: '#374151', display: 'block', marginBottom: '4px' }}>Status</label>
              <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} style={{ ...inputStyle, cursor: 'pointer' }}>
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
                <option value="overdue">Overdue</option>
              </select>
            </div>

            {/* Line Items */}
            <div style={{ marginBottom: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: 500, color: '#374151' }}>Items *</label>
                <button onClick={addItem} style={{ padding: '4px 12px', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 500, color: '#374151' }}>+ Add Item</button>
              </div>

              <div style={{ border: '1px solid #e5e7eb', borderRadius: '10px', overflow: 'hidden' }}>
                <div style={{ display: 'flex', background: '#f9fafb', padding: '8px 12px', gap: '8px' }}>
                  <span style={{ flex: 3, fontSize: '12px', fontWeight: 600, color: '#6b7280' }}>Description</span>
                  <span style={{ flex: 1, fontSize: '12px', fontWeight: 600, color: '#6b7280', textAlign: 'center' }}>Qty</span>
                  <span style={{ flex: 1, fontSize: '12px', fontWeight: 600, color: '#6b7280', textAlign: 'center' }}>Price</span>
                  <span style={{ flex: 1, fontSize: '12px', fontWeight: 600, color: '#6b7280', textAlign: 'right' }}>Total</span>
                  <span style={{ width: '28px' }}></span>
                </div>
                {form.items.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', padding: '8px 12px', gap: '8px', borderTop: '1px solid #f3f4f6' }}>
                    <input value={item.description} onChange={e => updateItem(idx, 'description', e.target.value)} placeholder="Service description" style={{ flex: 3, padding: '6px 8px', border: '1px solid #e5e7eb', borderRadius: '6px', fontSize: '13px', outline: 'none' }} />
                    <input type="number" min="1" value={item.qty} onChange={e => updateItem(idx, 'qty', Number(e.target.value))} style={{ flex: 1, padding: '6px 8px', border: '1px solid #e5e7eb', borderRadius: '6px', fontSize: '13px', outline: 'none', textAlign: 'center' }} />
                    <input type="number" min="0" value={item.price} onChange={e => updateItem(idx, 'price', Number(e.target.value))} style={{ flex: 1, padding: '6px 8px', border: '1px solid #e5e7eb', borderRadius: '6px', fontSize: '13px', outline: 'none', textAlign: 'center' }} />
                    <span style={{ flex: 1, fontSize: '13px', fontWeight: 600, textAlign: 'right', color: '#111827' }}>${(item.qty * item.price).toLocaleString()}</span>
                    <button onClick={() => removeItem(idx)} disabled={form.items.length === 1} style={{ width: '28px', height: '28px', border: 'none', background: 'none', color: form.items.length === 1 ? '#d1d5db' : '#ef4444', cursor: form.items.length === 1 ? 'default' : 'pointer', fontSize: '18px', lineHeight: 1, padding: 0 }}>&times;</button>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '10px 12px', borderTop: '1px solid #e5e7eb', background: '#f9fafb' }}>
                  <span style={{ fontSize: '14px', fontWeight: 700, color: '#111827' }}>Total: ${formTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
              <button onClick={resetForm} style={{ padding: '10px 20px', background: '#f3f4f6', color: '#374151', border: '1px solid #e5e7eb', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, fontSize: '14px' }}>Cancel</button>
              <button onClick={handleAdd} disabled={submitting} style={{ padding: '10px 20px', background: submitting ? '#93c5fd' : '#3b82f6', color: '#fff', border: 'none', borderRadius: '8px', cursor: submitting ? 'default' : 'pointer', fontWeight: 600, fontSize: '14px' }}>
                {submitting ? 'Creating...' : 'Create Invoice'}
              </button>
            </div>
          </Box>
        </Box>
      )}

      {/* ─── View Invoice Modal ─── */}
      {viewInvoice && (
        <Box onClick={() => setViewInvoice(null)} sx={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <Box onClick={e => e.stopPropagation()} sx={{ background: '#fff', borderRadius: '16px', padding: '28px', width: '100%', maxWidth: '500px', maxHeight: '80vh', overflowY: 'auto', boxShadow: '0 10px 40px rgba(0,0,0,0.15)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 600, margin: 0 }}>{viewInvoice.invoiceId}</h3>
              <span style={{
                padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600, textTransform: 'capitalize',
                background: statusStyle[viewInvoice.status].bg, color: statusStyle[viewInvoice.status].color,
              }}>{viewInvoice.status}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div>
                <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 2px' }}>Client</p>
                <p style={{ fontSize: '15px', fontWeight: 600, color: '#111827', margin: 0 }}>{viewInvoice.client}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 2px' }}>Date</p>
                <p style={{ fontSize: '14px', color: '#111827', margin: 0 }}>{viewInvoice.date}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 2px' }}>Due</p>
                <p style={{ fontSize: '14px', color: '#111827', margin: 0 }}>{viewInvoice.due}</p>
              </div>
            </div>

            {viewInvoice.items && viewInvoice.items.length > 0 && (
              <div style={{ border: '1px solid #e5e7eb', borderRadius: '10px', overflow: 'hidden', marginBottom: '16px' }}>
                <div style={{ display: 'flex', background: '#f9fafb', padding: '8px 12px' }}>
                  <span style={{ flex: 3, fontSize: '12px', fontWeight: 600, color: '#6b7280' }}>Description</span>
                  <span style={{ flex: 1, fontSize: '12px', fontWeight: 600, color: '#6b7280', textAlign: 'center' }}>Qty</span>
                  <span style={{ flex: 1, fontSize: '12px', fontWeight: 600, color: '#6b7280', textAlign: 'center' }}>Price</span>
                  <span style={{ flex: 1, fontSize: '12px', fontWeight: 600, color: '#6b7280', textAlign: 'right' }}>Total</span>
                </div>
                {viewInvoice.items.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', padding: '10px 12px', borderTop: '1px solid #f3f4f6' }}>
                    <span style={{ flex: 3, fontSize: '13px', color: '#111827' }}>{item.description}</span>
                    <span style={{ flex: 1, fontSize: '13px', color: '#6b7280', textAlign: 'center' }}>{item.qty}</span>
                    <span style={{ flex: 1, fontSize: '13px', color: '#6b7280', textAlign: 'center' }}>${Number(item.price).toLocaleString()}</span>
                    <span style={{ flex: 1, fontSize: '13px', fontWeight: 600, color: '#111827', textAlign: 'right' }}>${(item.qty * item.price).toLocaleString()}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '12px', borderTop: '1px solid #e5e7eb', background: '#f9fafb' }}>
                  <span style={{ fontSize: '15px', fontWeight: 700, color: '#111827' }}>Total: {formatAmount(viewInvoice.amount)}</span>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button onClick={() => setViewInvoice(null)} style={{ padding: '10px 20px', background: '#f3f4f6', color: '#374151', border: '1px solid #e5e7eb', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, fontSize: '14px' }}>Close</button>
            </div>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default Invoice;
