(function () {
  const style = document.createElement('style');
  style.textContent = `
    html, body { min-height: 100%; }
    body { overflow-x: hidden; }
    main { width: 100vw !important; min-height: 100vh; border-radius: 0 !important; box-sizing: border-box; }
    main > div[style*="position:relative"] { flex: 1; display: flex; align-items: center; justify-content: center; }
    canvas { box-shadow: 0 18px 50px #0006; }
    #fullscreen { padding: 8px 12px; font-size: 12px; }
    .santa-donation { width: min(440px, 88vw); padding: 34px 32px; border: 1px solid #70404a; border-radius: 20px; background: linear-gradient(145deg, #1b2233, #121722); box-shadow: 0 18px 60px #0009; }
    .santa-donation::before { content: ''; position: absolute; inset: 0; pointer-events: none; border-radius: 20px; background: linear-gradient(120deg, transparent 20%, #ffffff0d 42%, transparent 62%); transform: translateX(-100%); animation: santa-sheen 4.8s ease-in-out infinite; }
    .santa-donation { position: relative; overflow: hidden; animation: santa-pop .42s cubic-bezier(.2,.8,.2,1) both; }
    .santa-mark { width: 62px; height: 62px; margin: 0 auto 18px; border: 1px solid #e6b65f88; border-radius: 50%; display: grid; place-items: center; color: #ffe0a3; font-size: 29px; box-shadow: 0 0 0 8px #e6b65f0d, 0 0 36px #e6b65f22; animation: santa-glow 2.4s ease-in-out infinite; }
    .santa-donation h2 { margin: 0 0 14px; color: #ffe0a3; font-size: 25px; font-weight: 800; letter-spacing: .2px; }
    .santa-donation h2::before { content: '✦'; display: inline-block; margin-right: 10px; color: #ff6268; }
    .santa-donation p { margin: 0 0 24px; color: #d5d8e2; line-height: 1.55; font-size: 15px; }
    .santa-amount { display: flex; align-items: center; margin: 0 0 18px; border: 1px solid #525969; border-radius: 10px; background: #0d121d; overflow: hidden; }
    .santa-amount span { padding-left: 13px; color: #ffe0a3; font-weight: 800; }
    .santa-amount input { width: 100%; border: 0; outline: 0; padding: 11px 12px 11px 7px; color: white; background: transparent; font: inherit; }
    .santa-donation-actions { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
    .santa-donation-actions button:first-child { background: #b52e43; border-color: #e06470; }
    .santa-donation small { display: block; margin-top: 16px; color: #9299aa; font-size: 11px; }
    @keyframes santa-pop { from { opacity: 0; transform: translateY(18px) scale(.96); } to { opacity: 1; transform: none; } }
    @keyframes santa-sheen { 0%, 55% { transform: translateX(-100%); } 80%, 100% { transform: translateX(100%); } }
    @keyframes santa-glow { 0%, 100% { box-shadow: 0 0 0 8px #e6b65f0d, 0 0 24px #e6b65f1c; } 50% { box-shadow: 0 0 0 10px #e6b65f12, 0 0 42px #e6b65f38; } }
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
      <div class="santa-mark" aria-hidden="true">✦</div>
      <h2>Become a Santa</h2>
      <p>Support a small Christmas gift for someone who needs one.</p>
      <label class="santa-amount"><span>$</span><input id="donation-amount" type="number" min="1" max="5000" step="1" value="2" inputmode="decimal" aria-label="Donation amount in US dollars"></label>
      <div class="santa-donation-actions"><button id="donate-gift" type="button">BECOME A SANTA</button><button id="play-again" type="button">PLAY AGAIN</button></div>
      <small>Optional support · The game is free to play.</small>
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
      const amount = Number(document.querySelector('#donation-amount').value);
      if (!Number.isInteger(amount) || amount < 1 || amount > 5000) throw new Error('Please choose an amount between $1 and $5,000.');
      const response = await fetch('/api/razorpay-create-support-order', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({amount, currency: 'USD'}) });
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

  const originalDraw = window.draw;
  if (originalDraw) {
    window.draw = function () {
      originalDraw();
      const canvas = document.querySelector('#game');
      const context = canvas.getContext('2d');
      context.save();
      context.globalAlpha = .65;
      for (let i = 0; i < 24; i++) {
        const x = (i * 97 + 31) % 640, y = 24 + ((i * 53) % 125), size = i % 4 === 0 ? 1.7 : 1;
        context.fillStyle = i % 5 === 0 ? '#ffe5a8' : '#dbe8ff';
        context.fillRect(x, y, size, size);
      }
      context.globalAlpha = 1;
      const horizon = context.createLinearGradient(0, 235, 0, 350);
      horizon.addColorStop(0, 'rgba(110,160,196,0)');
      horizon.addColorStop(1, 'rgba(7,12,25,.28)');
      context.fillStyle = horizon;
      context.fillRect(0, 235, 640, 115);
      context.restore();
      const glow = context.createRadialGradient(530, 58, 8, 530, 58, 90);
      glow.addColorStop(0, 'rgba(255,245,204,.18)');
      glow.addColorStop(1, 'rgba(255,245,204,0)');
      context.fillStyle = glow;
      context.fillRect(430, 0, 200, 150);
      const shade = context.createRadialGradient(320, 175, 115, 320, 175, 355);
      shade.addColorStop(0, 'rgba(0,0,0,0)');
      shade.addColorStop(1, 'rgba(3,5,12,.34)');
      context.fillStyle = shade;
      context.fillRect(0, 0, 640, 350);
    };
  }
}());
