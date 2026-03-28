import React, { useState } from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { PieChart, Pie, Cell } from 'recharts';
import '../Styles/SampleGraph.css';
import { useLocation } from 'react-router-dom';
import featured1 from '../Assets/featured1.jpg';
import featured2 from '../Assets/featured2.jpg';
import featured3 from '../Assets/featured3.jpg';

const featured = [
  { name: 'Beats Headphone 2019', price: '$89.00', image: featured1 },
  { name: 'Sony WH-1000XM4', price: '$279.99', image: featured2 },
  { name: 'JBL Tune 750BTNC', price: '$119.50', image: featured3 },
];

const donutData = [
  { name: 'New Customers', value: 34249 },
  { name: 'Repeated Customers', value: 1420 },
];

const COLORS = ['darkgoldenrod', 'gray'];

const dataOctober = [
  { name: '5k', sales: 20, profit: 35 },
  { name: '10k', sales: 30, profit: 70 },
  { name: '15k', sales: 35, profit: 30 },
  { name: '20k', sales: 65, profit: 45 },
  { name: '25k', sales: 40, profit: 55 },
  { name: '30k', sales: 45, profit: 35 },
  { name: '35k', sales: 80, profit: 30 },
  { name: '40k', sales: 50, profit: 55 },
  { name: '45k', sales: 60, profit: 40 },
  { name: '50k', sales: 55, profit: 30 },
  { name: '55k', sales: 58, profit: 70 },
  { name: '60k', sales: 42, profit: 60 },
];

const dataSeptember = [
  { name: '5k', sales: 25, profit: 20 },
  { name: '10k', sales: 35, profit: 40 },
  { name: '15k', sales: 20, profit: 35 },
  { name: '20k', sales: 45, profit: 25 },
  { name: '25k', sales: 30, profit: 50 },
  { name: '30k', sales: 55, profit: 60 },
  { name: '35k', sales: 70, profit: 30 },
  { name: '40k', sales: 40, profit: 45 },
  { name: '45k', sales: 60, profit: 35 },
  { name: '50k', sales: 55, profit: 50 },
  { name: '55k', sales: 50, profit: 65 },
  { name: '60k', sales: 60, profit: 55 },
];

const salesData = [
  { year: '2015', series1: 25, series2: 0 },
  { year: '2016', series1: 70, series2: 55 },
  { year: '2017', series1: 50, series2: 35 },
  { year: '2018', series1: 60, series2: 50 },
  { year: '2019', series1: 95, series2: 90 },
];

function SampleGraph() {
  const [current, setCurrent] = useState(0);
  const location = useLocation();
  const passedMonth = location.state?.month;
  const [month, setMonth] = useState(passedMonth === 'september' ? 'September' : 'October');
  const data = month === 'October' ? dataOctober : dataSeptember;

  return (
    <div className="chartandcard">
      <div className="chart-card">
        <div className="chart-header">
          <h3 className="samptit">Revenue</h3>
          <select
            className="choosesamp"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            aria-label="Select month for revenue chart"
          >
            <option value="October">October</option>
            <option value="September">September</option>
          </select>
        </div>
        <div className="chart-wrapper">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
              <XAxis dataKey="name" tick={{ fill: '#FB7185', fontSize: 12 }} />
              <YAxis tick={{ fill: '#C084FC', fontSize: 12 }} />
              <Tooltip contentStyle={{ backgroundColor: 'white', color: 'black', border: '1px solid gray' }} />
              <Legend />
              <Area
                type="monotone"
                dataKey="sales"
                stroke="#FB7185"
                fill="#FB7185"
                fillOpacity={0.7}
                name="Sales"
              />
              <Area
                type="monotone"
                dataKey="profit"
                stroke="#C084FC"
                fill="#C084FC"
                fillOpacity={0.4}
                name="Profit"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="cards-container">
        <div className="info-card">
          <h4>Customers</h4>
          <div className="chart-wrapper">
            <PieChart width={160} height={160}>
              <Pie
                data={donutData}
                innerRadius={45}
                outerRadius={65}
                paddingAngle={0}
                dataKey="value"
              >
                {donutData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </div>
          <div className="customer-stats">
            <p>
              34,249 <span className="newcust">New Customers</span>
            </p>
            <p>
              1,420 <span className="repcust">Repeated</span>
            </p>
          </div>
        </div>
        <div className="info-card">
          <p className="feattit">Featured Product</p>
          <div className="carousel">
            <button
              className="arrow left"
              onClick={() => setCurrent((prev) => (prev - 1 + featured.length) % featured.length)}
              aria-label="Previous product"
            >
              ❮
            </button>
            <img src={featured[current].image} alt={featured[current].name} className="product-img" />
            <button
              className="arrow right"
              onClick={() => setCurrent((prev) => (prev + 1) % featured.length)}
              aria-label="Next product"
            >
              ❯
            </button>
          </div>
          <p className="product-name">{featured[current].name}</p>
          <p className="product-price">{featured[current].price}</p>
        </div>
        <div className="info-card">
          <h4>Sales Analytics</h4>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={160}>
              <LineChart data={salesData}>
                <XAxis dataKey="year" tick={{ fill: 'gray', fontSize: 10 }} />
                <YAxis tick={{ fill: 'gray', fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: 'white', color: 'black', border: '1px solid gray' }} />
                <Line
                  type="monotone"
                  dataKey="series1"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  dot={{ fill: '#3B82F6', r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="series2"
                  stroke="#10B981"
                  strokeWidth={2}
                  dot={{ fill: '#10B981', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SampleGraph;