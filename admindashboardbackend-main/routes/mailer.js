const nodemailer = require('nodemailer');
const path = require('path');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// ✅ Dynamically import nodemailer-express-handlebars and configure Handlebars
async function setupMailer() {
  const { default: hbs } = await import('nodemailer-express-handlebars');

  transporter.use('compile', hbs({
    viewEngine: {
      extname: '.handlebars',
      defaultLayout: false,
      layoutsDir: false, // ❗ disables layout usage safely
     
    },
    viewPath: path.join(__dirname, '../Views'), // ✅ points to template folder
    extName: '.handlebars'
  }));
}

// ✅ Wrap sendMail so setupMailer runs before sending
const sendMail = async (to, subject, name) => {
  await setupMailer(); // Ensure template engine is ready

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: to,
    subject: subject,
    template: 'welcomeemail', // views/welcomeEmail.handlebars
    context: {
      name: name,
      year: new Date().getFullYear()
    }
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent:', info.response);
    return info;
  } catch (error) {
    console.error('❌ Email error:', error);
    throw error;
  }
};

module.exports = sendMail;
