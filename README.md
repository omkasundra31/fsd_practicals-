# Freelance Portfolio Contact Form with Nodemailer

This project is a portfolio contact form that sends emails using Nodemailer. It features:
- A modern dark-themed portfolio design
- Contact form with validation
- Email sending functionality using Nodemailer
- Success and error messages
- Confirmation page after sending message

## Technologies Used

- Express.js - Web framework
- Nodemailer - Email sending library
- EJS - Templating engine
- dotenv - Environment variable management

## Features

- Form validation for required fields and email format
- Email sending with formatted HTML content
- Proper error handling
- Success page showing the message details
- Modern UI with responsive design

## Setup Instructions

1. Clone/download the repository
2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the root directory with your Gmail credentials:
   ```
   EMAIL_USER=your-gmail@gmail.com
   EMAIL_PASS=your-app-password
   ```
   
   > Note: For Gmail, you need to use an App Password, not your regular password.
   > See [Google's guide on App Passwords](https://support.google.com/accounts/answer/185833)

4. Start the server:
   ```
   npm start
   ```

5. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## Important Security Notes

- Never commit your .env file to version control
- Use environment variables for sensitive information
- Consider using OAuth2 for production applications instead of password authentication
