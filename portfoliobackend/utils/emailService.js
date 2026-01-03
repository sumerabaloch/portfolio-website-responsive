const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

exports.verifyEmailConfig = async () => {
  await transporter.verify();
  console.log('📧 Email service checked');
};

exports.sendContactEmail = async (contact) => {
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: process.env.EMAIL_TO,
    subject: `New Contact: ${contact.subject}`,
    html: `
      <h3>New Message</h3>
      <p><b>Name:</b> ${contact.name}</p>
      <p><b>Email:</b> ${contact.email}</p>
      <p><b>Message:</b> ${contact.message}</p>
    `
  });
};