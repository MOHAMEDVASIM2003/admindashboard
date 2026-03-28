import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useNavigate } from 'react-router-dom';
import '../Styles/SalesChart.css';
import { Box } from '@mui/material';
import { fetchSalesChartData } from '../api/apiService';

const statusClass = (status) => {
  const s = status?.toLowerCase();
  if (s === 'completed') return 'delivered';
  if (s === 'rejected') return 'rejected';
  return 'pending';
};

function SalesChart() {
  const [chartData, setChartData] = useState([]);
  const [dealsData, setDealsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSalesChartData()
      .then(data => {
        setChartData(data.chartData || []);
        setDealsData(data.dealsData || []);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <Box
      className="sales-chart-container"
      sx={{ width: '100%', height: 'auto', display: 'flex', flexDirection: 'column', gap: '16px', boxSizing: 'border-box' }}
    >
      <Box className="sales-chart">
        <Box className="sales-header">
          <h3>Sales Details</h3>
        </Box>
        <Box onClick={() => navigate('/dashboard1')} sx={{ cursor: 'pointer', height: '30vh' }}>
          {loading ? (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#9ca3af' }}>
              Loading chart...
            </Box>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <XAxis dataKey="name" style={{ fontSize: 11, stroke: 'grey', fill: 'grey' }} />
                <YAxis style={{ fontSize: 11, stroke: 'grey', fill: 'grey' }} />
                <Tooltip contentStyle={{ backgroundColor: 'white', color: 'black', border: '1px solid gray' }} />
                <Legend />
                <Area type="linear" dot={true} dataKey="value" stroke="#0288d1" fill="#b3e5fc" />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </Box>
      </Box>

      <Box className="deals-table">
        <Box className="sales-header">
          <h3>Recent Deals</h3>
        </Box>
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Buyer</th>
              <th>Product</th>
              <th>Type</th>
              <th>Qty</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} style={{ textAlign: 'center', color: '#9ca3af', padding: '16px' }}>Loading...</td></tr>
            ) : dealsData.length === 0 ? (
              <tr><td colSpan={7} style={{ textAlign: 'center', color: '#9ca3af', padding: '16px' }}>No deals found</td></tr>
            ) : (
              dealsData.map((item, index) => (
                <tr key={index}>
                  <td>#{item.order_id}</td>
                  <td>{item.buyer_name}</td>
                  <td>{item.buy_product_name}</td>
                  <td>{item.buy_product_type}</td>
                  <td>{item.count}</td>
                  <td>₹{item.amount?.toLocaleString()}</td>
                  <td>
                    <span className={`status ${statusClass(item.status)}`}>{item.status}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </Box>
    </Box>
  );
}

export default SalesChart;
