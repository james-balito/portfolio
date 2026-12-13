const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const { Resend } = require("resend");
require("dotenv").config();

if (!process.env.RESEND_API_KEY) {
  console.error("FATAL: RESEND_API_KEY is not set in environment variables");
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 3001;

const resend = new Resend(process.env.RESEND_API_KEY);

// ✅ Allowed origins - both development and production
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  "https://james-balito.vercel.app",
  "https://james-balito.github.io",
];

// ✅ Production CORS configuration
app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (server-to-server, mobile apps, etc.)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.warn(`CORS blocked request from: ${origin}`);
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Accept"],
    credentials: true,
    maxAge: 86400, // Cache preflight for 24 hours
  }),
);

app.set("trust proxy", 1);

// ✅ Security headers
app.use((req, res, next) => {
  res.header("X-Content-Type-Options", "nosniff");
  res.header("X-Frame-Options", "DENY");
  res.header("X-XSS-Protection", "1; mode=block");
  res.header("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

// ✅ Body parser with size limits
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

// ✅ Rate limiter
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error:
      "Too many messages sent. Please wait 15 minutes before trying again.",
  },
});

// ✅ Utility functions
const escapeHtml = (str) => {
  if (typeof str !== "string") return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
};

const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// ✅ Health check endpoint
app.get("/api/test", (req, res) => {
  res.json({
    message: "Backend is running!",
    timestamp: new Date().toISOString(),
  });
});

// ✅ Contact form endpoint
app.post("/api/contact", contactLimiter, async (req, res) => {
  console.log("📨 Contact form submission received");

  try {
    const { name, email, subject, message } = req.body;

    // Validation
    if (
      ![name, email, subject, message].every(
        (v) => typeof v === "string" && v.trim(),
      )
    ) {
      return res.status(400).json({ error: "All fields are required" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ error: "Invalid email address" });
    }

    if (name.length > 100 || subject.length > 200 || message.length > 5000) {
      return res.status(400).json({
        error: "One or more fields exceed the maximum allowed length",
      });
    }

    console.log(`📧 Sending email from: ${name} <${email}>`);

    // Sanitize inputs
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message);

    const escapeHtml = (str) =>
      String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

    // Tables and inline styles, because many email apps ignore modern CSS
    function contactEmail({ name, email, subject, message }) {
      const font = "font-family:'Segoe UI',Helvetica,Arial,sans-serif;";
      const replyLink = `mailto:${encodeURIComponent(email).replace("%40", "@")}?subject=${encodeURIComponent(`Re: ${subject}`)}`;
      const sentAt = new Date().toLocaleString("en-US", {
        dateStyle: "long",
        timeStyle: "short",
        timeZone: "Asia/Manila",
      });

      return `<!DOCTYPE html>
        <html lang="en">
        <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New portfolio message</title>
        </head>
        <body style="margin:0;padding:0;background:#ffffff;">
        <div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(name)}: ${escapeHtml(message.slice(0, 90))}</div>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;">
        <tr><td align="center" style="padding:32px 16px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;text-align:left;${font}color:#111827;">
            <tr><td style="padding-bottom:20px;border-bottom:1px solid #e5e7eb;">
            <p style="margin:0 0 8px;font-size:13px;color:#6b7280;">Portfolio enquiry</p>
            <h1 style="margin:0;font-size:20px;font-weight:600;line-height:1.4;word-break:break-word;">${escapeHtml(subject)}</h1>
            </td></tr>
            <tr><td style="padding:16px 0;border-bottom:1px solid #e5e7eb;font-size:14px;line-height:1.6;">
            <strong style="font-weight:600;">${escapeHtml(name)}</strong><br>
            <a href="${replyLink}" style="color:#4b5563;word-break:break-all;">${escapeHtml(email)}</a>
            </td></tr>
            <tr><td style="padding:24px 0;font-size:15px;line-height:1.7;color:#1f2937;word-break:break-word;">${escapeHtml(message).replace(/\r?\n/g, "<br>")}</td></tr>
            <tr><td style="padding-bottom:28px;">
            <a href="${replyLink}" style="display:inline-block;background:#111827;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;padding:11px 24px;border-radius:6px;">Reply</a>
            </td></tr>
            <tr><td style="padding-top:16px;border-top:1px solid #e5e7eb;font-size:12px;color:#9ca3af;">Received ${sentAt} (Philippine time)</td></tr>
        </table>
        </td></tr>
        </table>
        </body>
        </html>`;
    }

    module.exports = contactEmail;

    // Send email via Resend
    const { data, error } = await resend.emails.send({
      from: "Portfolio Contact Form <onboarding@resend.dev>",
      to: "jamesbalito@gmail.com",
      replyTo: email,
      subject: `Portfolio Contact: ${subject.replace(/[\r\n]+/g, " ")}`,
      html: contactEmail({ name, email, subject, message }),
      text: `From: ${name} <${email}>\n\n${message}`,
    });

    if (error) {
      console.error("❌ Resend API error:", error);
      return res.status(500).json({ error: "Failed to send email" });
    }

    console.log("✅ Email sent successfully! ID:", data?.id);

    res.json({
      message: "Email sent successfully!",
      success: true,
    });
  } catch (err) {
    console.error("❌ Server error:", err);
    res.status(500).json({ error: "Failed to send email" });
  }
});

// ✅ 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ✅ Global error handler
app.use((err, req, res, next) => {
  console.error("❌ Unhandled error:", err);
  res.status(500).json({ error: "Internal server error" });
});

// ✅ Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📧 Health check: http://localhost:${PORT}/api/test`);
  console.log(`✅ Allowed origins: ${allowedOrigins.join(", ")}`);
});
