import React, { useState, useEffect } from 'react';
import { Box, Card, CircularProgress } from '@mui/material';
import { fetchTeamMembers, addTeamMember, deleteTeamMember } from '../api/apiService';

const deptColor = {
  Executive: '#3b82f6', Engineering: '#8b5cf6', Design: '#ec4899',
  Marketing: '#f59e0b', Sales: '#ef4444', HR: '#06b6d4',
};

const colorOptions = ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#6366f1'];

const Team = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', role: '', dept: '', color: '#3b82f6', projects: 0, tasks: 0 });

  useEffect(() => {
    fetchTeamMembers()
      .then(data => setTeam(data))
      .finally(() => setLoading(false));
  }, []);

  const resetForm = () => {
    setForm({ name: '', role: '', dept: '', color: '#3b82f6', projects: 0, tasks: 0 });
    setShowModal(false);
  };

  const handleAdd = async () => {
    if (!form.name.trim() || !form.role.trim() || !form.dept.trim()) {
      alert('Please fill Name, Role, and Department');
      return;
    }
    setSubmitting(true);
    try {
      const newMember = await addTeamMember(form);
      setTeam(prev => [newMember, ...prev]);
      resetForm();
    } catch {
      const avatar = form.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
      const offlineMember = { ...form, _id: 'local_' + Date.now(), avatar };
      setTeam(prev => [offlineMember, ...prev]);
      resetForm();
    }
    setSubmitting(false);
  };

  const handleDelete = async (id) => {
    try {
      await deleteTeamMember(id);
    } catch {}
    setTeam(prev => prev.filter(m => m._id !== id));
  };

  const inputStyle = { width: '100%', padding: '10px 12px', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' };

  return (
    <Box sx={{ width: '100%', minHeight: '100%', padding: '20px', boxSizing: 'border-box', position: 'relative' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1, flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '22px', fontWeight: 600, marginBottom: '4px' }}>Team</h2>
          <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>{team.length} members</p>
        </div>
        <button onClick={() => setShowModal(true)} style={{ padding: '10px 20px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px' }}>
          + Add Member
        </button>
      </Box>

      {/* Dept summary */}
      <Box sx={{ display: 'flex', gap: '12px', mt: 3, mb: 4, flexWrap: 'wrap' }}>
        {Object.entries(deptColor).map(([dept, color]) => {
          const count = team.filter(m => m.dept === dept).length;
          if (!count) return null;
          return (
            <Box key={dept} sx={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '20px', border: '1px solid #e5e7eb', background: '#fff' }}>
              <Box sx={{ width: '8px', height: '8px', borderRadius: '50%', background: color }} />
              <p style={{ fontSize: '13px', color: '#374151', margin: 0 }}>{dept} · {count}</p>
            </Box>
          );
        })}
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}><CircularProgress /></Box>
      ) : (
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px' }}>
          {team.map(member => (
            <Card key={member._id} sx={{ borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', p: 3, textAlign: 'center', position: 'relative' }}>
              <button onClick={() => handleDelete(member._id)} style={{ position: 'absolute', top: '10px', right: '12px', background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', fontSize: '18px', lineHeight: 1 }} title="Remove member">&times;</button>
              <Box sx={{
                width: '56px', height: '56px', borderRadius: '50%', background: member.color || '#3b82f6',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontWeight: 700, fontSize: '16px', margin: '0 auto 12px'
              }}>{member.avatar}</Box>
              <p style={{ fontSize: '15px', fontWeight: 600, color: '#111827', margin: '0 0 4px' }}>{member.name}</p>
              <p style={{ fontSize: '13px', color: '#6b7280', margin: '0 0 12px' }}>{member.role}</p>
              <Box sx={{ display: 'inline-block', padding: '3px 10px', borderRadius: '20px', background: `${member.color || '#3b82f6'}20`, mb: 2 }}>
                <p style={{ fontSize: '12px', fontWeight: 600, color: member.color || '#3b82f6', margin: 0 }}>{member.dept}</p>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-around', borderTop: '1px solid #e5e7eb', pt: 2 }}>
                <Box sx={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '16px', fontWeight: 700, color: '#111827', margin: 0 }}>{member.projects}</p>
                  <p style={{ fontSize: '11px', color: '#6b7280', margin: 0 }}>Projects</p>
                </Box>
                <Box sx={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '16px', fontWeight: 700, color: '#111827', margin: 0 }}>{member.tasks}</p>
                  <p style={{ fontSize: '11px', color: '#6b7280', margin: 0 }}>Tasks</p>
                </Box>
              </Box>
            </Card>
          ))}
        </Box>
      )}

      {/* Add Member Modal */}
      {showModal && (
        <Box onClick={() => resetForm()} sx={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <Box onClick={e => e.stopPropagation()} sx={{ background: '#fff', borderRadius: '16px', padding: '28px', width: '100%', maxWidth: '420px', boxShadow: '0 10px 40px rgba(0,0,0,0.15)' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 600, margin: '0 0 20px' }}>Add New Member</h3>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ fontSize: '13px', fontWeight: 500, color: '#374151', display: 'block', marginBottom: '4px' }}>Full Name *</label>
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. John Doe" style={inputStyle} />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ fontSize: '13px', fontWeight: 500, color: '#374151', display: 'block', marginBottom: '4px' }}>Role *</label>
              <input value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} placeholder="e.g. Frontend Developer" style={inputStyle} />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ fontSize: '13px', fontWeight: 500, color: '#374151', display: 'block', marginBottom: '4px' }}>Department *</label>
              <select value={form.dept} onChange={e => setForm({ ...form, dept: e.target.value })} style={{ ...inputStyle, cursor: 'pointer' }}>
                <option value="">Select department</option>
                {Object.keys(deptColor).map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ fontSize: '13px', fontWeight: 500, color: '#374151', display: 'block', marginBottom: '6px' }}>Avatar Color</label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {colorOptions.map(c => (
                  <div key={c} onClick={() => setForm({ ...form, color: c })} style={{
                    width: '28px', height: '28px', borderRadius: '50%', background: c, cursor: 'pointer',
                    border: form.color === c ? '3px solid #111' : '2px solid transparent', boxSizing: 'border-box'
                  }} />
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: '13px', fontWeight: 500, color: '#374151', display: 'block', marginBottom: '4px' }}>Projects</label>
                <input type="number" min="0" value={form.projects} onChange={e => setForm({ ...form, projects: Number(e.target.value) })} style={inputStyle} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: '13px', fontWeight: 500, color: '#374151', display: 'block', marginBottom: '4px' }}>Tasks</label>
                <input type="number" min="0" value={form.tasks} onChange={e => setForm({ ...form, tasks: Number(e.target.value) })} style={inputStyle} />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button onClick={resetForm} style={{ padding: '10px 20px', background: '#f3f4f6', color: '#374151', border: '1px solid #e5e7eb', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, fontSize: '14px' }}>Cancel</button>
              <button onClick={handleAdd} disabled={submitting} style={{ padding: '10px 20px', background: submitting ? '#93c5fd' : '#3b82f6', color: '#fff', border: 'none', borderRadius: '8px', cursor: submitting ? 'default' : 'pointer', fontWeight: 600, fontSize: '14px' }}>
                {submitting ? 'Adding...' : 'Add Member'}
              </button>
            </div>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default Team;
