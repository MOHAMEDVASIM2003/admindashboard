import React, { useState } from 'react';
import { Box, Card, CardContent, Button, Chip } from '@mui/material';

const plans = [
  {
    name: 'Starter',
    price: { monthly: '$9', yearly: '$90' },
    color: '#f3f4f6',
    btnColor: '#3b82f6',
    features: ['1 User', '5 Projects', '2GB Storage', 'Email Support', 'Basic Analytics'],
    popular: false,
  },
  {
    name: 'Pro',
    price: { monthly: '$29', yearly: '$290' },
    color: '#3b82f6',
    btnColor: '#fff',
    features: ['10 Users', '50 Projects', '20GB Storage', 'Priority Support', 'Advanced Analytics', 'API Access'],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: { monthly: '$99', yearly: '$990' },
    color: '#f3f4f6',
    btnColor: '#3b82f6',
    features: ['Unlimited Users', 'Unlimited Projects', '500GB Storage', '24/7 Support', 'Custom Analytics', 'API Access', 'SSO Login'],
    popular: false,
  },
];

const Pricing = () => {
  const [billing, setBilling] = useState('monthly');

  return (
    <Box sx={{ width: '100%', minHeight: '100%', padding: '20px', boxSizing: 'border-box' }}>
      <h2 style={{ fontSize: '22px', fontWeight: 600, marginBottom: '4px' }}>Pricing</h2>
      <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '24px' }}>Choose a plan that works for you</p>

      {/* Toggle */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
        <Box sx={{ display: 'flex', background: '#f3f4f6', borderRadius: '8px', padding: '4px', gap: '4px' }}>
          {['monthly', 'yearly'].map((b) => (
            <button
              key={b}
              onClick={() => setBilling(b)}
              style={{
                padding: '8px 24px', border: 'none', borderRadius: '6px', cursor: 'pointer',
                background: billing === b ? '#3b82f6' : 'transparent',
                color: billing === b ? '#fff' : '#374151',
                fontWeight: 500, fontSize: '14px', textTransform: 'capitalize'
              }}
            >{b} {b === 'yearly' && <span style={{ fontSize: '11px', color: billing === 'yearly' ? '#bfdbfe' : '#10b981' }}>Save 20%</span>}</button>
          ))}
        </Box>
      </Box>

      {/* Cards */}
      <Box sx={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
        {plans.map((plan) => (
          <Card key={plan.name} sx={{
            width: '280px', borderRadius: '12px', border: plan.popular ? '2px solid #3b82f6' : '1px solid #e5e7eb',
            boxShadow: plan.popular ? '0 8px 30px rgba(59,130,246,0.2)' : '0 2px 8px rgba(0,0,0,0.06)',
            position: 'relative', overflow: 'visible'
          }}>
            {plan.popular && (
              <Chip label="Most Popular" size="small" sx={{
                position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)',
                background: '#3b82f6', color: '#fff', fontWeight: 600, fontSize: '11px'
              }} />
            )}
            <CardContent sx={{ padding: '28px' }}>
              <p style={{ fontSize: '16px', fontWeight: 600, color: '#111827', marginBottom: '8px' }}>{plan.name}</p>
              <p style={{ fontSize: '36px', fontWeight: 700, color: plan.popular ? '#3b82f6' : '#111827', marginBottom: '4px' }}>
                {plan.price[billing]}
                <span style={{ fontSize: '14px', color: '#6b7280', fontWeight: 400 }}>/{billing === 'monthly' ? 'mo' : 'yr'}</span>
              </p>
              <hr style={{ border: 'none', borderTop: '1px solid #e5e7eb', margin: '20px 0' }} />
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px', mb: 3 }}>
                {plan.features.map((f) => (
                  <p key={f} style={{ fontSize: '13px', color: '#374151', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: '#10b981', fontWeight: 700 }}>✓</span> {f}
                  </p>
                ))}
              </Box>
              <Button fullWidth variant={plan.popular ? 'contained' : 'outlined'}
                sx={{ borderRadius: '8px', textTransform: 'none', fontWeight: 600, fontSize: '14px', py: 1.2 }}>
                Get Started
              </Button>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Pricing;
