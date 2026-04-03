// ─── EventHub SPA ─────────────────────────────────────────────────────────

// ── SVG Icons (inline) ────────────────────────────────────────────────────
const icons = {
  calendar: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
  mapPin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  users: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  shield: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>`,
  shieldCheck: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
  star: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  trending: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
  arrowRight: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`,
  arrowLeft: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`,
  menu: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  x: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
  mail: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  lock: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  eye: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeOff: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61M2 2l20 20"/></svg>`,
  user: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 1 0-16 0"/></svg>`,
  phone: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.1 19.79 19.79 0 0 1 1.08 3.5 2 2 0 0 1 3.06 1.3h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 16.92z"/></svg>`,
  upload: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>`,
  clock: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  ticket: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/></svg>`,
  qrCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3M21 21v.01M12 7v3a2 2 0 0 1-2 2H7M3 12h.01M12 3h.01M12 16v.01M16 12h1a2 2 0 0 1 2 2v1"/></svg>`,
  settings: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>`,
  edit: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  alert: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/></svg>`,
  heart: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  share: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>`,
  logout: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`,
  flag: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>`,
  check: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
  dashboard: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>`,
  fileText: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8"/></svg>`,
  userCog: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="15" r="3"/><circle cx="9" cy="7" r="4"/><path d="M10 15H6a4 4 0 0 0-4 4v2"/><path d="m21.7 16.4-.9-.3M15.2 13.9l-.9-.3M16.6 18.7l.3-.9M19.1 12.2l.3-.9M19.6 18.7l-1.4-1.4M16.8 12.3l-1.4-1.4M21.7 13.6l-1.4 1.4M15.2 16.1l-1.4 1.4"/></svg>`,
  barChart: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/></svg>`,
  search: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
};

// ── Helpers ────────────────────────────────────────────────────────────────
function fmtDate(dateStr, opts = { weekday: 'short', month: 'short', day: 'numeric' }) {
  return new Date(dateStr).toLocaleDateString('en-US', opts);
}

function starsHtml(rating, showEmpty = false) {
  let s = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) s += '★';
    else if (i - 0.5 <= rating) s += '½';
    else s += showEmpty ? '☆' : '';
  }
  return s;
}

function starRating(rating, total = 0, size = '') {
  if (rating === 0 && !total) return '';
  return `<div class="star-rating ${size}">
    <span class="stars" style="color:#f59e0b">${starsHtml(rating, true)}</span>
    <span style="color:#6b7488">${rating.toFixed(1)}${total ? ` (${total})` : ''}</span>
  </div>`;
}

function trustScoreHtml(score, size = 'sm') {
  const color = score >= 4 ? '#1a9e6e' : score >= 3 ? '#f59e0b' : '#dc2626';
  return `<div class="trust-score trust-score-${size}">
    <span class="stars" style="color:${color}">${starsHtml(score)}</span>
    <span class="score" style="color:${color}">${score.toFixed(1)}</span>
    <span style="font-size:0.75rem;color:#6b7488">Trust Score</span>
  </div>`;
}

function badgeHtml(status) {
  return `<span class="badge badge-${status}">${status.charAt(0).toUpperCase() + status.slice(1)}</span>`;
}

function showToast(title, desc = '') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<div class="toast-title">${title}</div>${desc ? `<div class="toast-desc">${desc}</div>` : ''}`;
  container.appendChild(toast);
  setTimeout(() => { toast.classList.add('fade-out'); setTimeout(() => toast.remove(), 300); }, 3500);
}

// ── Event Card ─────────────────────────────────────────────────────────────
function eventCardHtml(event) {
  const seatsLeft = event.capacity - event.registered;
  return `
  <a href="/events/${event.id}" class="event-card card-hover" data-link>
    <div class="event-card-img">
      <img src="${event.banner}" alt="${event.title}" loading="lazy">
      <div class="event-card-badges">
        ${badgeHtml(event.status)}
        ${event.ticketType === 'free' ? '<span class="badge badge-free">Free</span>' : ''}
      </div>
      ${seatsLeft <= 0 ? '<div class="event-sold-out"><span>Sold Out</span></div>' : ''}
    </div>
    <div class="event-card-body">
      <div class="event-card-meta">
        <span class="event-cat">${event.category}</span>
        ${event.eventType === 'online' ? '<span class="badge badge-online">Online</span>' : ''}
      </div>
      <div class="event-card-title">${event.title}</div>
      <div class="event-card-desc">${event.shortDescription}</div>
      <div class="event-card-info">
        <div class="event-info-row">${icons.calendar}<span>${fmtDate(event.date)} · ${event.startTime}</span></div>
        <div class="event-info-row">${icons.mapPin}<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${event.location}</span></div>
      </div>
      <div class="event-card-footer">
        <div class="event-organizer">
          <img src="${event.organizer.avatar}" alt="${event.organizer.name}">
          <span>${event.organizer.name}</span>
          ${event.organizer.verified ? icons.shieldCheck : ''}
        </div>
        <div class="event-price">${event.ticketType === 'free' ? 'Free' : `$${event.price}`}</div>
      </div>
      <div class="event-rating-row">
        ${starRating(event.avgRating, event.totalReviews)}
        <div class="seats-left">${icons.users}<span>${seatsLeft > 0 ? `${seatsLeft} left` : 'Full'}</span></div>
      </div>
    </div>
  </a>`;
}

// ── Navbar ─────────────────────────────────────────────────────────────────
function renderNavbar(currentPath) {
  const links = [
    { href: '/events', label: 'Explore Events' },
    { href: '/create-event', label: 'Create Event' },
    { href: '/dashboard', label: 'Dashboard' },
  ];
  const isAdmin = currentPath.startsWith('/admin');
  if (isAdmin) return '';

  return `
  <nav class="navbar">
    <div class="container">
      <a href="/" class="navbar-brand" data-link>
        <div class="navbar-logo">${icons.calendar}</div>
        EventHub
      </a>
      <div class="navbar-links">
        ${links.map(l => `<a href="${l.href}" class="navbar-link${currentPath === l.href ? ' active' : ''}" data-link>${l.label}</a>`).join('')}
      </div>
      <div class="navbar-actions">
        <a href="/admin/login" class="btn btn-ghost btn-sm" data-link>${icons.shield} Admin</a>
        <a href="/login" class="btn btn-outline btn-sm" data-link>Log in</a>
        <a href="/signup" class="btn btn-cta btn-sm" data-link>Sign up</a>
      </div>
      <button class="navbar-mobile-btn" id="mobile-toggle">${icons.menu}</button>
    </div>
    <div class="mobile-menu" id="mobile-menu">
      <div class="mobile-menu-links">
        ${links.map(l => `<a href="${l.href}" class="mobile-menu-link" data-link>${l.label}</a>`).join('')}
        <hr>
        <a href="/admin/login" class="mobile-menu-link" data-link>${icons.shield} Admin</a>
        <a href="/login" class="btn btn-outline btn-sm w-full" style="margin-top:0.25rem" data-link>Log in</a>
        <a href="/signup" class="btn btn-cta btn-sm w-full" style="margin-top:0.25rem" data-link>Sign up</a>
      </div>
    </div>
  </nav>`;
}

function renderFooter() {
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="/" class="navbar-brand" data-link style="font-size:1.05rem">
            <div class="navbar-logo" style="width:32px;height:32px">${icons.calendar}</div>EventHub
          </a>
          <p>Trusted event platform connecting organizers with attendees. Verified events, secure payments, real reviews.</p>
        </div>
        <div class="footer-col">
          <h4>Platform</h4>
          <a href="/events" data-link>Explore Events</a>
          <a href="/create-event" data-link>Create Event</a>
          <a href="/dashboard" data-link>Dashboard</a>
        </div>
        <div class="footer-col">
          <h4>Trust & Safety</h4>
          <span>Verified Organizers</span><span>Event Moderation</span>
          <span>Scam Protection</span><span>Secure Payments</span>
        </div>
        <div class="footer-col">
          <h4>Support</h4>
          <span>Help Center</span><span>Contact Us</span>
          <span>Privacy Policy</span><span>Terms of Service</span>
        </div>
      </div>
      <div class="footer-bottom">© 2026 EventHub. All rights reserved. Built with trust and transparency.</div>
    </div>
  </footer>`;
}

// ── Pages ──────────────────────────────────────────────────────────────────

function pageHome() {
  const featured = mockEvents.filter(e => e.status === 'approved').slice(0, 4);
  return `
  ${renderNavbar('/')}
  <section class="hero">
    <div class="hero-bg">
      <img src="/static/images/hero-events.jpg" alt="Events">
      <div class="hero-overlay"></div>
    </div>
    <div class="container">
      <div class="hero-content">
        <div class="hero-pill">${icons.shieldCheck} Verified &amp; Trusted Events</div>
        <h1 class="hero-title">Discover events you can <span>trust</span></h1>
        <p class="hero-desc">Browse vetted events, register securely, and get QR-based tickets instantly. Every organizer is rated by real attendees.</p>
        <div class="hero-actions">
          <a href="/events" class="btn btn-cta btn-lg" data-link>Explore Events ${icons.arrowRight}</a>
          <a href="/create-event" class="btn btn-lg" style="border:1.5px solid rgba(255,255,255,0.3);color:white;background:rgba(255,255,255,0.08)" data-link>Host an Event</a>
        </div>
      </div>
    </div>
  </section>

  <section class="stats-bar">
    <div class="container">
      <div class="stats-grid">
        <div class="stat-item">${icons.calendar}<div class="stat-value">2,400+</div><div class="stat-label">Events Hosted</div></div>
        <div class="stat-item">${icons.users}<div class="stat-value">48,000+</div><div class="stat-label">Active Users</div></div>
        <div class="stat-item">${icons.shieldCheck}<div class="stat-value">850+</div><div class="stat-label">Verified Organizers</div></div>
        <div class="stat-item">${icons.star}<div class="stat-value">4.7/5</div><div class="stat-label">Avg. Rating</div></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>Upcoming Events</h2>
          <p>Curated and verified by our moderation team</p>
        </div>
        <a href="/events" class="btn btn-outline btn-sm" data-link>View all ${icons.arrowRight}</a>
      </div>
      <div class="event-grid event-grid-4">${featured.map(eventCardHtml).join('')}</div>
    </div>
  </section>

  <section class="trust-section section">
    <div class="container">
      <div style="text-align:center;max-width:680px;margin:0 auto">
        <h2>Built on Trust &amp; Transparency</h2>
        <p style="color:var(--muted);margin-top:0.5rem">Every event goes through our moderation process. Organizers build reputation through real attendee feedback.</p>
      </div>
      <div class="trust-grid">
        <div class="trust-card">
          <div class="trust-icon">${icons.shieldCheck}</div>
          <h3>Verified Organizers</h3>
          <p>Every organizer builds a public trust score based on real feedback and completed events.</p>
        </div>
        <div class="trust-card">
          <div class="trust-icon">${icons.trending}</div>
          <h3>Anti-Scam Protection</h3>
          <p>Flagged events are reviewed by our team. Low-trust organizers face restrictions.</p>
        </div>
        <div class="trust-card">
          <div class="trust-icon">${icons.star}</div>
          <h3>Real Reviews</h3>
          <p>Only verified attendees can leave reviews. No fake ratings, no manipulation.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="cta-block">
        <h2>Ready to host your event?</h2>
        <p>Create, publish, and manage events with built-in trust and moderation tools.</p>
        <a href="/create-event" class="btn btn-cta btn-lg" data-link>Get Started Free</a>
      </div>
    </div>
  </section>
  ${renderFooter()}`;
}

function pageEvents() {
  const approved = mockEvents.filter(e => e.status === 'approved');
  return `
  ${renderNavbar('/events')}
  <div class="container section">
    <div class="page-header">
      <h1>Explore Events</h1>
      <p>Discover verified events happening near you and online</p>
    </div>
    <div class="filters">
      <div class="input-wrap">
        <span class="input-icon">${icons.search}</span>
        <input type="text" class="input has-icon" id="search-input" placeholder="Search events, locations…">
      </div>
      <select class="select" id="cat-filter" style="width:auto">
        <option value="all">All Categories</option>
        ${categories.map(c => `<option value="${c}">${c}</option>`).join('')}
      </select>
      <select class="select" id="type-filter" style="width:auto">
        <option value="all">All Types</option>
        <option value="free">Free</option>
        <option value="paid">Paid</option>
      </select>
      <select class="select" id="sort-filter" style="width:auto">
        <option value="date">Sort: Date</option>
        <option value="popular">Sort: Popular</option>
        <option value="rating">Sort: Rating</option>
        <option value="price-low">Price: Low→High</option>
        <option value="price-high">Price: High→Low</option>
      </select>
    </div>
    <div id="events-grid" class="event-grid event-grid-3" style="margin-top:2rem"></div>
  </div>
  ${renderFooter()}`;
}

function filterAndRenderEvents() {
  const search = (document.getElementById('search-input')?.value || '').toLowerCase();
  const cat = document.getElementById('cat-filter')?.value || 'all';
  const type = document.getElementById('type-filter')?.value || 'all';
  const sort = document.getElementById('sort-filter')?.value || 'date';
  const grid = document.getElementById('events-grid');
  if (!grid) return;

  let events = mockEvents.filter(e => e.status === 'approved');
  if (search) events = events.filter(e => e.title.toLowerCase().includes(search) || e.shortDescription.toLowerCase().includes(search) || e.location.toLowerCase().includes(search));
  if (cat !== 'all') events = events.filter(e => e.category === cat);
  if (type === 'free') events = events.filter(e => e.ticketType === 'free');
  if (type === 'paid') events = events.filter(e => e.ticketType === 'paid');
  events.sort((a, b) => {
    if (sort === 'popular') return b.registered - a.registered;
    if (sort === 'rating') return b.avgRating - a.avgRating;
    if (sort === 'price-low') return a.price - b.price;
    if (sort === 'price-high') return b.price - a.price;
    return new Date(a.date) - new Date(b.date);
  });
  grid.innerHTML = events.length
    ? events.map(eventCardHtml).join('')
    : '<div style="text-align:center;padding:4rem;color:var(--muted);grid-column:1/-1"><p style="font-size:1.1rem">No events found matching your filters.</p></div>';
  bindLinks();
}

function pageEventDetail(id) {
  const event = mockEvents.find(e => e.id === id);
  if (!event) return pageNotFound();
  const reviews = mockReviews.filter(r => r.eventId === id);
  const seatsLeft = event.capacity - event.registered;

  return `
  ${renderNavbar('/events')}
  <div class="event-banner">
    <img src="${event.banner}" alt="${event.title}">
    <div class="event-banner-overlay"></div>
    <a href="/events" class="event-banner-back" data-link>${icons.arrowLeft} Back to Events</a>
  </div>
  <div class="container" style="padding-top:2rem;padding-bottom:3rem">
    <div class="event-detail-grid">
      <div class="event-detail-main">
        <div>
          <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.75rem">
            ${badgeHtml(event.status)}
            <span class="event-cat">${event.category}</span>
            ${event.eventType === 'online' ? '<span class="badge badge-online">Online</span>' : ''}
          </div>
          <h1 style="font-family:var(--font-heading);font-size:clamp(1.5rem,3vw,2.25rem)">${event.title}</h1>
          <div style="display:flex;align-items:center;gap:1rem;margin-top:1rem;flex-wrap:wrap">
            ${starRating(event.avgRating, event.totalReviews, 'md')}
            <button class="btn btn-ghost btn-sm">${icons.heart} Save</button>
            <button class="btn btn-ghost btn-sm">${icons.share} Share</button>
          </div>
        </div>

        <div class="card detail-section">
          <h2>About this event</h2>
          <p>${event.description}</p>
        </div>

        ${event.instructions ? `<div class="card detail-section"><h2>Instructions</h2><p style="color:var(--muted)">${event.instructions}</p></div>` : ''}

        <div class="card detail-section">
          <h2>Organizer</h2>
          <div class="organizer-row">
            <img src="${event.organizer.avatar}" alt="${event.organizer.name}">
            <div>
              <div class="organizer-name">${event.organizer.name}${event.organizer.verified ? icons.shieldCheck : ''}</div>
              ${trustScoreHtml(event.organizer.trustScore, 'md')}
              <div class="organizer-meta">${event.organizer.completedEvents} events completed · ${event.organizer.complaints} complaints</div>
            </div>
          </div>
        </div>

        <div class="card detail-section">
          <h2>Reviews (${reviews.length})</h2>
          ${reviews.length === 0 ? '<p style="color:var(--muted)">No reviews yet.</p>' : `
          <div class="reviews-list">
            ${reviews.map(r => `
            <div class="review-item">
              <div class="review-header">
                <img src="${r.userAvatar}" alt="${r.userName}">
                <div class="review-meta">
                  <div class="review-name">${r.userName}</div>
                  <div>${starRating(r.rating)}</div>
                </div>
                <span class="review-date">${fmtDate(r.createdAt)}</span>
              </div>
              <p class="review-comment">${r.comment}</p>
              ${r.isReported ? `<div class="review-reported">${icons.alert} This review has been reported</div>` : ''}
            </div>`).join('')}
          </div>`}
        </div>
      </div>

      <div class="event-detail-sidebar">
        <div class="sidebar-sticky">
          <div class="card event-info-panel">
            <div class="event-info-panel-price">
              <div class="price">${event.ticketType === 'free' ? 'Free' : `$${event.price}`}</div>
              <div class="per">per person</div>
            </div>
            <div class="event-info-list">
              <div class="event-info-item">${icons.calendar}<span>${fmtDate(event.date, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span></div>
              <div class="event-info-item">${icons.clock}<span>${event.startTime} – ${event.endTime}</span></div>
              <div class="event-info-item">${icons.mapPin}<span>${event.location}</span></div>
              <div class="event-info-item">${icons.users}<span>${seatsLeft > 0 ? `${seatsLeft} seats remaining` : 'Sold out'}</span></div>
            </div>
            <button class="btn btn-cta btn-lg w-full" id="register-btn" ${seatsLeft <= 0 ? 'disabled' : ''}>
              ${seatsLeft <= 0 ? 'Sold Out' : event.ticketType === 'paid' ? `Register – $${event.price}` : 'Register for Free'}
            </button>
            ${event.status === 'flagged' ? `<div class="flagged-warning">${icons.alert}<span>This event has been flagged for review. Register at your own risk.</span></div>` : ''}
          </div>
          <button class="btn btn-danger w-full">${icons.alert} Report Event</button>
        </div>
      </div>
    </div>
  </div>
  ${renderFooter()}`;
}

function pageDashboard() {
  const myEvents = mockEvents.filter(e => e.organizer.id === 'o1');
  return `
  ${renderNavbar('/dashboard')}
  <div class="container section">
    <div class="dashboard-header">
      <div>
        <h1 style="font-family:var(--font-heading);font-size:2rem">Dashboard</h1>
        <p style="color:var(--muted)">Manage your events, tickets, and profile</p>
      </div>
      <a href="/create-event" class="btn btn-cta" data-link>${icons.edit} Create Event</a>
    </div>

    <div class="tabs">
      <div class="tab-list">
        <button class="tab-btn active" data-tab="tickets">${icons.ticket} My Tickets</button>
        <button class="tab-btn" data-tab="events">${icons.calendar} My Events</button>
        <button class="tab-btn" data-tab="profile">${icons.user} Profile</button>
      </div>

      <div class="tab-panel active" id="tab-tickets">
        <h2 style="font-family:var(--font-heading);font-size:1.2rem;margin-bottom:1rem">My Registrations</h2>
        <div style="display:flex;flex-direction:column;gap:1rem">
          ${mockRegistrations.map(reg => `
          <div class="ticket-card">
            <img src="${reg.event.banner}" alt="${reg.event.title}">
            <div class="ticket-info">
              <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.25rem">
                ${badgeHtml(reg.ticketStatus)}
                <span style="font-size:0.75rem;color:var(--muted)">Registered ${fmtDate(reg.registeredAt)}</span>
              </div>
              <div class="ticket-title">${reg.event.title}</div>
              <div class="ticket-meta">
                <span>${icons.calendar}${fmtDate(reg.event.date)}</span>
                <span>${icons.mapPin}${reg.event.location}</span>
              </div>
              <div class="ticket-code-row">
                <span class="ticket-code">${reg.ticketCode}</span>
                <button class="btn btn-outline btn-sm">${icons.qrCode} View QR</button>
              </div>
            </div>
          </div>`).join('')}
        </div>
      </div>

      <div class="tab-panel" id="tab-events">
        <h2 style="font-family:var(--font-heading);font-size:1.2rem;margin-bottom:1rem">Events I'm Organizing</h2>
        <div class="overflow-x-auto">
          <table class="events-table">
            <thead><tr>
              <th>Event</th><th>Date</th><th>Status</th><th>Registered</th><th>Rating</th><th>Actions</th>
            </tr></thead>
            <tbody>
              ${myEvents.map(e => `<tr>
                <td><a href="/events/${e.id}" data-link style="font-weight:700">${e.title}</a></td>
                <td class="muted">${fmtDate(e.date)}</td>
                <td>${badgeHtml(e.status)}</td>
                <td class="muted">${e.registered}/${e.capacity}</td>
                <td>${e.totalReviews > 0 ? starRating(e.avgRating) : '<span style="color:var(--muted)">—</span>'}</td>
                <td><button class="btn btn-outline btn-sm">Edit</button></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div class="rep-card">
          <h3>Your Organizer Reputation</h3>
          ${trustScoreHtml(4.8, 'md')}
          <p style="font-size:0.78rem;color:var(--muted);margin-top:0.35rem">Based on 22 completed events and attendee feedback</p>
        </div>
      </div>

      <div class="tab-panel" id="tab-profile">
        <h2 style="font-family:var(--font-heading);font-size:1.2rem;margin-bottom:1rem">Your Profile</h2>
        <div class="card profile-card" style="padding:1.5rem">
          <div class="profile-top">
            <div class="profile-avatar">JD</div>
            <div>
              <div style="font-family:var(--font-heading);font-weight:700;font-size:1.05rem">John Doe</div>
              <div style="font-size:0.875rem;color:var(--muted)">john.doe@example.com</div>
            </div>
          </div>
          <div class="profile-grid">
            <div><span class="muted">Phone:</span> +1 555-0123</div>
            <div><span class="muted">Member since:</span> Jan 2025</div>
            <div><span class="muted">Events attended:</span> 12</div>
            <div><span class="muted">Events organized:</span> 3</div>
          </div>
          <button class="btn btn-outline btn-sm">${icons.settings} Edit Profile</button>
        </div>
      </div>
    </div>
  </div>
  ${renderFooter()}`;
}

function pageLogin() {
  return `
  ${renderNavbar('/login')}
  <div class="auth-page">
    <div class="auth-box">
      <div class="auth-logo">
        <div class="auth-logo-icon">${icons.calendar}</div>
        <h1>Welcome back</h1>
        <p>Sign in to access your events and tickets</p>
      </div>
      <div class="card auth-card">
        <form class="auth-form" id="login-form">
          <div class="form-group">
            <label class="label">Email</label>
            <div class="input-wrap">
              <span class="input-icon">${icons.mail}</span>
              <input type="email" class="input has-icon" placeholder="you@example.com" required>
            </div>
          </div>
          <div class="form-group">
            <label class="label">Password</label>
            <div class="input-wrap">
              <span class="input-icon">${icons.lock}</span>
              <input type="password" class="input has-icon" id="pw-field" placeholder="••••••••" style="padding-right:2.5rem" required>
              <button type="button" class="show-password-btn" id="toggle-pw">${icons.eye}</button>
            </div>
          </div>
          <div class="check-row">
            <label><input type="checkbox" style="margin-right:0.4rem"> Remember me</label>
            <a href="#">Forgot password?</a>
          </div>
          <button type="submit" class="btn btn-cta btn-lg w-full">Sign in</button>
        </form>
        <hr class="auth-divider">
        <div class="auth-footer">Don't have an account? <a href="/signup" data-link>Sign up</a></div>
      </div>
      <div class="admin-link"><a href="/admin/login" data-link>Admin login →</a></div>
    </div>
  </div>`;
}

function pageSignup() {
  return `
  ${renderNavbar('/signup')}
  <div class="auth-page">
    <div class="auth-box">
      <div class="auth-logo">
        <div class="auth-logo-icon">${icons.calendar}</div>
        <h1>Create your account</h1>
        <p>Join thousands discovering trusted events</p>
      </div>
      <div class="card auth-card">
        <form class="auth-form" id="signup-form">
          <div class="form-row">
            <div class="form-group">
              <label class="label">First Name</label>
              <div class="input-wrap">
                <span class="input-icon">${icons.user}</span>
                <input class="input has-icon" placeholder="John" required>
              </div>
            </div>
            <div class="form-group">
              <label class="label">Last Name</label>
              <input class="input" placeholder="Doe" required>
            </div>
          </div>
          <div class="form-group">
            <label class="label">Email</label>
            <div class="input-wrap">
              <span class="input-icon">${icons.mail}</span>
              <input type="email" class="input has-icon" placeholder="you@example.com" required>
            </div>
          </div>
          <div class="form-group">
            <label class="label">Phone Number</label>
            <div class="input-wrap">
              <span class="input-icon">${icons.phone}</span>
              <input type="tel" class="input has-icon" placeholder="+1 (555) 000-0000">
            </div>
          </div>
          <div class="form-group">
            <label class="label">Password</label>
            <div class="input-wrap">
              <span class="input-icon">${icons.lock}</span>
              <input type="password" class="input has-icon" id="signup-pw" placeholder="Min. 8 characters" style="padding-right:2.5rem" required>
              <button type="button" class="show-password-btn" id="toggle-signup-pw">${icons.eye}</button>
            </div>
          </div>
          <p style="font-size:0.78rem;color:var(--muted)">By signing up, you agree to our <a href="#" style="color:var(--accent)">Terms</a> and <a href="#" style="color:var(--accent)">Privacy Policy</a>.</p>
          <button type="submit" class="btn btn-cta btn-lg w-full">Create Account</button>
        </form>
        <hr class="auth-divider">
        <div class="auth-footer">Already have an account? <a href="/login" data-link>Sign in</a></div>
      </div>
    </div>
  </div>`;
}

function pageCreateEvent() {
  return `
  ${renderNavbar('/create-event')}
  <div class="container section create-page" style="max-width:780px">
    <div class="page-header">
      <h1>Create an Event</h1>
      <p>Fill in the details below. Your event will be reviewed before going live.</p>
    </div>
    <form id="create-form">
      <div class="upload-zone">
        ${icons.upload}
        <p>Upload Event Banner</p>
        <span>Recommended: 1920×1080px, JPG or PNG</span><br>
        <button type="button" class="btn btn-outline btn-sm" style="margin-top:0.75rem">Choose File</button>
      </div>

      <div class="card form-section" style="margin-top:1.5rem">
        <h2>Basic Information</h2>
        <div class="form-group" style="margin-bottom:1rem">
          <label class="label">Event Title *</label>
          <input class="input" placeholder="Give your event a clear, catchy title" required>
        </div>
        <div class="form-grid-2" style="margin-bottom:1rem">
          <div class="form-group">
            <label class="label">Category *</label>
            <select class="select">${categories.map(c => `<option>${c}</option>`).join('')}</select>
          </div>
          <div class="form-group">
            <label class="label">Event Type *</label>
            <select class="select"><option value="offline">In-Person</option><option value="online">Online</option></select>
          </div>
        </div>
        <div class="form-group">
          <label class="label">Description *</label>
          <textarea class="input textarea" placeholder="Describe your event in detail." rows="5" required></textarea>
        </div>
      </div>

      <div class="card form-section">
        <h2>${icons.calendar} Date &amp; Time</h2>
        <div class="form-grid-3">
          <div class="form-group">
            <label class="label">Date *</label>
            <input type="date" class="input" required>
          </div>
          <div class="form-group">
            <label class="label">Start Time *</label>
            <input type="time" class="input" required>
          </div>
          <div class="form-group">
            <label class="label">End Time *</label>
            <input type="time" class="input" required>
          </div>
        </div>
      </div>

      <div class="card form-section">
        <h2>${icons.mapPin} Location</h2>
        <div class="form-grid-2">
          <div class="form-group" style="grid-column:1/-1">
            <label class="label">Venue / Location *</label>
            <input class="input" placeholder="Enter venue name or address" required>
          </div>
        </div>
      </div>

      <div class="card form-section">
        <h2>${icons.ticket} Tickets &amp; Capacity</h2>
        <div class="form-grid-3">
          <div class="form-group">
            <label class="label">Ticket Type *</label>
            <select class="select" id="ticket-type-sel"><option value="free">Free</option><option value="paid">Paid</option></select>
          </div>
          <div class="form-group" id="price-group" style="display:none">
            <label class="label">Price ($)</label>
            <input type="number" class="input" placeholder="0.00" min="0" step="0.01">
          </div>
          <div class="form-group">
            <label class="label">Capacity *</label>
            <input type="number" class="input" placeholder="Max attendees" min="1" required>
          </div>
        </div>
      </div>

      <div class="card form-section">
        <h2>Additional Instructions</h2>
        <div class="form-group">
          <label class="label">Instructions for Attendees</label>
          <textarea class="input textarea" placeholder="What should attendees know? (dress code, items to bring, etc.)" rows="3"></textarea>
        </div>
      </div>

      <button type="submit" class="btn btn-cta btn-lg" style="width:100%">Submit for Review</button>
    </form>
  </div>
  ${renderFooter()}`;
}

// ── Admin pages ────────────────────────────────────────────────────────────
function adminHeader(activePath) {
  const navItems = [
    { href: '/admin', label: 'Dashboard', icon: icons.dashboard },
    { href: '/admin/events', label: 'Events', icon: icons.fileText },
    { href: '/admin/users', label: 'Users', icon: icons.userCog },
  ];
  return `
  <header class="admin-header">
    <div class="container">
      <div style="display:flex;align-items:center">
        <a href="/" class="admin-brand" data-link>
          <div class="admin-brand-icon">${icons.shield}</div>EventHub Admin
        </a>
        <nav class="admin-nav">
          ${navItems.map(n => `<a href="${n.href}" class="${activePath === n.href ? 'active' : ''}" data-link>${n.icon}${n.label}</a>`).join('')}
        </nav>
      </div>
      <a href="/" class="btn btn-ghost btn-sm" style="color:rgba(255,255,255,0.7)" data-link>${icons.logout} Exit Admin</a>
    </div>
  </header>`;
}

function pageAdminLogin() {
  return `
  <div class="admin-login">
    <div class="admin-login-box">
      <div class="admin-login-logo">
        <div class="admin-login-icon">${icons.shield}</div>
        <h1>Admin Access</h1>
        <p>EventHub moderation panel</p>
      </div>
      <form id="admin-login-form" style="display:flex;flex-direction:column;gap:1rem">
        <div class="form-group">
          <label class="label">Email</label>
          <div class="input-wrap">
            <span class="input-icon">${icons.mail}</span>
            <input type="email" class="input has-icon" placeholder="admin@eventhub.com" value="admin@eventhub.com">
          </div>
        </div>
        <div class="form-group">
          <label class="label">Password</label>
          <div class="input-wrap">
            <span class="input-icon">${icons.lock}</span>
            <input type="password" class="input has-icon" placeholder="••••••••" value="password">
          </div>
        </div>
        <button type="submit" class="btn btn-primary btn-lg w-full">Sign in to Admin</button>
      </form>
      <div style="text-align:center;margin-top:1rem">
        <a href="/" data-link style="font-size:0.8rem;color:var(--muted)">← Back to EventHub</a>
      </div>
    </div>
  </div>`;
}

function pageAdminDashboard() {
  const pending = mockEvents.filter(e => e.status === 'pending');
  const flagged = mockEvents.filter(e => e.status === 'flagged');
  const recent = mockEvents.slice(0, 5);

  return `
  ${adminHeader('/admin')}
  <div class="container section">
    <h1 style="font-family:var(--font-heading);font-size:2rem;margin-bottom:1.5rem">Admin Dashboard</h1>
    <div class="admin-stats-grid">
      ${[
        { label: 'Total Users', val: adminStats.totalUsers.toLocaleString(), icon: icons.users, cls: 'info' },
        { label: 'Total Events', val: adminStats.totalEvents, icon: icons.calendar, cls: 'accent' },
        { label: 'Pending Review', val: adminStats.pendingEvents, icon: icons.clock, cls: 'warning' },
        { label: 'Reported Events', val: adminStats.reportedEvents, icon: icons.alert, cls: 'danger' },
      ].map(s => `
      <div class="admin-stat card">
        <div><div class="stat-label">${s.label}</div><div class="stat-num">${s.val}</div></div>
        <div class="admin-stat-icon ${s.cls}">${s.icon}</div>
      </div>`).join('')}
    </div>

    <div class="admin-grid-2">
      <div class="admin-panel card">
        <h3>${icons.clock} Pending Events (${pending.length})</h3>
        ${pending.length === 0 ? '<p style="color:var(--muted);font-size:0.875rem">No pending events.</p>' : `
        <table class="admin-table">
          <thead><tr><th>Event</th><th>Organizer</th><th>Date</th><th>Action</th></tr></thead>
          <tbody>
            ${pending.map(e => `<tr>
              <td><a href="/events/${e.id}" data-link style="font-weight:700;font-size:0.82rem">${e.title}</a></td>
              <td style="color:var(--muted)">${e.organizer.name}</td>
              <td style="color:var(--muted)">${fmtDate(e.date)}</td>
              <td style="display:flex;gap:0.3rem">
                <button class="btn btn-sm" style="background:#dcfce7;color:#166534;border:none">${icons.check}</button>
                <button class="btn btn-sm" style="background:#fee2e2;color:#991b1b;border:none">${icons.x}</button>
              </td>
            </tr>`).join('')}
          </tbody>
        </table>`}
      </div>

      <div class="admin-panel card">
        <h3>${icons.flag} Reports (${mockReports.length})</h3>
        ${mockReports.map(r => `
        <div class="report-item">
          <div class="report-title">${icons.alert}${r.eventTitle}</div>
          <div class="report-meta">By ${r.reporterName} · ${fmtDate(r.createdAt)} · ${badgeHtml(r.status)}</div>
          <div class="report-desc">${r.description}</div>
        </div>`).join('')}
      </div>
    </div>

    <div class="admin-panel card">
      <h3>${icons.calendar} Recent Events</h3>
      <table class="admin-table">
        <thead><tr><th>Title</th><th>Category</th><th>Status</th><th>Organizer</th><th>Registered</th><th>Rating</th></tr></thead>
        <tbody>
          ${recent.map(e => `<tr>
            <td><a href="/events/${e.id}" data-link style="font-weight:700">${e.title}</a></td>
            <td style="color:var(--muted)">${e.category}</td>
            <td>${badgeHtml(e.status)}</td>
            <td style="color:var(--muted)">${e.organizer.name}</td>
            <td style="color:var(--muted)">${e.registered}/${e.capacity}</td>
            <td>${e.totalReviews > 0 ? starRating(e.avgRating) : '—'}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

function pageAdminEvents() {
  return `
  ${adminHeader('/admin/events')}
  <div class="container section">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1.5rem">
      <h1 style="font-family:var(--font-heading);font-size:2rem">All Events</h1>
    </div>
    <div class="admin-panel card">
      <table class="admin-table">
        <thead><tr><th>Title</th><th>Category</th><th>Status</th><th>Organizer</th><th>Date</th><th>Registered</th><th>Price</th></tr></thead>
        <tbody>
          ${mockEvents.map(e => `<tr>
            <td><a href="/events/${e.id}" data-link style="font-weight:700">${e.title}</a></td>
            <td style="color:var(--muted)">${e.category}</td>
            <td>${badgeHtml(e.status)}</td>
            <td style="color:var(--muted)">${e.organizer.name}</td>
            <td style="color:var(--muted)">${fmtDate(e.date)}</td>
            <td style="color:var(--muted)">${e.registered}/${e.capacity}</td>
            <td style="font-weight:700">${e.ticketType === 'free' ? 'Free' : `$${e.price}`}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

function pageAdminUsers() {
  return `
  ${adminHeader('/admin/users')}
  <div class="container section">
    <h1 style="font-family:var(--font-heading);font-size:2rem;margin-bottom:1.5rem">Organizers</h1>
    <div class="admin-panel card">
      <table class="admin-table">
        <thead><tr><th>Organizer</th><th>Events</th><th>Completed</th><th>Trust Score</th><th>Complaints</th><th>Verified</th><th>Status</th></tr></thead>
        <tbody>
          ${organizers.map(o => `<tr>
            <td>
              <div style="display:flex;align-items:center;gap:0.6rem">
                <img src="${o.avatar}" style="width:28px;height:28px;border-radius:50%">
                <div>
                  <div style="font-weight:700">${o.name}</div>
                  <div style="font-size:0.72rem;color:var(--muted)">${o.email}</div>
                </div>
              </div>
            </td>
            <td style="color:var(--muted)">${o.totalEvents}</td>
            <td style="color:var(--muted)">${o.completedEvents}</td>
            <td>${trustScoreHtml(o.trustScore, 'sm')}</td>
            <td style="color:${o.complaints > 3 ? 'var(--destructive)' : 'var(--muted)'};font-weight:${o.complaints > 3 ? '700' : '400'}">${o.complaints}</td>
            <td>${o.verified ? `<span style="color:var(--trust)">${icons.shieldCheck}</span>` : '<span style="color:var(--muted)">—</span>'}</td>
            <td>${o.suspended ? '<span class="badge badge-rejected">Suspended</span>' : '<span class="badge badge-approved">Active</span>'}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

function pageNotFound() {
  return `
  ${renderNavbar('/')}
  <div class="container">
    <div class="not-found">
      <div>
        <h1>404</h1>
        <h2>Page not found</h2>
        <p>The page you're looking for doesn't exist.</p>
        <a href="/" class="btn btn-primary" data-link>Go Home</a>
      </div>
    </div>
  </div>`;
}

// ── Router ─────────────────────────────────────────────────────────────────
function route(path) {
  const app = document.getElementById('app');
  if (path === '/') return pageHome();
  if (path === '/events') return pageEvents();
  if (path.startsWith('/events/')) return pageEventDetail(path.split('/events/')[1]);
  if (path === '/dashboard') return pageDashboard();
  if (path === '/login') return pageLogin();
  if (path === '/signup') return pageSignup();
  if (path === '/create-event') return pageCreateEvent();
  if (path === '/admin/login') return pageAdminLogin();
  if (path === '/admin' || path === '/admin/') return pageAdminDashboard();
  if (path === '/admin/events') return pageAdminEvents();
  if (path === '/admin/users') return pageAdminUsers();
  return pageNotFound();
}

function navigate(path, pushState = true) {
  if (pushState) history.pushState({}, '', path);
  const app = document.getElementById('app');
  app.innerHTML = route(path);
  window.scrollTo(0, 0);
  bindLinks();
  bindPageEvents(path);
}

function bindLinks() {
  document.querySelectorAll('[data-link]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      const href = el.getAttribute('href');
      if (href && href !== '#') navigate(href);
    });
  });
}

function bindPageEvents(path) {
  // Mobile menu
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      mobileToggle.innerHTML = mobileMenu.classList.contains('open') ? icons.x : icons.menu;
    });
  }

  // Events page filters
  if (path === '/events') {
    filterAndRenderEvents();
    ['search-input', 'cat-filter', 'type-filter', 'sort-filter'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', filterAndRenderEvents);
    });
  }

  // Event detail register button
  const regBtn = document.getElementById('register-btn');
  if (regBtn) {
    regBtn.addEventListener('click', () => {
      regBtn.disabled = true;
      regBtn.textContent = 'Processing…';
      setTimeout(() => {
        const event = mockEvents.find(e => path.includes(e.id));
        const isPaid = event?.ticketType === 'paid';
        showToast('Registration Successful! 🎉', isPaid ? 'Redirecting to payment… (mock)' : 'Your QR ticket has been generated!');
        regBtn.disabled = false;
        regBtn.textContent = 'Registered ✓';
      }, 1500);
    });
  }

  // Login form
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      showToast('Login successful!', 'Redirecting to dashboard…');
      setTimeout(() => navigate('/dashboard'), 1200);
    });
    const togglePw = document.getElementById('toggle-pw');
    const pwField = document.getElementById('pw-field');
    if (togglePw && pwField) {
      togglePw.addEventListener('click', () => {
        const show = pwField.type === 'password';
        pwField.type = show ? 'text' : 'password';
        togglePw.innerHTML = show ? icons.eyeOff : icons.eye;
      });
    }
  }

  // Signup form
  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', e => {
      e.preventDefault();
      showToast('Account created! 🎉', 'Check your email to verify your account.');
    });
    const togglePw = document.getElementById('toggle-signup-pw');
    const pwField = document.getElementById('signup-pw');
    if (togglePw && pwField) {
      togglePw.addEventListener('click', () => {
        const show = pwField.type === 'password';
        pwField.type = show ? 'text' : 'password';
        togglePw.innerHTML = show ? icons.eyeOff : icons.eye;
      });
    }
  }

  // Create event form
  const createForm = document.getElementById('create-form');
  if (createForm) {
    createForm.addEventListener('submit', e => {
      e.preventDefault();
      showToast('Event Submitted! 📋', 'Your event has been submitted for review.');
    });
    const ticketSel = document.getElementById('ticket-type-sel');
    const priceGroup = document.getElementById('price-group');
    if (ticketSel && priceGroup) {
      ticketSel.addEventListener('change', () => {
        priceGroup.style.display = ticketSel.value === 'paid' ? 'flex' : 'none';
      });
    }
  }

  // Admin login
  const adminLoginForm = document.getElementById('admin-login-form');
  if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', e => {
      e.preventDefault();
      navigate('/admin');
    });
  }

  // Dashboard tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.tab;
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      const panel = document.getElementById(`tab-${target}`);
      if (panel) panel.classList.add('active');
      bindLinks();
    });
  });
}

// ── Init ───────────────────────────────────────────────────────────────────
window.addEventListener('popstate', () => navigate(location.pathname, false));

document.addEventListener('DOMContentLoaded', () => {
  navigate(location.pathname, false);
});
