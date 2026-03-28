import axios from 'axios';
import {
  dummyDashboardStats,
  dummyProducts,
  dummyOrders,
  dummySalesChart,
  dummyInboxData,
  dummyTeam,
  dummyTodos,
  dummyContacts,
  dummyInvoices,
} from './dummyData';

const API_BASE = 'http://localhost:3000';

// ─── Dashboard ──────────────────────────────────────────────
export const fetchDashboardStats = async () => {
  try {
    const res = await axios.get(`${API_BASE}/dashboard/stats`);
    return res.data;
  } catch {
    return dummyDashboardStats;
  }
};

// ─── Products ───────────────────────────────────────────────
export const fetchAllProducts = async () => {
  try {
    const res = await axios.get(`${API_BASE}/product/allproduct`);
    return res.data.map((p) => ({
      ...p,
      image: `${API_BASE}/${p.image}`,
    }));
  } catch {
    return dummyProducts;
  }
};

export const insertProduct = async (formData) => {
  const res = await axios.post(`${API_BASE}/product/insert`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};

export const toggleFavoriteProduct = async (productName, favorites) => {
  const res = await axios.patch(`${API_BASE}/product/addfavoriteproduct`, {
    val: [{ productName, favorites }],
  });
  return res.data;
};

// ─── Favorites ──────────────────────────────────────────────
export const fetchFavorites = async () => {
  try {
    const res = await axios.get(`${API_BASE}/favorites/all`);
    return res.data.map((p) => ({
      ...p,
      image: `${API_BASE}/${p.image}`,
    }));
  } catch {
    return dummyProducts.filter((p) => p.favorites);
  }
};

// ─── Orders ─────────────────────────────────────────────────
export const fetchOrders = async () => {
  try {
    const res = await axios.get(`${API_BASE}/orders/all`);
    return res.data;
  } catch {
    return dummyOrders;
  }
};

// ─── Sales Chart ────────────────────────────────────────────
export const fetchSalesChartData = async () => {
  try {
    const res = await axios.get(`${API_BASE}/saleschart/data`);
    return res.data;
  } catch {
    return dummySalesChart;
  }
};

// ─── Inbox ──────────────────────────────────────────────────
export const fetchInboxData = async () => {
  try {
    const res = await axios.get(`${API_BASE}/emaildata/data`);
    return res.data;
  } catch {
    return dummyInboxData;
  }
};

export const sendEmail = async ({ to, date, text }) => {
  const res = await axios.post(`${API_BASE}/emaildata/sent`, { to, date, text });
  return res.data;
};

// ─── Team ───────────────────────────────────────────────────
export const fetchTeamMembers = async () => {
  try {
    const res = await axios.get(`${API_BASE}/team/all`);
    return res.data;
  } catch {
    return dummyTeam;
  }
};

export const addTeamMember = async (member) => {
  const res = await axios.post(`${API_BASE}/team/add`, member);
  return res.data;
};

export const deleteTeamMember = async (id) => {
  const res = await axios.delete(`${API_BASE}/team/${id}`);
  return res.data;
};

// ─── Todos ──────────────────────────────────────────────────
export const fetchTodos = async () => {
  try {
    const res = await axios.get(`${API_BASE}/todo/all`);
    return res.data;
  } catch {
    return dummyTodos;
  }
};

export const addTodo = async (todo) => {
  const res = await axios.post(`${API_BASE}/todo/add`, todo);
  return res.data;
};

export const toggleTodo = async (id) => {
  const res = await axios.patch(`${API_BASE}/todo/${id}/toggle`);
  return res.data;
};

export const deleteTodo = async (id) => {
  const res = await axios.delete(`${API_BASE}/todo/${id}`);
  return res.data;
};

// ─── Contacts ───────────────────────────────────────────────
export const fetchContacts = async () => {
  try {
    const res = await axios.get(`${API_BASE}/contact/all`);
    return res.data;
  } catch {
    return dummyContacts;
  }
};

export const addContact = async (contact) => {
  const res = await axios.post(`${API_BASE}/contact/add`, contact);
  return res.data;
};

export const deleteContact = async (id) => {
  const res = await axios.delete(`${API_BASE}/contact/${id}`);
  return res.data;
};

// ─── Invoices ───────────────────────────────────────────────
export const fetchInvoices = async () => {
  try {
    const res = await axios.get(`${API_BASE}/invoice/all`);
    return res.data;
  } catch {
    return dummyInvoices;
  }
};

export const addInvoice = async (invoice) => {
  const res = await axios.post(`${API_BASE}/invoice/add`, invoice);
  return res.data;
};

export const updateInvoiceStatus = async (id, status) => {
  const res = await axios.patch(`${API_BASE}/invoice/${id}/status`, { status });
  return res.data;
};

export const deleteInvoice = async (id) => {
  const res = await axios.delete(`${API_BASE}/invoice/${id}`);
  return res.data;
};
