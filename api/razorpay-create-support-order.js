const LIMITS = {USD: {min: 1, max: 5000}, INR: {min: 10, max: 50000}};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({error: 'Method not allowed'});
  const keyId = process.env.RAZORPAY_KEY_ID, keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) return res.status(500).json({error: 'Support payments are not configured.'});
  const body = typeof req.body === 'object' ? req.body : JSON.parse(req.body || '{}');
  const currency = String(body.currency || 'INR').toUpperCase(), amount = Number(body.amount), limits = LIMITS[currency];
  if (!limits || !Number.isInteger(amount) || amount < limits.min || amount > limits.max) return res.status(400).json({error: 'Choose a valid donation amount.'});
  try {
    const response = await fetch('https://api.razorpay.com/v1/orders', {method: 'POST', headers: {Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString('base64')}`, 'Content-Type': 'application/json'}, body: JSON.stringify({amount: amount * 100, currency, receipt: `santa-${Date.now()}`, notes: {purpose: 'voluntary_support', product: 'Santa Devil'}})});
    const data = await response.json();
    if (!response.ok || !data.id) return res.status(400).json({error: data?.error?.description || 'Could not create the support order.'});
    return res.status(200).json({orderId: data.id, amount: data.amount, currency: data.currency, keyId});
  } catch { return res.status(500).json({error: 'Payment service is temporarily unavailable.'}); }
}
