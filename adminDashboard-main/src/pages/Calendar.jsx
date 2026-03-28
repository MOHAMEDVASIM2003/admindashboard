import React, { useState } from 'react';
import { Box, Card } from '@mui/material';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const events = {
  5: { label: 'Team Meeting', color: '#3b82f6' },
  12: { label: 'Product Launch', color: '#10b981' },
  18: { label: 'Client Call', color: '#f59e0b' },
  25: { label: 'Sprint Review', color: '#ef4444' },
};

const Calendar = () => {
  const today = new Date();
  const [current, setCurrent] = useState({ month: today.getMonth(), year: today.getFullYear() });

  const firstDay = new Date(current.year, current.month, 1).getDay();
  const daysInMonth = new Date(current.year, current.month + 1, 0).getDate();

  const prev = () => setCurrent(c => c.month === 0 ? { month: 11, year: c.year - 1 } : { ...c, month: c.month - 1 });
  const next = () => setCurrent(c => c.month === 11 ? { month: 0, year: c.year + 1 } : { ...c, month: c.month + 1 });

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const isToday = (d) => d === today.getDate() && current.month === today.getMonth() && current.year === today.getFullYear();

  return (
    <Box sx={{ width: '100%', minHeight: '100%', padding: '20px', boxSizing: 'border-box' }}>
      <h2 style={{ fontSize: '22px', fontWeight: 600, marginBottom: '4px' }}>Calendar</h2>
      <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '24px' }}>Manage your schedule</p>

      <Box sx={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        <Card sx={{ flex: 1, minWidth: '320px', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', p: 3 }}>
          {/* Header */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <button onClick={prev} style={{ border: 'none', background: '#f3f4f6', borderRadius: '6px', width: '32px', height: '32px', cursor: 'pointer', fontSize: '16px' }}>‹</button>
            <p style={{ fontWeight: 600, fontSize: '16px', margin: 0 }}>{MONTHS[current.month]} {current.year}</p>
            <button onClick={next} style={{ border: 'none', background: '#f3f4f6', borderRadius: '6px', width: '32px', height: '32px', cursor: 'pointer', fontSize: '16px' }}>›</button>
          </Box>

          {/* Day headers */}
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', mb: 1 }}>
            {DAYS.map(d => (
              <p key={d} style={{ textAlign: 'center', fontSize: '12px', fontWeight: 600, color: '#6b7280', margin: '4px 0' }}>{d}</p>
            ))}
          </Box>

          {/* Cells */}
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
            {cells.map((day, i) => (
              <Box key={i} sx={{
                height: '44px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                borderRadius: '8px', cursor: day ? 'pointer' : 'default',
                background: isToday(day) ? '#3b82f6' : 'transparent',
                '&:hover': day ? { background: isToday(day) ? '#2563eb' : '#f3f4f6' } : {}
              }}>
                {day && (
                  <>
                    <p style={{ fontSize: '13px', fontWeight: isToday(day) ? 700 : 400, color: isToday(day) ? '#fff' : '#111827', margin: 0 }}>{day}</p>
                    {events[day] && <Box sx={{ width: '6px', height: '6px', borderRadius: '50%', background: isToday(day) ? '#fff' : events[day].color, mt: '2px' }} />}
                  </>
                )}
              </Box>
            ))}
          </Box>
        </Card>

        {/* Upcoming events */}
        <Card sx={{ width: '240px', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', p: 3 }}>
          <p style={{ fontWeight: 600, fontSize: '15px', marginBottom: '16px' }}>Upcoming Events</p>
          {Object.entries(events).map(([day, ev]) => (
            <Box key={day} sx={{ display: 'flex', alignItems: 'center', gap: '12px', mb: 2 }}>
              <Box sx={{ width: '4px', height: '40px', borderRadius: '4px', background: ev.color, flexShrink: 0 }} />
              <Box>
                <p style={{ fontSize: '13px', fontWeight: 600, margin: 0, color: '#111827' }}>{ev.label}</p>
                <p style={{ fontSize: '12px', color: '#6b7280', margin: 0 }}>{MONTHS[current.month]} {day}, {current.year}</p>
              </Box>
            </Box>
          ))}
        </Card>
      </Box>
    </Box>
  );
};

export default Calendar;
