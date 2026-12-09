(function () {
  const style = document.createElement('style');
  style.textContent = `
    html, body { min-height: 100%; }
    body { overflow-x: hidden; }
    main { width: 100vw !important; min-height: 100vh; border-radius: 0 !important; box-sizing: border-box; }
    main > div[style*="position:relative"] { flex: 1; display: flex; align-items: center; justify-content: center; }
    canvas { box-shadow: 0 18px 50px #0006; }
    #fullscreen { padding: 8px 12px; font-size: 12px; }
    .santa-donation { width: min(360px, 88vw); padding: 26px 24px; border: 1px solid #70404a; border-radius: 18px; background: linear-gradient(145deg, #1b2233, #121722); box-shadow: 0 18px 60px #0009; }
    .santa-donation h2 { margin: 0 0 12px; color: #ffe0a3; font-size: 22px; }
    .santa-donation p { margin: 0 0 20px; color: #d5d8e2; line-height: 1.55; }
    .santa-donation-actions { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
    .santa-donation-actions button:first-child { background: #b52e43; border-color: #e06470; }
    .santa-donation small { display: block; margin-top: 16px; color: #9299aa; font-size: 11px; }
    @media (max-width: 600px) { main { padding: 8px !important; } canvas { max-height: calc(100vh - 190px); } }
  `;
  document.head.append(style);

  const header = document.querySelector('header');
  const fullscreen = document.createElement('button');
  fullscreen.id = 'fullscreen';
  fullscreen.type = 'button';
  fullscreen.textContent = '⛶ FULL SCREEN';
  fullscreen.onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
  header.append(fullscreen);

  const originalDie = window.die;
  window.die = function (reason) {
    originalDie(reason);
    const start = document.querySelector('#start');
    const overlay = document.querySelector('#overlay');
    start.style.display = 'none';
    document.querySelector('#description').innerHTML = `<div class="santa-donation">
      <h2>Thank you for playing.</h2>
      <p>If you would like to help bring a small Christmas gift to someone, you can contribute ₹199.</p>
      <div class="santa-donation-actions"><button id="donate-gift" type="button">GIVE A GIFT</button><button id="play-again" type="button">PLAY AGAIN</button></div>
      <small>Completely optional. The game is free to play.</small>
    </div>`;
    document.querySelector('#play-again').onclick = () => { start.style.display = ''; reset(); };
    document.querySelector('#donate-gift').onclick = donate;
    overlay.style.display = 'flex';
  };

  async function donate() {
    const button = document.querySelector('#donate-gift');
    button.disabled = true;
    button.textContent = 'OPENING CHECKOUT…';
    try {
      const response = await fetch('/api/razorpay-create-support-order', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({amount: 199, currency: 'INR'}) });
      const order = await response.json();
      if (!response.ok || !order.orderId) throw new Error(order.error || 'Checkout is unavailable.');
      await loadRazorpay();
      new window.Razorpay({key: order.keyId, amount: order.amount, currency: order.currency, name: 'Santa Devil', description: 'A voluntary Christmas gift for someone', order_id: order.orderId, handler: async payment => {
        const verify = await fetch('/api/razorpay-verify-payment', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({orderId: payment.razorpay_order_id, paymentId: payment.razorpay_payment_id, razorpaySignature: payment.razorpay_signature})});
        button.textContent = verify.ok ? 'THANK YOU, SANTA ❤️' : 'PAYMENT NEEDS REVIEW';
      }, modal: {ondismiss: () => {button.disabled = false; button.textContent = 'DONATE A GIFT';}}}).open();
    } catch (error) { button.disabled = false; button.textContent = 'DONATE A GIFT'; document.querySelector('#message').textContent = error.message; }
  }

  function loadRazorpay() {
    if (window.Razorpay) return Promise.resolve();
    return new Promise((resolve, reject) => { const script = document.createElement('script'); script.src = 'https://checkout.razorpay.com/v1/checkout.js'; script.onload = resolve; script.onerror = () => reject(new Error('Secure checkout could not be loaded.')); document.head.append(script); });
  }
}());
