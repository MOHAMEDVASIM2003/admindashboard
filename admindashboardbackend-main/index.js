require('dotenv').config();
const express = require('express');
const connectDB = require('./db.js');
const cors = require('cors');
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const multer = require('multer');
const exphbs = require('express-handlebars');

const authRoutes = require('./routes/usercredential');
const mailfetchRoutes=require('./routes/mailfetcher');
const productroutes=require('./routes/productfetcher');
const favorites=require('./routes/favorites');
const orderRoutes = require('./routes/orders');
const dashboardRoutes = require('./routes/dashboard');
const salesChartRoutes = require('./routes/saleschart');
const teamRoutes = require('./routes/team');
const invoiceRoutes = require('./routes/invoice');
const contactRoutes = require('./routes/contact');
const todoRoutes = require('./routes/todo');
const runSeed = require('./seed');
const app = express();
const port = process.env.PORT || 3000;

async function startServer() {
  await connectDB();
  await runSeed();

  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer();
app.engine('handlebars', exphbs.engine());
app.set('view engine', 'handlebars');
app.set('views', './views');

app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads')); 


app.use(
  session({
    key: "userId",
    secret: "unknown",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 24 * 60 * 60 * 1000,
      httpOnly: true,
      secure: true,
      sameSite: 'strict'
    }
  })
);

// Use Routes
app.use('/auth', authRoutes);
app.use('/emaildata', mailfetchRoutes);
app.use('/product', productroutes);
app.use('/favorites', favorites);
app.use('/orders', orderRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/saleschart', salesChartRoutes);
app.use('/team', teamRoutes);
app.use('/invoice', invoiceRoutes);
app.use('/contact', contactRoutes);
app.use('/todo', todoRoutes);


app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: 'Multer error: ' + err.message });
  } else if (err) {
    return res.status(400).json({ error: err.message });
  }
  next();
});