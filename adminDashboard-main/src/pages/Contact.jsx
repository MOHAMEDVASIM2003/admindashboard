import React, { useState, useEffect } from 'react';
import { Box, Card, CircularProgress } from '@mui/material';
import { fetchContacts, addContact, deleteContact } from '../api/apiService';

const avatarColors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];
const roleOptions = ['Developer', 'Designer', 'Product Manager', 'Marketing', 'Sales', 'Support', 'HR', 'DevOps', 'QA', 'Other'];

const Contact = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', role: '', email: '', phone: '', status: 'active', color: '#3b82f6' });

  useEffect(() => {
    fetchContacts()
      .then(data => setContacts(data))
      .finally(() => setLoading(false));
  }, []);

  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  const resetForm = () => {
    setForm({ name: '', role: '', email: '', phone: '', status: 'active', color: '#3b82f6' });
    setShowModal(false);
  };

  const handleAdd = async () => {
    if (!form.name.trim() || !form.role.trim() || !form.email.trim()) {
      alert('Please fill Name, Role, and Email');
      return;
    }
    setSubmitting(true);
    try {
      const newContact = await addContact(form);
      setContacts(prev => [newContact, ...prev]);
      resetForm();
    } catch {
      const avatar = form.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
      const offlineContact = { ...form, _id: 'local_' + Date.now(), avatar };
      setContacts(prev => [offlineContact, ...prev]);
      resetForm();
    }
    setSubmitting(false);
  };

  const handleDelete = async (id) => {
    try { await deleteContact(id); } catch {}
    setContacts(prev => prev.filter(c => c._id !== id));
  };

  const inputStyle = { width: '100%', padding: '10px 12px', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' };

  return (
    <Box sx={{ width: '100%', minHeight: '100%', padding: '20px', boxSizing: 'border-box', position: 'relative' }}>
      <h2 style={{ fontSize: '22px', fontWeight: 600, marginBottom: '4px' }}>Contacts</h2>
      <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '24px' }}>{contacts.length} contacts total</p>

      {/* Search + Add */}
      <Box sx={{ display: 'flex', gap: '12px', mb: 3, flexWrap: 'wrap' }}>
        <input
          value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search contacts..."
          style={{ flex: 1, padding: '10px 14px', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '14px', outline: 'none', minWidth: '200px' }}
        />
        <button onClick={() => setShowModal(true)} style={{ padding: '10px 20px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px' }}>
          + Add Contact
        </button>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}><CircularProgress /></Box>
      ) : (
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
          {filtered.map((c, i) => (
            <Card key={c._id} sx={{ borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', p: 2.5, position: 'relative' }}>
              <button onClick={() => handleDelete(c._id)} style={{ position: 'absolute', top: '8px', right: '10px', background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', fontSize: '18px', lineHeight: 1 }} title="Delete contact">&times;</button>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px', mb: 2 }}>
                <Box sx={{
                  width: '44px', height: '44px', borderRadius: '50%', background: c.color || avatarColors[i % avatarColors.length],
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '14px', flexShrink: 0
                }}>{c.avatar}</Box>
                <Box sx={{ flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: 600, color: '#111827', margin: 0 }}>{c.name}</p>
                  <p style={{ fontSize: '12px', color: '#6b7280', margin: 0 }}>{c.role}</p>
                </Box>
                <Box sx={{
                  padding: '2px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600,
                  background: c.status === 'active' ? '#d1fae5' : '#f3f4f6',
                  color: c.status === 'active' ? '#065f46' : '#6b7280'
                }}>{c.status}</Box>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <p style={{ fontSize: '13px', color: '#374151', margin: 0 }}>&#9993; {c.email}</p>
                {c.phone && <p style={{ fontSize: '13px', color: '#374151', margin: 0 }}>&#128222; {c.phone}</p>}
              </Box>
              <Box sx={{ display: 'flex', gap: '8px', mt: 2 }}>
                <button style={{ flex: 1, padding: '7px', border: '1px solid #e5e7eb', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', background: '#fff', color: '#374151' }}>Message</button>
                <button style={{ flex: 1, padding: '7px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', background: '#3b82f6', color: '#fff' }}>Profile</button>
              </Box>
            </Card>
          ))}
          {filtered.length === 0 && (
            <p style={{ color: '#9ca3af', fontSize: '14px', gridColumn: '1 / -1', textAlign: 'center', padding: '40px 0' }}>No contacts found</p>
          )}
        </Box>
      )}

      {/* Add Contact Modal */}
      {showModal && (
        <Box onClick={() => resetForm()} sx={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <Box onClick={e => e.stopPropagation()} sx={{ background: '#fff', borderRadius: '16px', padding: '28px', width: '100%', maxWidth: '420px', boxShadow: '0 10px 40px rgba(0,0,0,0.15)' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 600, margin: '0 0 20px' }}>Add New Contact</h3>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ fontSize: '13px', fontWeight: 500, color: '#374151', display: 'block', marginBottom: '4px' }}>Full Name *</label>
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. John Doe" style={inputStyle} />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ fontSize: '13px', fontWeight: 500, color: '#374151', display: 'block', marginBottom: '4px' }}>Role *</label>
              <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} style={{ ...inputStyle, cursor: 'pointer' }}>
                <option value="">Select role</option>
                {roleOptions.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ fontSize: '13px', fontWeight: 500, color: '#374151', display: 'block', marginBottom: '4px' }}>Email *</label>
              <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="e.g. john@example.com" style={inputStyle} />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ fontSize: '13px', fontWeight: 500, color: '#374151', display: 'block', marginBottom: '4px' }}>Phone</label>
              <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="e.g. +1 234 567 8900" style={inputStyle} />
            </div>

            <div style={{ display: 'flex', gap: '12px', marginBottom: '14px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: '13px', fontWeight: 500, color: '#374151', display: 'block', marginBottom: '4px' }}>Status</label>
                <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} style={{ ...inputStyle, cursor: 'pointer' }}>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: '13px', fontWeight: 500, color: '#374151', display: 'block', marginBottom: '6px' }}>Avatar Color</label>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {avatarColors.map(c => (
                    <div key={c} onClick={() => setForm({ ...form, color: c })} style={{
                      width: '26px', height: '26px', borderRadius: '50%', background: c, cursor: 'pointer',
                      border: form.color === c ? '3px solid #111' : '2px solid transparent', boxSizing: 'border-box'
                    }} />
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
              <button onClick={resetForm} style={{ padding: '10px 20px', background: '#f3f4f6', color: '#374151', border: '1px solid #e5e7eb', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, fontSize: '14px' }}>Cancel</button>
              <button onClick={handleAdd} disabled={submitting} style={{ padding: '10px 20px', background: submitting ? '#93c5fd' : '#3b82f6', color: '#fff', border: 'none', borderRadius: '8px', cursor: submitting ? 'default' : 'pointer', fontWeight: 600, fontSize: '14px' }}>
                {submitting ? 'Adding...' : 'Add Contact'}
              </button>
            </div>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default Contact;
