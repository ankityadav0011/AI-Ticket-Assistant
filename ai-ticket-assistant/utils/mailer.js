import nodemailer from "nodemailer";

export const sendMail = async (to, subject, text) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.MAILTRAP_SMTP_HOST,
      port: Number(process.env.MAILTRAP_SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.MAILTRAP_SMTP_USER,
        pass: process.env.MAILTRAP_SMTP_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: '"AI Ticket Assistant" <noreply@aitickets.com>',
      to,
      subject,
      text,
    });

    console.log("📧 Mail sent to:", to);
    console.log("📨 Message ID:", info.messageId);

    return info;
  } catch (error) {
    console.error("❌ Mail error:", error.message);
    throw error;
  }
};