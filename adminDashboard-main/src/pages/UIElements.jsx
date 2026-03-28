import React, { useState } from 'react';
import { Box, Card, Button, Chip, LinearProgress, CircularProgress, Switch, Slider } from '@mui/material';

const UIElements = () => {
  const [switchOn, setSwitchOn] = useState(true);
  const [slider, setSlider] = useState(60);

  const Section = ({ title, children }) => (
    <Card sx={{ borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', p: 3, mb: 3 }}>
      <p style={{ fontSize: '15px', fontWeight: 600, color: '#111827', marginBottom: '16px' }}>{title}</p>
      {children}
    </Card>
  );

  return (
    <Box sx={{ width: '100%', minHeight: '100%', padding: '20px', boxSizing: 'border-box' }}>
      <h2 style={{ fontSize: '22px', fontWeight: 600, marginBottom: '4px' }}>UI Elements</h2>
      <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '24px' }}>Component library preview</p>

      {/* Buttons */}
      <Section title="Buttons">
        <Box sx={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Button variant="contained" sx={{ textTransform: 'none', borderRadius: '8px' }}>Primary</Button>
          <Button variant="outlined" sx={{ textTransform: 'none', borderRadius: '8px' }}>Outlined</Button>
          <Button variant="contained" color="success" sx={{ textTransform: 'none', borderRadius: '8px' }}>Success</Button>
          <Button variant="contained" color="error" sx={{ textTransform: 'none', borderRadius: '8px' }}>Danger</Button>
          <Button variant="contained" color="warning" sx={{ textTransform: 'none', borderRadius: '8px' }}>Warning</Button>
          <Button variant="contained" disabled sx={{ textTransform: 'none', borderRadius: '8px' }}>Disabled</Button>
        </Box>
      </Section>

      {/* Badges / Chips */}
      <Section title="Badges & Chips">
        <Box sx={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Chip label="Default" />
          <Chip label="Primary" color="primary" />
          <Chip label="Success" color="success" />
          <Chip label="Warning" color="warning" />
          <Chip label="Error" color="error" />
          <Chip label="Deletable" onDelete={() => {}} color="primary" variant="outlined" />
        </Box>
      </Section>

      {/* Progress bars */}
      <Section title="Progress">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[
            { label: 'Storage', value: 75, color: '#3b82f6' },
            { label: 'Memory', value: 45, color: '#10b981' },
            { label: 'CPU', value: 90, color: '#ef4444' },
          ].map(p => (
            <Box key={p.label}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <p style={{ fontSize: '13px', color: '#374151', margin: 0 }}>{p.label}</p>
                <p style={{ fontSize: '13px', color: '#6b7280', margin: 0 }}>{p.value}%</p>
              </Box>
              <LinearProgress variant="determinate" value={p.value}
                sx={{ height: '8px', borderRadius: '4px', bgcolor: '#f3f4f6', '& .MuiLinearProgress-bar': { background: p.color, borderRadius: '4px' } }} />
            </Box>
          ))}
        </Box>
      </Section>

      {/* Spinners + Toggle + Slider */}
      <Box sx={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <Card sx={{ flex: 1, minWidth: '200px', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', p: 3 }}>
          <p style={{ fontSize: '15px', fontWeight: 600, marginBottom: '16px' }}>Spinners</p>
          <Box sx={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <CircularProgress size={32} />
            <CircularProgress size={32} color="success" />
            <CircularProgress size={32} color="error" />
            <CircularProgress size={32} color="warning" />
          </Box>
        </Card>

        <Card sx={{ flex: 1, minWidth: '200px', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', p: 3 }}>
          <p style={{ fontSize: '15px', fontWeight: 600, marginBottom: '16px' }}>Toggle & Slider</p>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px', mb: 2 }}>
            <Switch checked={switchOn} onChange={() => setSwitchOn(!switchOn)} color="primary" />
            <p style={{ fontSize: '13px', color: '#374151', margin: 0 }}>{switchOn ? 'Enabled' : 'Disabled'}</p>
          </Box>
          <Slider value={slider} onChange={(e, v) => setSlider(v)} sx={{ color: '#3b82f6' }} />
          <p style={{ fontSize: '12px', color: '#6b7280', margin: 0 }}>Value: {slider}</p>
        </Card>
      </Box>

      {/* Alerts */}
      <Card sx={{ borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', p: 3, mt: 3 }}>
        <p style={{ fontSize: '15px', fontWeight: 600, marginBottom: '16px' }}>Alerts</p>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {[
            { type: 'success', bg: '#d1fae5', color: '#065f46', icon: '✓', msg: 'Action completed successfully!' },
            { type: 'warning', bg: '#fef3c7', color: '#92400e', icon: '⚠', msg: 'Please review your settings.' },
            { type: 'error', bg: '#fee2e2', color: '#991b1b', icon: '✕', msg: 'Something went wrong. Try again.' },
            { type: 'info', bg: '#dbeafe', color: '#1e40af', icon: 'ℹ', msg: 'New update available.' },
          ].map(a => (
            <Box key={a.type} sx={{ padding: '12px 16px', borderRadius: '8px', background: a.bg, display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontWeight: 700, color: a.color }}>{a.icon}</span>
              <p style={{ fontSize: '13px', color: a.color, margin: 0 }}>{a.msg}</p>
            </Box>
          ))}
        </Box>
      </Card>
    </Box>
  );
};

export default UIElements;
