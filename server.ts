import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';
import dotenv from 'dotenv';
import { Resend } from 'resend';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(express.json({ limit: '1mb' }));

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

// API Endpoint for Inquiry / Test Drive Email submission
app.post('/api/send-inquiry', async (req, res) => {
  try {
    const {
      fullName,
      phone,
      email,
      vehicleName,
      serviceType,
      preferredDate,
      preferredContactMethod,
      message,
    } = req.body;

    if (!fullName || !phone || !email || !preferredDate) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields (fullName, phone, email, preferredDate).',
      });
    }

    const emailSubject = `New ${serviceType === 'test-drive' ? 'Test Drive' : 'Vehicle Viewing'} Request — MOTORA ETHIOPIA`;
    const htmlBody = `
      <div style="font-family: Arial, sans-serif; background-color: #0b0c0e; color: #f5f4f0; padding: 30px; border-radius: 8px;">
        <h2 style="color: #c9a96e; border-bottom: 1px solid #333; padding-bottom: 10px;">MOTORA ETHIOPIA — Showroom Inquiry</h2>
        <p><strong>Service Requested:</strong> ${serviceType === 'test-drive' ? 'Test Drive' : 'Vehicle Viewing'}</p>
        <p><strong>Selected Vehicle:</strong> ${vehicleName || 'General Showroom Inquiry'}</p>
        <hr style="border: 0; border-top: 1px solid #272a33; margin: 20px 0;" />
        <h3 style="color: #f5f4f0;">Customer Details</h3>
        <p><strong>Full Name:</strong> ${fullName}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Preferred Date:</strong> ${preferredDate}</p>
        <p><strong>Preferred Contact Method:</strong> ${preferredContactMethod || 'Phone / Email'}</p>
        <h3 style="color: #f5f4f0; margin-top: 20px;">Additional Message</h3>
        <p style="background: #161920; padding: 15px; border-radius: 6px; color: #d4d4d8;">${message || 'No additional message provided.'}</p>
        <p style="font-size: 11px; color: #71717a; margin-top: 30px;">Sent via Motora Ethiopia official website (nahomdebebe2026@gmail.com | +251993253633)</p>
      </div>
    `;

    if (!resend) {
      console.warn('RESEND_API_KEY is not configured in environment variables.');
      return res.status(500).json({
        success: false,
        error: 'Email service is not configured on the server (RESEND_API_KEY missing). Please configure environment variables or contact via WhatsApp +251993253633.',
      });
    }

    const data = await resend.emails.send({
      from: 'Motora Ethiopia Showroom <onboarding@resend.dev>',
      to: ['nahomdebebe2026@gmail.com'],
      replyTo: email,
      subject: emailSubject,
      html: htmlBody,
    });

    return res.json({ success: true, data });
  } catch (err: any) {
    console.error('Email send error:', err);
    return res.status(500).json({
      success: false,
      error: err?.message || 'Failed to dispatch email inquiry.',
    });
  }
});

if (process.env.NODE_ENV !== 'production') {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
} else {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`MOTORA ETHIOPIA server running on http://0.0.0.0:${PORT}`);
});
