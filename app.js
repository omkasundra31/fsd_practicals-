// Freelance Portfolio Contact Form with Nodemailer
import express from 'express';
import bodyParser from 'body-parser';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import * as process from 'process';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Set up EJS as view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Set up static files directory
app.use(express.static(path.join(__dirname, 'public')));

// Parse URL-encoded bodies and JSON
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Create a transporter for sending emails
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'your-email@gmail.com',
    pass: process.env.EMAIL_PASS || 'your-app-password'
  },
  tls: {
    rejectUnauthorized: false // Allows self-signed certificates
  }
});

// Routes
app.get('/', (req, res) => {
  res.render('index', {
    success: req.query.success,
    error: req.query.error
  });
});

app.post('/send-message', (req, res) => {
  const { name, email, title, message } = req.body;
  
  // Form validation - HTML5 validation will handle most of this client-side
  // This is just a backup for non-HTML5 browsers
  if (!name || !email || !title || !message) {
    return res.render('index', { 
      error: 'Failed to send message. Please try again.',
      success: null
    });
  }
  
  // Email validation using regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.render('index', { 
      error: 'Failed to send message. Please try again.',
      success: null
    });
  }
  
  // Configure email details
  const mailOptions = {
    from: email,
    to: process.env.EMAIL_USER || 'your-email@gmail.com',
    subject: `Portfolio Contact: ${title}`,
    html: `
      <h2>New Portfolio Contact</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Subject:</strong> ${title}</p>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, '<br>')}</p>
    `
  };
  
  // Send email
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Error sending email:', error);
      return res.render('index', { 
        error: 'Failed to send message. Please try again.',
        success: null
      });
    }
    
    console.log('Email sent:', info.response);
    // Render success page instead of redirecting with query parameter
    res.render('success', {
      name,
      email,
      title,
      message
    });
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Portfolio server running on http://localhost:${PORT}`);
});