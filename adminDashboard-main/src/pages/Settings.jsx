import React, { useState } from 'react';
import { Box, Card, Switch } from '@mui/material';

const Settings = () => {
  const [profile, setProfile] = useState({ name: 'Mohamed Vasim', email: 'mohamedvasim2003@gmail.com', phone: '', bio: '' });
  const [notif, setNotif] = useState({ email: true, push: false, sms: true, updates: true });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const Section = ({ title, children }) => (
    <Card sx={{ borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', p: 3, mb: 3 }}>
      <p style={{ fontSize: '15px', fontWeight: 600, color: '#111827', marginBottom: '20px' }}>{title}</p>
      {children}
    </Card>
  );

  const Field = ({ label, name, type = 'text', value, onChange, placeholder }) => (
    <Box sx={{ mb: 2 }}>
      <p style={{ fontSize: '13px', fontWeight: 500, color: '#374151', marginBottom: '6px' }}>{label}</p>
      {type === 'textarea'
        ? <textarea value={value} onChange={onChange} placeholder={placeholder} rows={3}
            style={{ width: '100%', padding: '10px 14px', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '14px', outline: 'none', resize: 'vertical', fontFamily: 'inherit', boxSizing: 'border-box' }} />
        : <input type={type} value={value} onChange={onChange} placeholder={placeholder}
            style={{ width: '100%', padding: '10px 14px', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }} />
      }
    </Box>
  );

  return (
    <Box sx={{ width: '100%', minHeight: '100%', padding: '20px', boxSizing: 'border-box' }}>
      <h2 style={{ fontSize: '22px', fontWeight: 600, marginBottom: '4px' }}>Settings</h2>
      <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '24px' }}>Manage your account preferences</p>

      {saved && (
        <Box sx={{ padding: '12px 16px', borderRadius: '8px', background: '#d1fae5', mb: 3, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: '#065f46', fontWeight: 700 }}>✓</span>
          <p style={{ fontSize: '14px', color: '#065f46', margin: 0 }}>Settings saved successfully!</p>
        </Box>
      )}

      {/* Profile */}
      <Section title="Profile Information">
        <Box sx={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <Box sx={{ flex: 1, minWidth: '200px' }}>
            <Field label="Full Name" value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} placeholder="Your name" />
          </Box>
          <Box sx={{ flex: 1, minWidth: '200px' }}>
            <Field label="Email" type="email" value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} placeholder="your@email.com" />
          </Box>
        </Box>
        <Field label="Phone" value={profile.phone} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))} placeholder="+1 234 567 8900" />
        <Field label="Bio" type="textarea" value={profile.bio} onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))} placeholder="Tell us about yourself..." />
      </Section>

      {/* Notifications */}
      <Section title="Notifications">
        {[
          { key: 'email', label: 'Email Notifications', desc: 'Receive updates via email' },
          { key: 'push', label: 'Push Notifications', desc: 'Browser push notifications' },
          { key: 'sms', label: 'SMS Alerts', desc: 'Important alerts via SMS' },
          { key: 'updates', label: 'Product Updates', desc: 'News and feature announcements' },
        ].map(n => (
          <Box key={n.key} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, pb: 2, borderBottom: '1px solid #f3f4f6' }}>
            <Box>
              <p style={{ fontSize: '14px', fontWeight: 500, color: '#111827', margin: 0 }}>{n.label}</p>
              <p style={{ fontSize: '12px', color: '#6b7280', margin: 0 }}>{n.desc}</p>
            </Box>
            <Switch checked={notif[n.key]} onChange={() => setNotif(v => ({ ...v, [n.key]: !v[n.key] }))} color="primary" />
          </Box>
        ))}
      </Section>

      {/* Password */}
      <Section title="Change Password">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0', maxWidth: '400px' }}>
          <Field label="Current Password" type="password" value="" onChange={() => {}} placeholder="••••••••" />
          <Field label="New Password" type="password" value="" onChange={() => {}} placeholder="••••••••" />
          <Field label="Confirm New Password" type="password" value="" onChange={() => {}} placeholder="••••••••" />
        </Box>
      </Section>

      {/* Save */}
      <Box sx={{ display: 'flex', gap: '12px' }}>
        <button onClick={handleSave} style={{ padding: '10px 28px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px' }}>
          Save Changes
        </button>
        <button style={{ padding: '10px 20px', background: '#f3f4f6', color: '#374151', border: '1px solid #e5e7eb', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}>
          Cancel
        </button>
      </Box>
    </Box>
  );
};

export default Settings;
