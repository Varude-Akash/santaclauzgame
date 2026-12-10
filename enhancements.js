(function () {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', 'G-RKRKPDBPYL');
  const ga = document.createElement('script');
  ga.async = true;
  ga.src = 'https://www.googletagmanager.com/gtag/js?id=G-RKRKPDBPYL';
  document.head.append(ga);
  const gtm = document.createElement('script');
  gtm.async = true;
  gtm.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-PHXVBDNJ';
  document.head.append(gtm);

  const style = document.createElement('style');
  style.textContent = `
    html, body { min-height: 100%; }
    body { overflow-x: hidden; }
    main { width: 100vw !important; min-height: 100vh; border-radius: 0 !important; box-sizing: border-box; }
    main > div[style*="position:relative"] { flex: 1; display: flex; align-items: center; justify-content: center; }
    canvas { box-shadow: 0 18px 50px #0006; }
    #overlay { background: radial-gradient(circle at 50% 28%, #26395fcc, #080b13f2 68%); backdrop-filter: blur(2px); }
    .intro-panel { width: min(520px, 88vw); text-align: left; padding: 30px; border: 1px solid #ffffff1c; border-radius: 24px; background: linear-gradient(145deg, #172236dd, #0b101be8); box-shadow: 0 24px 80px #0008; animation: intro-rise .65s cubic-bezier(.2,.8,.2,1) both; }
    .intro-kicker { margin-bottom: 12px; color: #ffd982; font-size: 12px; font-weight: 800; letter-spacing: .2em; }
    .intro-title { margin: 0; color: #fff; font-size: clamp(36px, 8vw, 66px); line-height: .95; letter-spacing: -.05em; text-shadow: 0 5px 22px #0008; }
    .intro-title span { color: #ff6570; }
    .intro-copy { max-width: 360px; margin: 18px 0 24px; color: #c8d1df; font-size: 15px; line-height: 1.55; }
    .intro-meta { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 24px; }
    .intro-meta span { padding: 7px 10px; border: 1px solid #ffffff18; border-radius: 99px; color: #aebbd0; background: #ffffff08; font-size: 12px; }
    .intro-panel #start { min-width: 160px; padding: 14px 24px; border-color: #ff6874; box-shadow: 0 10px 28px #b52e4338; }
    @keyframes intro-rise { from { opacity: 0; transform: translateY(24px) scale(.97); } to { opacity: 1; transform: none; } }
    #fullscreen { padding: 8px 12px; font-size: 12px; }
    .santa-donation { width: min(520px, 88vw); box-sizing: border-box; padding: 44px 48px; border: 1px solid #70404a; border-radius: 24px; background: linear-gradient(145deg, #1b2233, #121722); box-shadow: 0 24px 80px #0009; text-align: center; }
    .santa-donation::before { content: ''; position: absolute; inset: 0; pointer-events: none; border-radius: 20px; background: linear-gradient(120deg, transparent 20%, #ffffff0d 42%, transparent 62%); transform: translateX(-100%); animation: santa-sheen 4.8s ease-in-out infinite; }
    .santa-donation { position: relative; overflow: hidden; animation: santa-pop .42s cubic-bezier(.2,.8,.2,1) both; }
    .santa-art { position: relative; height: 82px; margin: -6px auto 24px; overflow: hidden; border-radius: 18px; background: linear-gradient(#1c2940, #25334a); }
    .santa-art::before { content: ''; position: absolute; width: 54px; height: 54px; top: 12px; right: 22%; border-radius: 50%; background: #ffe8b0; box-shadow: 0 0 30px #ffe8b066; }
    .santa-art::after { content: ''; position: absolute; width: 58px; height: 58px; top: 7px; right: calc(22% - 13px); border-radius: 50%; background: #1c2940; transform: translateX(14px); }
    .santa-mark { position: absolute; width: 7px; height: 7px; left: 24%; top: 25px; border-radius: 50%; background: #ffe8b0; box-shadow: 54px 19px #d9e7ff, 94px -7px #ffe8b0, 137px 27px #d9e7ff; animation: santa-twinkle 2.8s ease-in-out infinite; }
    .santa-donation h2 { margin: 0 0 14px; color: #ffe0a3; font-size: 25px; font-weight: 800; letter-spacing: .2px; }
    .santa-donation h2::before { content: ''; display: inline-block; width: 34px; height: 2px; margin: 0 12px 7px 0; background: #ff6268; }
    .santa-donation h2::after { content: ''; display: inline-block; width: 34px; height: 2px; margin: 0 0 7px 12px; background: #ff6268; }
    .santa-message { margin: 0 auto 24px; color: #f7f8fb; font-size: clamp(24px, 5vw, 34px); font-weight: 850; letter-spacing: -.035em; line-height: 1.02; }
    .santa-message strong { display: block; color: #ff7479; font-weight: 850; }
    .santa-donation p { margin: 0 0 24px; color: #d5d8e2; line-height: 1.55; font-size: 15px; }
    .santa-presets { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin: 0 0 16px; }
    .santa-preset { padding: 13px 8px; border-color: #596277; background: #0d121d; color: #d9e3f2; font-size: 16px; }
    .santa-preset.is-selected { border-color: #ff6874; background: #922c3e; color: white; box-shadow: 0 0 0 2px #ff687433; }
    .santa-amount { display: flex; align-items: center; margin: 0 0 22px; border: 1px solid #596277; border-radius: 11px; background: #0d121d; overflow: hidden; }
    .santa-amount span { padding-left: 16px; color: #ffe0a3; font-size: 20px; font-weight: 800; }
    .santa-amount input { width: 100%; border: 0; outline: 0; padding: 14px 14px 14px 9px; color: white; background: transparent; font: inherit; font-size: 18px; }
    .santa-amount-label { display: block; margin: 0 0 7px; color: #9faabd; font-size: 12px; text-align: left; }
    .santa-donation-actions { display: grid; gap: 11px; }
    .santa-donation-actions button:first-child { min-height: 74px; display: flex; align-items: center; justify-content: center; gap: 12px; background: linear-gradient(135deg, #c23b50, #8f263b); border-color: #e06470; font-size: 18px; box-shadow: 0 12px 28px #b52e4340; }
    .santa-donation-actions button:first-child small { margin: 0; color: #ffd7d9; font-size: 11px; font-weight: 500; }
    .gift-icon { position: relative; display: inline-block; width: 27px; height: 22px; border: 2px solid #ffe0a3; border-radius: 3px; background: #d84a5a; box-shadow: inset 8px 0 #ffe0a344; }
    .gift-icon::before { content: ''; position: absolute; left: 10px; top: -5px; width: 4px; height: 27px; background: #ffe0a3; }
    .gift-icon::after { content: ''; position: absolute; left: 4px; top: -9px; width: 16px; height: 8px; border: 2px solid #ffe0a3; border-bottom: 0; border-radius: 10px 10px 0 0; }
    .santa-donation-actions button:last-child { width: 100%; background: transparent; }
    .santa-donation small { display: block; margin-top: 16px; color: #9299aa; font-size: 11px; }
    @keyframes santa-pop { from { opacity: 0; transform: translateY(18px) scale(.96); } to { opacity: 1; transform: none; } }
    @keyframes santa-sheen { 0%, 55% { transform: translateX(-100%); } 80%, 100% { transform: translateX(100%); } }
    @keyframes santa-twinkle { 0%, 100% { opacity: .45; transform: scale(.8); } 50% { opacity: 1; transform: scale(1.3); } }
    @media (max-width: 600px) { main { padding: 8px !important; } canvas { max-height: calc(100vh - 190px); } }
  `;
  document.head.append(style);

  const overlay = document.querySelector('#overlay');
  const originalStart = overlay.querySelector('#start');
  overlay.innerHTML = `<div class="intro-panel"><div class="intro-kicker">✦ A WINTER NIGHTMARE</div><h1 class="intro-title">SANTA<br><span>DEVIL</span></h1><p class="intro-copy">Run through the snow, collect what you can, and stay ahead of the thing behind you.</p><div class="intro-meta"><span>← → / A D move</span><span>W / ↑ / Space jump</span><span>Touch controls supported</span></div></div><div id="emoji" hidden></div><div id="heading" hidden></div><div id="description"></div>`;
  overlay.querySelector('.intro-panel').append(originalStart);
  originalStart.textContent = 'ENTER THE NIGHT';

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
    overlay.querySelector('.intro-panel').style.display = 'none';
    start.style.display = 'none';
    document.querySelector('#description').innerHTML = `<div class="santa-donation">
      <div class="santa-art" aria-hidden="true"><i class="santa-mark"></i></div>
      <div class="santa-message">Give a child a gift.<strong>Become Santa.</strong></div>
      <p>Choose an amount to continue.</p>
      <div class="santa-presets" aria-label="Donation amount presets"><button class="santa-preset is-selected" type="button" data-amount="1">$1</button><button class="santa-preset" type="button" data-amount="5">$5</button><button class="santa-preset" type="button" data-amount="10">$10</button><button class="santa-preset" type="button" data-amount="25">$25</button></div>
      <label class="santa-amount-label" for="donation-amount">Or choose another amount</label><label class="santa-amount"><span>$</span><input id="donation-amount" type="number" min="1" max="5000" step="1" value="1" inputmode="decimal" aria-label="Custom donation amount in US dollars"></label>
      <div class="santa-donation-actions"><button id="donate-gift" type="button"><span class="gift-icon" aria-hidden="true"></span><span>BECOME A SANTA<small>Support a child’s Christmas gift</small></span></button><button id="play-again" type="button">PLAY AGAIN</button></div>
      <small>Optional support · The game is free to play.</small>
    </div>`;
    document.querySelector('#play-again').onclick = () => { start.style.display = ''; reset(); };
    document.querySelector('#donate-gift').onclick = donate;
    document.querySelectorAll('.santa-preset').forEach(preset => preset.onclick = () => {
      document.querySelector('#donation-amount').value = preset.dataset.amount;
      document.querySelectorAll('.santa-preset').forEach(item => item.classList.toggle('is-selected', item === preset));
    });
    document.querySelector('#donation-amount').oninput = () => document.querySelectorAll('.santa-preset').forEach(item => item.classList.remove('is-selected'));
    overlay.style.display = 'flex';
  };

  let audioContext, ambience;
  function startAudio() {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === 'suspended') audioContext.resume();
    if (ambience) return;
    const gain = audioContext.createGain();
    gain.gain.value = .018;
    const oscillator = audioContext.createOscillator();
    oscillator.type = 'sine'; oscillator.frequency.value = 92;
    oscillator.connect(gain).connect(audioContext.destination); oscillator.start();
    ambience = {gain, oscillator};
  }
  function tone(frequency, duration, type = 'sine', volume = .045) {
    if (!audioContext) return;
    const oscillator = audioContext.createOscillator(), gain = audioContext.createGain(), now = audioContext.currentTime;
    oscillator.type = type; oscillator.frequency.setValueAtTime(frequency, now); oscillator.frequency.exponentialRampToValueAtTime(Math.max(40, frequency * .72), now + duration);
    gain.gain.setValueAtTime(volume, now); gain.gain.exponentialRampToValueAtTime(.001, now + duration);
    oscillator.connect(gain).connect(audioContext.destination); oscillator.start(now); oscillator.stop(now + duration);
  }
  originalStart.addEventListener('click', () => { startAudio(); tone(220, .22, 'triangle', .08); });
  window.addEventListener('keydown', event => { if (['ArrowUp', 'w', ' '].includes(event.key)) { startAudio(); tone(360, .12, 'triangle', .055); } });
  const previousDie = window.die;
  window.die = function (reason) { tone(150, .45, 'sawtooth', .055); previousDie(reason); };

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
      }, modal: {ondismiss: () => {button.disabled = false; button.textContent = 'BECOME A SANTA';}}}).open();
    } catch (error) { button.disabled = false; button.textContent = 'BECOME A SANTA'; document.querySelector('#message').textContent = error.message; }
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
      context.save();
      context.translate(-camera, 0);
      context.globalCompositeOperation = 'screen';
      if (p) {
        const playerGlow = context.createRadialGradient(p.x + p.w / 2, p.y + p.h / 2, 2, p.x + p.w / 2, p.y + p.h / 2, 32);
        playerGlow.addColorStop(0, 'rgba(102, 232, 189, .32)');
        playerGlow.addColorStop(1, 'rgba(102, 232, 189, 0)');
        context.fillStyle = playerGlow;
        context.beginPath(); context.arc(p.x + p.w / 2, p.y + p.h / 2, 32, 0, Math.PI * 2); context.fill();
      }
      if (typeof santa === 'number') {
        const devilGlow = context.createRadialGradient(santa + 24, 270, 4, santa + 24, 270, 55);
        devilGlow.addColorStop(0, 'rgba(255, 51, 70, .28)');
        devilGlow.addColorStop(1, 'rgba(255, 51, 70, 0)');
        context.fillStyle = devilGlow;
        context.beginPath(); context.arc(santa + 24, 270, 55, 0, Math.PI * 2); context.fill();
      }
      context.globalCompositeOperation = 'source-over';
      if (Array.isArray(platforms)) platforms.forEach(platform => {
        if (platform.x + platform.w < camera - 20 || platform.x > camera + 660) return;
        context.fillStyle = 'rgba(5, 9, 18, .28)';
        context.fillRect(platform.x + 5, platform.y + platform.h, platform.w - 10, 7);
        context.strokeStyle = platform.kind === 'fall' ? 'rgba(255, 111, 120, .65)' : 'rgba(255,255,255,.12)';
        context.lineWidth = 1;
        context.strokeRect(platform.x, platform.y, platform.w, platform.h);
      });
      if (Array.isArray(gifts)) gifts.forEach(gift => {
        if (gift.used || gift.x < camera - 20 || gift.x > camera + 660) return;
        const pulse = 17 + Math.sin((t + gift.x) * .08) * 4;
        context.strokeStyle = 'rgba(255, 213, 107, .18)';
        context.lineWidth = 2;
        context.beginPath(); context.arc(gift.x, gift.y, pulse, 0, Math.PI * 2); context.stroke();
      });
      context.restore();
      const shade = context.createRadialGradient(320, 175, 115, 320, 175, 355);
      shade.addColorStop(0, 'rgba(0,0,0,0)');
      shade.addColorStop(1, 'rgba(3,5,12,.34)');
      context.fillStyle = shade;
      context.fillRect(0, 0, 640, 350);
    };
  }
}());
