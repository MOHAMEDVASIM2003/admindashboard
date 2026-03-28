import React, { useEffect } from 'react';
import { Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate('/dashboard'), 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <Box sx={{ width: '100%', minHeight: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px' }}>
      <Box sx={{ width: '64px', height: '64px', borderRadius: '50%', background: '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px' }}>
        👋
      </Box>
      <h2 style={{ fontSize: '22px', fontWeight: 600, color: '#111827', margin: 0 }}>You've been logged out</h2>
      <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Redirecting to dashboard in 3 seconds...</p>
      <button onClick={() => navigate('/dashboard')}
        style={{ padding: '10px 24px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px' }}>
        Go to Dashboard
      </button>
    </Box>
  );
};

export default Logout;
