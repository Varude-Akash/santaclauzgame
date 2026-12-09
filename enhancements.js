(function () {
  const style = document.createElement('style');
  style.textContent = `
    html, body { min-height: 100%; }
    body { overflow-x: hidden; }
    main { width: 100vw !important; min-height: 100vh; border-radius: 0 !important; box-sizing: border-box; }
    #fullscreen { padding: 8px 12px; font-size: 12px; }
    .santa-donation { max-width: 430px; padding: 22px; border: 1px solid #70404a; border-radius: 16px; background: #151c2a; box-shadow: 0 18px 60px #0009; }
    .santa-donation h2 { margin: 0 0 8px; color: #ff7479; }
    .santa-donation p { color: #c6c8d3; line-height: 1.45; }
    .santa-donation-actions { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
    .santa-donation-actions button:first-child { background: #b52e43; }
    .santa-donation small { display: block; margin-top: 14px; color: #9299aa; }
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
      <h2>Become Santa for someone 🎁</h2>
      <p>${reason} · Gifts collected: ${window.score || document.querySelector('#score').textContent}<br><br>If this little nightmare made you smile, send a voluntary gift to help brighten someone’s Christmas.</p>
      <div class="santa-donation-actions"><button id="donate-gift" type="button">DONATE A GIFT</button><button id="play-again" type="button">PLAY AGAIN</button></div>
      <small>Donations are optional. The game stays free to play.</small>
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
