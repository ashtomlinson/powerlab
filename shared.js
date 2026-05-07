// ── SHARED NAV ──
const NAV_HTML = `
<nav>
  <a href="index.html" class="nav-logo">
    <div class="logo-mark">
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="16" r="13" stroke="#1a6b3a" stroke-width="1.8" stroke-dasharray="64 18" stroke-dashoffset="5" stroke-linecap="round"/>
        <circle cx="16" cy="16" r="8.5" fill="#1a6b3a"/>
        <path d="M17.8 9L12.5 16.5H16.2L14.4 23L21 15H17L17.8 9Z" fill="white"/>
      </svg>
    </div>
    PowerLab Renewables
  </a>
  <ul class="nav-links">
    <li><a href="services.html">Services</a></li>
    <li><a href="how-it-works.html">How It Works</a></li>
    <li><a href="pricing.html">Pricing</a></li>
    <li><a href="about.html">About</a></li>
    <li><a href="contact.html" class="nav-cta">Get a Study</a></li>
  </ul>
  <button class="menu-toggle" onclick="toggleMenu()" aria-label="Open menu">
    <svg viewBox="0 0 22 22"><line x1="3" y1="7" x2="19" y2="7"/><line x1="3" y1="11" x2="19" y2="11"/><line x1="3" y1="15" x2="19" y2="15"/></svg>
  </button>
</nav>
<div class="mobile-menu" id="mobile-menu">
  <a href="services.html" onclick="closeMenu()">Services</a>
  <a href="how-it-works.html" onclick="closeMenu()">How It Works</a>
  <a href="pricing.html" onclick="closeMenu()">Pricing</a>
  <a href="about.html" onclick="closeMenu()">About</a>
  <a href="contact.html" class="mob-cta" onclick="closeMenu()">Get a Study</a>
</div>
`;

// ── SHARED FOOTER ──
const FOOTER_HTML = `
<footer>
  <div class="footer-inner">
    <div class="footer-top">
      <div>
        <div class="footer-brand">
          <svg viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="13" stroke="#1a6b3a" stroke-width="1.8" stroke-dasharray="64 18" stroke-dashoffset="5" stroke-linecap="round"/>
            <circle cx="16" cy="16" r="8.5" fill="#1a6b3a"/>
            <path d="M17.8 9L12.5 16.5H16.2L14.4 23L21 15H17L17.8 9Z" fill="white"/>
          </svg>
          PowerLab Renewables
        </div>
        <p class="footer-desc"><a href="https://www.powerlab.co.uk" style="color:var(--green);text-decoration:none;font-size:0.78rem">www.powerlab.co.uk</a><br><br>UK's leading independent renewable technology consultants. Based in London, covering the whole of the UK.</p>
      </div>
      <div class="footer-col">
        <h4>Services</h4>
        <ul>
          <li><a href="solar.html">Solar PV</a></li>
          <li><a href="ev-charging.html">EV Charging</a></li>
          <li><a href="heat-systems.html">Heat Systems</a></li>
          <li><a href="voltage-optimisation.html">Voltage Optimisation</a></li>
          <li><a href="battery-storage.html">Battery Storage</a></li>
          <li><a href="led-lighting.html">LED Lighting</a></li>
          <li><a href="wind-energy.html">Wind Energy</a></li>
          <li><a href="energy-bills.html">Energy Bill Reduction</a></li>
          <li><a href="carbon-net-zero.html">Carbon &amp; Net Zero</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="about.html">About Us</a></li>
          <li><a href="how-it-works.html">How It Works</a></li>
          <li><a href="pricing.html">Pricing</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Get in Touch</h4>
        <ul>
          <li><a href="mailto:info@powerlab.co.uk">info@powerlab.co.uk</a></li>
          <li><a href="tel:+442045483032">0204 548 3032</a></li>
          <li style="color:var(--ink-30);font-size:0.78rem;line-height:1.5">86-90 Paul Street<br>London EC2A 4NE</li>
          <li><a href="tel:+442045483032">0204 548 3032</a></li>
          <li><a href="contact.html">Book a study</a></li>
          <li style="color:var(--ink-30);font-size:0.78rem;line-height:1.6;margin-top:0.25rem">86-90 Paul Street<br>London EC2A 4NE</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span class="footer-copy">&copy; 2025 PowerLab Renewables Ltd. Registered in England &amp; Wales.</span>
      <div class="footer-legal">
        <a href="privacy.html">Privacy Policy</a>
        <a href="terms.html">Terms</a>
      </div>
    </div>
  </div>
</footer>
`;

// ── INJECT ──
document.addEventListener('DOMContentLoaded', function() {
  // Inject nav
  const navEl = document.getElementById('nav-placeholder');
  if (navEl) navEl.outerHTML = NAV_HTML;

  // Inject footer
  const footerEl = document.getElementById('footer-placeholder');
  if (footerEl) footerEl.outerHTML = FOOTER_HTML;

  // Highlight active nav link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });
});

// ── MOBILE MENU TOGGLE ──
function toggleMenu() {
  document.getElementById('mobile-menu').classList.toggle('open');
}
function closeMenu() {
  document.getElementById('mobile-menu').classList.remove('open');
}
document.addEventListener('click', function(e) {
  const m = document.getElementById('mobile-menu');
  const t = document.querySelector('.menu-toggle');
  if (m && m.classList.contains('open') && !m.contains(e.target) && t && !t.contains(e.target)) {
    m.classList.remove('open');
  }
});
