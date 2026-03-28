import React, { useEffect, useState } from 'react';
import { Box, Card, Typography, CircularProgress } from '@mui/material';
import Tableset from '../component/Tableset';
import Filter from '../component/Filter';
import { fetchOrders } from '../api/apiService';

const Orderlist = () => {
  const [orders, setOrders] = useState([]);
  const [tablecontent, settablecontent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders()
      .then(data => {
        setOrders(data);
        settablecontent(data);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <Card sx={{ background: '#F5F6FA', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <Box sx={{ width: '97%', height: '95%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '10px' }}>
        <Typography sx={{ fontSize: { xs: '20px', sm: '24px', md: '28px', lg: '32px' } }}>Order Lists</Typography>
        {loading ? (
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '200px' }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Card elevation={1} sx={{ width: 'fit-content', height: 'fit-content', borderRadius: '10px' }}>
              <Filter settablecontent={settablecontent} orderdetail={orders} />
            </Card>
            <Card sx={{ width: '100%', height: '75%', borderRadius: '10px' }}>
              <Tableset tablecontent={tablecontent} />
            </Card>
          </>
        )}
      </Box>
    </Card>
  );
};

export default Orderlist;
