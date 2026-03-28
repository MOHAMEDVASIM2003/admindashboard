import fashion1 from '../Assets/fashion1.png';
import mobile1 from '../Assets/mobile1.png';
import watch1 from '../Assets/watch1.png';
import watch2 from '../Assets/watch2.png';
import watch3 from '../Assets/watch3.png';
import national1 from '../Assets/national1.png';

// ─── Dashboard Stats ────────────────────────────────────────
export const dummyDashboardStats = {
  totalUsers: 1254,
  totalOrders: 856,
  totalSales: '$45,230',
  totalPending: 123,
};

// ─── Products ───────────────────────────────────────────────
export const dummyProducts = [
  {
    _id: 'p1',
    category: 'Electronics',
    type: 'Smartphone',
    brand: 'Apple',
    productName: 'iPhone 15 Pro',
    piece: 45,
    price: 999,
    selectedColor: ['#000000', '#FFFFFF'],
    rating: 5,
    favorites: true,
    image: mobile1,
  },
  {
    _id: 'p2',
    category: 'Fashion',
    type: 'Clothing',
    brand: 'Nike',
    productName: 'Air Max Sneakers',
    piece: 120,
    price: 180,
    selectedColor: ['#FF0000', '#000000', '#FFFFFF'],
    rating: 4,
    favorites: false,
    image: fashion1,
  },
  {
    _id: 'p3',
    category: 'Electronics',
    type: 'Watch',
    brand: 'Samsung',
    productName: 'Galaxy Watch 6',
    piece: 60,
    price: 349,
    selectedColor: ['#000000', '#008000'],
    rating: 4,
    favorites: true,
    image: watch1,
  },
  {
    _id: 'p4',
    category: 'Electronics',
    type: 'Watch',
    brand: 'Apple',
    productName: 'Apple Watch Ultra',
    piece: 30,
    price: 799,
    selectedColor: ['#000000', '#FFFFFF'],
    rating: 5,
    favorites: false,
    image: watch2,
  },
  {
    _id: 'p5',
    category: 'Fashion',
    type: 'Accessories',
    brand: 'Fossil',
    productName: 'Classic Leather Watch',
    piece: 80,
    price: 150,
    selectedColor: ['#000000', '#0000FF'],
    rating: 3,
    favorites: true,
    image: watch3,
  },
  {
    _id: 'p6',
    category: 'Electronics',
    type: 'Smartphone',
    brand: 'Samsung',
    productName: 'Galaxy S24 Ultra',
    piece: 55,
    price: 1199,
    selectedColor: ['#000000', '#0000FF', '#008000'],
    rating: 5,
    favorites: false,
    image: national1,
  },
  {
    _id: 'p7',
    category: 'Fashion',
    type: 'Clothing',
    brand: 'Adidas',
    productName: 'Ultraboost 23',
    piece: 90,
    price: 190,
    selectedColor: ['#FFFFFF', '#000000'],
    rating: 4,
    favorites: false,
    image: fashion1,
  },
  {
    _id: 'p8',
    category: 'Electronics',
    type: 'Watch',
    brand: 'Garmin',
    productName: 'Fenix 7X Pro',
    piece: 25,
    price: 899,
    selectedColor: ['#000000'],
    rating: 5,
    favorites: true,
    image: watch1,
  },
];

// ─── Orders ─────────────────────────────────────────────────
export const dummyOrders = [
  { _id: 'o1', order_id: 'ORD-2025-001', buyer_name: 'John Smith', buyer_address: '123 Main St, New York', status: 'completed', buy_product_type: 'Electronics', buy_product_name: 'iPhone 15 Pro', count: 1, amount: 999, date: '2025-06-01' },
  { _id: 'o2', order_id: 'ORD-2025-002', buyer_name: 'Sarah Johnson', buyer_address: '456 Oak Ave, Los Angeles', status: 'pending', buy_product_type: 'Fashion', buy_product_name: 'Air Max Sneakers', count: 2, amount: 360, date: '2025-06-02' },
  { _id: 'o3', order_id: 'ORD-2025-003', buyer_name: 'Mike Davis', buyer_address: '789 Pine Rd, Chicago', status: 'completed', buy_product_type: 'Electronics', buy_product_name: 'Galaxy Watch 6', count: 1, amount: 349, date: '2025-06-02' },
  { _id: 'o4', order_id: 'ORD-2025-004', buyer_name: 'Emily Brown', buyer_address: '321 Elm St, Houston', status: 'ongoing', buy_product_type: 'Electronics', buy_product_name: 'Apple Watch Ultra', count: 1, amount: 799, date: '2025-06-03' },
  { _id: 'o5', order_id: 'ORD-2025-005', buyer_name: 'James Wilson', buyer_address: '654 Maple Dr, Phoenix', status: 'Rejected', buy_product_type: 'Fashion', buy_product_name: 'Classic Leather Watch', count: 1, amount: 150, date: '2025-06-03' },
  { _id: 'o6', order_id: 'ORD-2025-006', buyer_name: 'Lisa Anderson', buyer_address: '987 Cedar Ln, Dallas', status: 'completed', buy_product_type: 'Electronics', buy_product_name: 'Galaxy S24 Ultra', count: 1, amount: 1199, date: '2025-06-04' },
  { _id: 'o7', order_id: 'ORD-2025-007', buyer_name: 'Robert Taylor', buyer_address: '147 Birch Ave, Miami', status: 'pending', buy_product_type: 'Fashion', buy_product_name: 'Ultraboost 23', count: 3, amount: 570, date: '2025-06-04' },
  { _id: 'o8', order_id: 'ORD-2025-008', buyer_name: 'Amanda Martinez', buyer_address: '258 Walnut St, Seattle', status: 'completed', buy_product_type: 'Electronics', buy_product_name: 'Fenix 7X Pro', count: 1, amount: 899, date: '2025-06-05' },
  { _id: 'o9', order_id: 'ORD-2025-009', buyer_name: 'David Clark', buyer_address: '369 Spruce Ct, Denver', status: 'ongoing', buy_product_type: 'Electronics', buy_product_name: 'iPhone 15 Pro', count: 2, amount: 1998, date: '2025-06-05' },
  { _id: 'o10', order_id: 'ORD-2025-010', buyer_name: 'Jennifer Lee', buyer_address: '480 Ash Blvd, Boston', status: 'completed', buy_product_type: 'Fashion', buy_product_name: 'Air Max Sneakers', count: 1, amount: 180, date: '2025-06-06' },
];

// ─── Sales Chart ────────────────────────────────────────────
export const dummySalesChart = {
  chartData: [
    { name: '2025-05-21', value: 2500 },
    { name: '2025-05-23', value: 3200 },
    { name: '2025-05-25', value: 1800 },
    { name: '2025-05-27', value: 4100 },
    { name: '2025-05-29', value: 3600 },
    { name: '2025-06-01', value: 5200 },
    { name: '2025-06-03', value: 4800 },
    { name: '2025-06-05', value: 6100 },
  ],
  dealsData: [
    { order_id: 'ORD-2025-005', buyer_name: 'James Wilson', buy_product_name: 'Classic Leather Watch', buy_product_type: 'Fashion', count: 1, amount: 150, status: 'Rejected' },
    { order_id: 'ORD-2025-006', buyer_name: 'Lisa Anderson', buy_product_name: 'Galaxy S24 Ultra', buy_product_type: 'Electronics', count: 1, amount: 1199, status: 'completed' },
    { order_id: 'ORD-2025-007', buyer_name: 'Robert Taylor', buy_product_name: 'Ultraboost 23', buy_product_type: 'Fashion', count: 3, amount: 570, status: 'pending' },
    { order_id: 'ORD-2025-008', buyer_name: 'Amanda Martinez', buy_product_name: 'Fenix 7X Pro', buy_product_type: 'Electronics', count: 1, amount: 899, status: 'completed' },
    { order_id: 'ORD-2025-009', buyer_name: 'David Clark', buy_product_name: 'iPhone 15 Pro', buy_product_type: 'Electronics', count: 2, amount: 1998, status: 'ongoing' },
    { order_id: 'ORD-2025-010', buyer_name: 'Jennifer Lee', buy_product_name: 'Air Max Sneakers', buy_product_type: 'Fashion', count: 1, amount: 180, status: 'completed' },
  ],
};

// ─── Team Members ───────────────────────────────────────────
export const dummyTeam = [
  { _id: 't1', name: 'Sarah Connor', role: 'CEO & Founder', dept: 'Executive', avatar: 'SC', color: '#3b82f6', projects: 12, tasks: 34 },
  { _id: 't2', name: 'James Wilson', role: 'CTO', dept: 'Engineering', avatar: 'JW', color: '#8b5cf6', projects: 8, tasks: 27 },
  { _id: 't3', name: 'Mia Patel', role: 'Lead Designer', dept: 'Design', avatar: 'MP', color: '#ec4899', projects: 10, tasks: 41 },
  { _id: 't4', name: 'Tom Harrison', role: 'Senior Dev', dept: 'Engineering', avatar: 'TH', color: '#10b981', projects: 6, tasks: 52 },
  { _id: 't5', name: 'Lisa Chen', role: 'Marketing Lead', dept: 'Marketing', avatar: 'LC', color: '#f59e0b', projects: 5, tasks: 23 },
  { _id: 't6', name: 'Ryan Fox', role: 'Sales Manager', dept: 'Sales', avatar: 'RF', color: '#ef4444', projects: 7, tasks: 18 },
  { _id: 't7', name: 'Nina Gomez', role: 'HR Manager', dept: 'HR', avatar: 'NG', color: '#06b6d4', projects: 4, tasks: 15 },
  { _id: 't8', name: 'Chris Park', role: 'DevOps', dept: 'Engineering', avatar: 'CP', color: '#6366f1', projects: 9, tasks: 38 },
];

// ─── Todos ──────────────────────────────────────────────────
export const dummyTodos = [
  { _id: 'td1', text: 'Review Q4 sales report', done: false, priority: 'high' },
  { _id: 'td2', text: 'Update product inventory', done: true, priority: 'medium' },
  { _id: 'td3', text: 'Schedule team standup', done: false, priority: 'low' },
  { _id: 'td4', text: 'Fix dashboard bug', done: false, priority: 'high' },
  { _id: 'td5', text: 'Send invoice to client', done: true, priority: 'medium' },
  { _id: 'td6', text: 'Prepare monthly analytics', done: false, priority: 'low' },
];

// ─── Contacts ───────────────────────────────────────────────
export const dummyContacts = [
  { _id: 'c1', name: 'Alice Johnson', role: 'Product Manager', email: 'alice@example.com', phone: '+1 234 567 8901', status: 'active', avatar: 'AJ', color: '#3b82f6' },
  { _id: 'c2', name: 'Bob Smith', role: 'Developer', email: 'bob@example.com', phone: '+1 234 567 8902', status: 'active', avatar: 'BS', color: '#10b981' },
  { _id: 'c3', name: 'Carol White', role: 'Designer', email: 'carol@example.com', phone: '+1 234 567 8903', status: 'inactive', avatar: 'CW', color: '#f59e0b' },
  { _id: 'c4', name: 'David Lee', role: 'Marketing', email: 'david@example.com', phone: '+1 234 567 8904', status: 'active', avatar: 'DL', color: '#ef4444' },
  { _id: 'c5', name: 'Eva Green', role: 'Sales', email: 'eva@example.com', phone: '+1 234 567 8905', status: 'inactive', avatar: 'EG', color: '#8b5cf6' },
  { _id: 'c6', name: 'Frank Brown', role: 'Support', email: 'frank@example.com', phone: '+1 234 567 8906', status: 'active', avatar: 'FB', color: '#06b6d4' },
];

// ─── Invoices ───────────────────────────────────────────────
export const dummyInvoices = [
  { _id: 'inv1', invoiceId: 'INV-001', client: 'Acme Corp', date: '2024-01-15', due: '2024-02-15', items: [{ description: 'Web Development', qty: 1, price: 2400 }], amount: 2400, status: 'paid' },
  { _id: 'inv2', invoiceId: 'INV-002', client: 'Globex Inc', date: '2024-01-20', due: '2024-02-20', items: [{ description: 'UI/UX Design', qty: 1, price: 1800 }], amount: 1800, status: 'pending' },
  { _id: 'inv3', invoiceId: 'INV-003', client: 'Initech', date: '2024-01-22', due: '2024-02-22', items: [{ description: 'Cloud Migration', qty: 1, price: 3200 }], amount: 3200, status: 'overdue' },
  { _id: 'inv4', invoiceId: 'INV-004', client: 'Umbrella Ltd', date: '2024-01-25', due: '2024-02-25', items: [{ description: 'SEO Audit', qty: 1, price: 950 }], amount: 950, status: 'paid' },
  { _id: 'inv5', invoiceId: 'INV-005', client: 'Stark Industries', date: '2024-01-28', due: '2024-02-28', items: [{ description: 'API Integration', qty: 2, price: 2800 }], amount: 5600, status: 'pending' },
  { _id: 'inv6', invoiceId: 'INV-006', client: 'Wayne Enterprises', date: '2024-02-01', due: '2024-03-01', items: [{ description: 'Security Audit', qty: 1, price: 4100 }], amount: 4100, status: 'paid' },
  { _id: 'inv7', invoiceId: 'INV-007', client: 'Oscorp', date: '2024-02-05', due: '2024-03-05', items: [{ description: 'Database Optimization', qty: 1, price: 1350 }], amount: 1350, status: 'overdue' },
];

// ─── Inbox Emails ───────────────────────────────────────────
export const dummyInboxData = [
  {
    _id: 'e1',
    person: '"Alex Morgan" <alex.morgan@techcorp.com>',
    subject: 'Q3 Sales Report Ready',
    text: [
      { message: 'Hi, the Q3 sales report is ready for your review. Please check the attached document and let me know your thoughts.', date: '2025-06-01T09:30:00Z', sender: 'alex.morgan@techcorp.com' },
      { message: 'Thanks Alex! I will review it today and get back to you by EOD.', date: '2025-06-01T10:15:00Z', sender: 'tamiltamil453388@gmail.com' },
      { message: 'Sounds great! Also, I have updated the revenue projections for Q4.', date: '2025-06-01T11:00:00Z', sender: 'alex.morgan@techcorp.com' },
    ],
    label: 'work',
    starred: 'true',
  },
  {
    _id: 'e2',
    person: '"Customer Support" <support@shopify.com>',
    subject: 'Your order has been shipped',
    text: [
      { message: 'Your order #ORD-2025-008 has been shipped. You can track your delivery using the link provided.', date: '2025-06-02T14:00:00Z', sender: 'support@shopify.com' },
      { message: 'Thank you for the update! When is the expected delivery date?', date: '2025-06-02T15:30:00Z', sender: 'tamiltamil453388@gmail.com' },
    ],
    label: 'customers',
    starred: 'false',
  },
  {
    _id: 'e3',
    person: '"Diana Prince" <diana@design.studio>',
    subject: 'New Dashboard Design Mockups',
    text: [
      { message: 'Hey! I have completed the new dashboard mockups. The design follows the material design guidelines we discussed.', date: '2025-06-03T08:00:00Z', sender: 'diana@design.studio' },
      { message: 'These look amazing! Can we schedule a call to discuss the color palette?', date: '2025-06-03T09:45:00Z', sender: 'tamiltamil453388@gmail.com' },
      { message: 'Sure! How about tomorrow at 2 PM?', date: '2025-06-03T10:20:00Z', sender: 'diana@design.studio' },
      { message: 'Perfect, I will send a calendar invite.', date: '2025-06-03T10:30:00Z', sender: 'tamiltamil453388@gmail.com' },
    ],
    label: 'work',
    starred: 'true',
  },
  {
    _id: 'e4',
    person: '"Newsletter" <news@techdigest.io>',
    subject: 'Weekly Tech Digest - AI & Cloud Updates',
    text: [
      { message: 'This week in tech: New AI models released, cloud computing costs dropping by 20%, and major updates to React framework.', date: '2025-06-04T06:00:00Z', sender: 'news@techdigest.io' },
    ],
    label: 'primary',
    starred: 'false',
  },
  {
    _id: 'e5',
    person: '"Mark Chen" <mark.chen@logistics.io>',
    subject: 'Inventory Alert - Low Stock Items',
    text: [
      { message: 'Alert: 5 products are running low on stock. Please review and reorder: Apple Watch Ultra (3 left), Galaxy Watch 6 (8 left), Fenix 7X Pro (2 left).', date: '2025-06-05T07:15:00Z', sender: 'mark.chen@logistics.io' },
      { message: 'Thanks for the heads up Mark. I will place the reorder today.', date: '2025-06-05T08:00:00Z', sender: 'tamiltamil453388@gmail.com' },
    ],
    label: 'work',
    starred: 'false',
  },
];
