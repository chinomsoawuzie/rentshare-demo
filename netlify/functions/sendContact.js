// sendContact.js
// Netlify serverless function to receive contact messages from the details page.
// Adds basic validation, a honeypot field to catch bots, simple in-memory rate-limiting (demo-only),
// and optional SendGrid integration when `SENDGRID_API_KEY` is provided as an env var.

const SEND_LIMIT = 10; // max submissions per window per IP
const WINDOW_MS = 60 * 60 * 1000; // 1 hour

// In-memory store: { ip: { count: number, firstSeen: timestamp } }
// NOTE: This is demo-only and will not persist across function instances or restarts.
const ipStore = new Map();

function getClientIp(headers) {
  return headers['x-nf-client-connection-ip'] || headers['x-forwarded-for'] || headers['client-ip'] || headers['true-client-ip'] || 'unknown';
}

async function sendViaSendGrid({ name, email, message, listingId }){
  const key = process.env.SENDGRID_API_KEY;
  const from = process.env.SENDER_EMAIL || 'no-reply@example.com';
  const to = process.env.RECEIVER_EMAIL || process.env.SENDER_EMAIL || 'owner@example.com';
  if(!key) throw new Error('No SendGrid API key provided');

  const payload = {
    personalizations: [{ to: [{ email: to }] }],
    from: { email: from },
    subject: `Contact about listing ${listingId || ''}`,
    content: [{ type: 'text/plain', value: `Name: ${name}\nEmail: ${email}\nListing: ${listingId}\n\n${message}` }]
  };

  // Use fetch (Node 18+). Netlify functions run on Node 18+ so fetch should be available.
  const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer ' + key,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if(!res.ok){
    const text = await res.text();
    throw new Error('SendGrid error: ' + res.status + ' ' + text);
  }
  return true;
}

exports.handler = async function(event, context) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const data = JSON.parse(event.body || '{}');
    const { name, email, message, listingId, website } = data; // `website` is honeypot

    // Honeypot check
    if (website && website.trim() !== '') {
      console.warn('Honeypot triggered, rejecting submission.');
      return { statusCode: 400, body: JSON.stringify({ ok: false, error: 'Spam detected' }) };
    }

    // Basic validation
    if (!name || !email || !message) {
      return { statusCode: 400, body: JSON.stringify({ ok: false, error: 'Missing fields' }) };
    }

    // Rate limiting per IP (demo only)
    const ip = getClientIp(event.headers || {});
    const now = Date.now();
    const entry = ipStore.get(ip) || { count: 0, firstSeen: now };
    if (now - entry.firstSeen > WINDOW_MS) {
      entry.count = 0; entry.firstSeen = now;
    }
    entry.count += 1;
    ipStore.set(ip, entry);
    if (entry.count > SEND_LIMIT) {
      console.warn('Rate limit exceeded for IP', ip);
      return { statusCode: 429, body: JSON.stringify({ ok: false, error: 'Rate limit exceeded' }) };
    }

    // Log the message (for demo). In production persist to DB or send email.
    console.log('Contact request received:', { name, email, listingId, ip, when: new Date().toISOString() });

    // Optional SendGrid integration
    if (process.env.SENDGRID_API_KEY) {
      try {
        await sendViaSendGrid({ name, email, message, listingId });
        return { statusCode: 200, body: JSON.stringify({ ok: true, message: 'Message forwarded via SendGrid.' }) };
      } catch (err) {
        console.error('SendGrid send failed', err);
        // fallthrough to return demo success but warn caller
        return { statusCode: 500, body: JSON.stringify({ ok: false, error: 'Failed to send email' }) };
      }
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true, message: 'Message received (demo).' })
    };
  } catch (err) {
    console.error('sendContact error', err);
    return { statusCode: 500, body: JSON.stringify({ ok: false, error: 'Server error' }) };
  }
};
