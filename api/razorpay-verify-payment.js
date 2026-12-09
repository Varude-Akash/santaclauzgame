import crypto from 'node:crypto';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({paid: false, error: 'Method not allowed'});
  const secret = process.env.RAZORPAY_KEY_SECRET, body = typeof req.body === 'object' ? req.body : JSON.parse(req.body || '{}');
  if (!secret || !body.orderId || !body.paymentId || !body.razorpaySignature) return res.status(400).json({paid: false, error: 'Missing payment verification inputs.'});
  const expected = crypto.createHmac('sha256', secret).update(`${body.orderId}|${body.paymentId}`).digest('hex');
  const a = Buffer.from(expected), b = Buffer.from(String(body.razorpaySignature));
  return res.status(200).json({paid: a.length === b.length && crypto.timingSafeEqual(a, b)});
}
