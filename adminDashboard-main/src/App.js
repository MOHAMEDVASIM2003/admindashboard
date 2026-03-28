import './App.css';
import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import SampleGraph from './component/SampleGraph';
import ProductList from './pages/Productlist';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Box } from '@mui/material'
import Navbar from './component/Navbar';
import Sidebar from './component/Sidebar';
import Orderlist from './pages/Orderlist';
import Inbox from './pages/Inbox';
import Favorites from './pages/Favorites';
import Product from './pages/Product';
import Dashboard from './pages/Dashboard';
import Pricing from './pages/Pricing';
import Calendar from './pages/Calendar';
import Todo from './pages/Todo';
import Contact from './pages/Contact';
import Invoice from './pages/Invoice';
import UIElements from './pages/UIElements';
import Team from './pages/Team';
import Table from './pages/Table';
import Settings from './pages/Settings';
import Logout from './pages/Logout';
import { ProductProvider } from './context/ProductContext';
const queryClient = new QueryClient();


function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const toggleSidebar = () => setSidebarOpen(prev => !prev);
  const sideW = sidebarOpen ? '15vw' : '0px';
  const contentW = sidebarOpen ? '85vw' : '100vw';

  return (
    <QueryClientProvider client={queryClient}>
      <ProductProvider>
      <Box className="App" sx={{ maxWidth: '100vw', boxSizing: 'border-box' }}>
        <Box sx={{ width: contentW, height: '15vh', marginLeft: sideW, transition: 'all 0.3s ease' }}>
          <Navbar toggleSidebar={toggleSidebar} sidebarOpen={sidebarOpen} />
        </Box>
        <Box sx={{ width: sideW, height: '100vh', position: 'absolute', top: 0, overflow: 'hidden', transition: 'width 0.3s ease' }}>
          <Sidebar />
        </Box>
        <Box sx={{
          maxWidth: contentW, width: contentW, height: '85vh', marginLeft: sideW, overflowY: 'scroll',
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
          transition: 'all 0.3s ease',
        }}>
          <Routes>
            <Route path='/' element={<Navigate to='/dashboard' replace />} />
            <Route path="/productlist" element={<ProductList />} />
            <Route path='/orderlist' element={<Orderlist />} />
            <Route path='/inbox' element={<Inbox />} />
            <Route path='/favorite' element={<Favorites />} />
            <Route path='/product' element={<Product />} />
            <Route path='/dashboard' element={<Dashboard />} />
            <Route path='/dashboard1' element={<SampleGraph />} />
            <Route path='/pricing' element={<Pricing />} />
            <Route path='/calendar' element={<Calendar />} />
            <Route path='/todo' element={<Todo />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/invoice' element={<Invoice />} />
            <Route path='/uielements' element={<UIElements />} />
            <Route path='/team' element={<Team />} />
            <Route path='/table' element={<Table />} />
            <Route path='/settings' element={<Settings />} />
            <Route path='/logout' element={<Logout />} />
          </Routes>
        </Box>
      </Box>
      </ProductProvider>
    </QueryClientProvider>
  );
}

export default App;
