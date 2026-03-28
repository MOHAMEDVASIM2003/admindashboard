import React, { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import DashboardCard from '../component/DashboardCard';
import '../Styles/Dashboard.css';
import card1 from '../Assets/card1icon.png';
import card2 from '../Assets/card2icon.png';
import card3 from '../Assets/card3icon.png';
import card4 from '../Assets/card4icon.png';
import SalesChart from '../component/SalesChart';
import { fetchDashboardStats } from '../api/apiService';

const Dashboard = () => {
  const [stats, setStats] = useState({ totalUsers: '-', totalOrders: '-', totalSales: '-', totalPending: '-' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats()
      .then(data => setStats(data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Box
      className="dashboard"
      sx={{ width: '100%', minHeight: '100%', height: 'auto', padding: '20px', boxSizing: 'border-box', overflowY: 'auto' }}
    >
      <Box className="dbandsldb">
        <h2 className="dbtitle">Dashboard</h2>
      </Box>
      <Box
        className="cards-row"
        sx={{ display: 'flex', flexWrap: 'nowrap', gap: { xs: '8px', md: '16px' }, width: '100%', boxSizing: 'border-box', padding: '10px' }}
      >
        <DashboardCard title="Total User"    card={card1} value={loading ? '...' : stats.totalUsers}   change="Registered users"       color="purple" />
        <DashboardCard title="Total Order"   card={card2} value={loading ? '...' : stats.totalOrders}  change="All time orders"         color="yellow" />
        <DashboardCard title="Total Sales"   card={card3} value={loading ? '...' : stats.totalSales}   change="Completed order revenue" color="green"  />
        <DashboardCard title="Total Pending" card={card4} value={loading ? '...' : stats.totalPending} change="Awaiting fulfillment"     color="red"    />
      </Box>
      <Box sx={{ width: '100%', height: 'auto', mt: 2 }}>
        <SalesChart />
      </Box>
    </Box>
  );
};

export default Dashboard;
