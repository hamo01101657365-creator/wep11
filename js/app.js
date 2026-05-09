// ========= APP CORE =========

// --- Theme ---
const ThemeManager = {
  init() {
    const saved = localStorage.getItem('theme') || 'light';
    this.apply(saved);
  },
  apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      btn.classList.toggle('active', theme === 'dark');
      const icon = btn.querySelector('.toggle-icon');
      if (icon) icon.textContent = theme === 'dark' ? '🌙' : '☀️';
    });
  },
  toggle() {
    const current = localStorage.getItem('theme') || 'light';
    this.apply(current === 'light' ? 'dark' : 'light');
  }
};

// --- Auth State ---
const Auth = {
  STORAGE_KEY: 'univ_freelance_user',
  login(user) { localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user)); },
  logout() {
    localStorage.removeItem(this.STORAGE_KEY);
    window.location.href = getBasePath() + 'pages/login.html';
  },
  getUser() {
    try { return JSON.parse(localStorage.getItem(this.STORAGE_KEY)); }
    catch { return null; }
  },
  isLoggedIn() { return !!this.getUser(); },
  isStudent() { const u = this.getUser(); return u && u.type === 'student'; },
  isClient() { const u = this.getUser(); return u && u.type === 'client'; },
};

// --- Path Helper ---
function getBasePath() {
  const depth = (window.location.pathname.match(/\//g) || []).length - 1;
  return depth > 1 ? '../' : '';
}

// --- Toast ---
const Toast = {
  container: null,
  init() {
    this.container = document.createElement('div');
    this.container.className = 'toast-container';
    document.body.appendChild(this.container);
  },
  show(message, type = 'success', duration = 3500) {
    if (!this.container) this.init();
    const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span class="toast-icon">${icons[type] || '📢'}</span><span>${message}</span>`;
    this.container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0'; toast.style.transform = 'translateX(-20px)'; toast.style.transition = 'all 0.3s';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }
};

// --- Navbar ---
function renderNavbar(activePage = '') {
  const base = getBasePath();
  const user = Auth.getUser();
  const theme = localStorage.getItem('theme') || 'light';
  const isDark = theme === 'dark';

  const dashLink = user
    ? (user.type === 'student'
        ? `<a href="${base}pages/student-dashboard.html">لوحة التحكم</a>`
        : `<a href="${base}pages/client-dashboard.html">لوحة التحكم</a>`)
    : '';

  const authSection = user
    ? `<div class="flex-center gap-8">
        <button class="btn-icon round" onclick="showNotifications()" title="الإشعارات" style="font-size:18px; position:relative;">🔔
          <span style="position:absolute;top:-4px;left:-4px;width:16px;height:16px;background:var(--danger);border-radius:50%;font-size:10px;font-weight:800;color:white;display:flex;align-items:center;justify-content:center;">2</span>
        </button>
        <a href="${base}pages/profile.html">
          <img src="${user.avatar || 'https://randomuser.me/api/portraits/men/1.jpg'}" class="avatar avatar-sm" style="cursor:pointer;" title="${user.name}">
        </a>
        <button class="btn btn-ghost btn-sm" onclick="Auth.logout()">خروج</button>
      </div>`
    : `<div class="flex-center gap-8">
        <a href="${base}pages/login.html" class="btn btn-ghost btn-sm">تسجيل الدخول</a>
        <a href="${base}pages/login.html?mode=register" class="btn btn-primary btn-sm">انضم مجاناً</a>
      </div>`;

  const html = `
    <nav class="navbar">
      <div class="navbar-inner">
        <a href="${base}index.html" class="navbar-brand">
          UniWork<span class="brand-dot">.</span>
        </a>
        <ul class="navbar-links">
          <li><a href="${base}index.html" class="${activePage === 'home' ? 'active' : ''}">الرئيسية</a></li>
          <li><a href="${base}pages/services.html" class="${activePage === 'services' ? 'active' : ''}">الخدمات</a></li>
          ${dashLink ? `<li>${dashLink}</li>` : ''}
          <li><a href="${base}pages/orders.html" class="${activePage === 'orders' ? 'active' : ''}">الطلبات</a></li>
          <li><a href="${base}pages/chat.html" class="${activePage === 'chat' ? 'active' : ''}">الرسائل</a></li>
        </ul>
        <div class="navbar-spacer"></div>
        <div class="navbar-search">
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="color:var(--text-muted);flex-shrink:0"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input type="text" placeholder="ابحث عن خدمة..." id="navbar-search-input" onkeydown="handleNavSearch(event)">
        </div>
        <div class="navbar-actions">
          <button class="theme-toggle ${isDark ? 'active' : ''}" onclick="ThemeManager.toggle()" title="تبديل المظهر">
            <span class="toggle-icon" style="display:none"></span>
          </button>
          ${authSection}
        </div>
      </div>
    </nav>
    <div id="notif-dropdown" style="display:none;position:fixed;top:74px;left:24px;z-index:1100;width:320px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);box-shadow:var(--shadow-lg);overflow:hidden;">
      <div style="padding:16px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;">
        <span style="font-weight:800;font-size:15px;">الإشعارات</span>
        <button onclick="hideNotifications()" style="color:var(--text-muted);font-size:18px;line-height:1;">×</button>
      </div>
      ${NOTIFICATIONS.map(n => `
        <div style="padding:14px 16px;border-bottom:1px solid var(--border);display:flex;gap:12px;align-items:center;background:${!n.read ? 'rgba(99,102,241,0.04)' : 'transparent'}">
          <span style="font-size:20px;">${n.icon}</span>
          <div style="flex:1;">
            <div style="font-size:13px;font-weight:600;color:var(--text-primary)">${n.text}</div>
            <div style="font-size:11px;color:var(--text-muted);margin-top:3px">${n.time}</div>
          </div>
          ${!n.read ? '<span style="width:8px;height:8px;border-radius:50%;background:var(--primary);flex-shrink:0;"></span>' : ''}
        </div>`).join('')}
    </div>
  `;

  const nav = document.getElementById('navbar-root');
  if (nav) nav.innerHTML = html;
}

function handleNavSearch(e) {
  if (e.key === 'Enter') {
    const q = e.target.value.trim();
    if (q) window.location.href = getBasePath() + `pages/services.html?q=${encodeURIComponent(q)}`;
  }
}

function showNotifications() {
  const d = document.getElementById('notif-dropdown');
  if (d) d.style.display = d.style.display === 'none' ? 'block' : 'none';
}
function hideNotifications() {
  const d = document.getElementById('notif-dropdown');
  if (d) d.style.display = 'none';
}

// Close notif on outside click
document.addEventListener('click', e => {
  if (!e.target.closest('#notif-dropdown') && !e.target.closest('[onclick="showNotifications()"]')) {
    hideNotifications();
  }
});

// --- Footer ---
function renderFooter() {
  const base = getBasePath();
  const html = `
    <footer class="footer">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">UniWork<span style="color:var(--accent)">.</span></div>
          <p class="footer-desc">منصة تربط طلاب الجامعات بالعملاء لتقديم خدمات احترافية ومتنوعة.</p>
          <div style="margin-top:16px;display:flex;gap:10px;">
            <a href="#" style="width:36px;height:36px;background:var(--bg-input);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;">🐦</a>
            <a href="#" style="width:36px;height:36px;background:var(--bg-input);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;">📸</a>
            <a href="#" style="width:36px;height:36px;background:var(--bg-input);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;">💼</a>
          </div>
        </div>
        <div>
          <div class="footer-heading">للعملاء</div>
          <ul class="footer-links">
            <li><a href="${base}pages/services.html">تصفح الخدمات</a></li>
            <li><a href="${base}pages/orders.html">طلباتي</a></li>
            <li><a href="${base}pages/chat.html">الرسائل</a></li>
            <li><a href="#">كيف يعمل؟</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-heading">للطلاب</div>
          <ul class="footer-links">
            <li><a href="${base}pages/create-service.html">أضف خدمة</a></li>
            <li><a href="${base}pages/student-dashboard.html">لوحة التحكم</a></li>
            <li><a href="${base}pages/profile.html">ملفي الشخصي</a></li>
            <li><a href="#">نصائح للنجاح</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-heading">الدعم</div>
          <ul class="footer-links">
            <li><a href="#">مركز المساعدة</a></li>
            <li><a href="#">سياسة الخصوصية</a></li>
            <li><a href="#">شروط الاستخدام</a></li>
            <li><a href="#">تواصل معنا</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span class="footer-copy">© 2026 UniWork. جميع الحقوق محفوظة.</span>
        <div style="display:flex;gap:8px;align-items:center;">
          <span style="font-size:12px;color:var(--text-muted);">العربية 🇸🇦</span>
        </div>
      </div>
    </footer>
  `;
  const footer = document.getElementById('footer-root');
  if (footer) footer.innerHTML = html;
}

// --- Stars ---
function renderStars(rating, maxStars = 5) {
  return Array.from({ length: maxStars }, (_, i) =>
    `<span class="star ${i < Math.round(rating) ? 'filled' : ''}">★</span>`
  ).join('');
}

// --- Gig Card ---
function renderGigCard(gig, index = 0) {
  const base = getBasePath();
  const delays = ['stagger-1','stagger-2','stagger-3','stagger-4','stagger-5','stagger-6'];
  const delay = delays[index % 6];
  return `
    <div class="gig-card card-hover animate-fade-in-up opacity-0 ${delay}" onclick="window.location='${base}pages/service-detail.html?id=${gig.id}'">
      <div class="gig-card-img-wrap">
        <img src="${gig.image}" alt="${gig.title}" class="gig-card-img" loading="lazy">
        ${gig.featured ? '<span class="gig-card-badge">⭐ مميز</span>' : ''}
      </div>
      <div class="gig-card-body">
        <div class="gig-card-seller">
          <img src="${gig.seller.avatar}" alt="${gig.seller.name}" class="avatar avatar-sm">
          <div>
            <div class="gig-card-seller-name">${gig.seller.name}</div>
            <div class="gig-card-seller-level">${gig.seller.level}</div>
          </div>
        </div>
        <div class="gig-card-title">${gig.title}</div>
        <div class="gig-card-footer">
          <div class="gig-stars">
            ${renderStars(gig.rating)}
            <span style="font-size:12px;color:var(--text-muted);font-weight:600;margin-right:4px;">(${gig.reviews})</span>
          </div>
          <div class="gig-price">${gig.price} <span>ريال</span></div>
        </div>
      </div>
    </div>
  `;
}

// --- Scroll Animation Observer ---
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('opacity-0');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-fade-in-up, .animate-slide-right, .animate-scale-in').forEach(el => {
    observer.observe(el);
  });
}

// --- Modal ---
function openModal(html) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'active-modal';
  overlay.innerHTML = `<div class="modal">${html}</div>`;
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  const m = document.getElementById('active-modal');
  if (m) { m.remove(); document.body.style.overflow = ''; }
}

// --- Payment Modal ---
function showPaymentModal(gig, pkg) {
  openModal(`
    <div class="modal-header">
      <div class="modal-title">إتمام الدفع 💳</div>
      <button onclick="closeModal()" style="font-size:22px;color:var(--text-muted);line-height:1;">×</button>
    </div>
    <div class="modal-body">
      <div style="background:linear-gradient(135deg,var(--primary),var(--secondary));border-radius:var(--radius-lg);padding:20px;color:white;margin-bottom:20px;">
        <div style="font-size:13px;opacity:0.85;margin-bottom:8px;">ملخص الطلب</div>
        <div style="font-weight:700;font-size:15px;margin-bottom:12px;">${gig.title}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span>الباقة: ${pkg.name}</span>
          <span style="font-size:20px;font-weight:900;">${pkg.price} ريال</span>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">رقم البطاقة</label>
        <input type="text" class="form-input" placeholder="1234 5678 9012 3456" maxlength="19" oninput="formatCard(this)">
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
        <div class="form-group">
          <label class="form-label">تاريخ الانتهاء</label>
          <input type="text" class="form-input" placeholder="MM/YY" maxlength="5">
        </div>
        <div class="form-group">
          <label class="form-label">CVV</label>
          <input type="text" class="form-input" placeholder="123" maxlength="3">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">اسم صاحب البطاقة</label>
        <input type="text" class="form-input" placeholder="الاسم كما يظهر على البطاقة">
      </div>
      <div style="display:flex;align-items:center;gap:8px;background:rgba(16,185,129,0.06);border:1px solid rgba(16,185,129,0.2);border-radius:var(--radius);padding:12px;margin-bottom:4px;">
        <span>🔒</span><span style="font-size:13px;color:var(--accent);font-weight:600;">مدفوعات آمنة ومشفرة 256-bit SSL</span>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-primary btn-lg" onclick="completePayment(${pkg.price})" style="flex:1;">ادفع ${pkg.price} ريال الآن</button>
      <button class="btn btn-ghost" onclick="closeModal()">إلغاء</button>
    </div>
  `);
}

function formatCard(input) {
  let v = input.value.replace(/\D/g, '');
  input.value = v.replace(/(.{4})/g, '$1 ').trim();
}

function completePayment(amount) {
  closeModal();
  setTimeout(() => {
    openModal(`
      <div class="payment-success animate-scale-in">
        <div class="success-icon animate-bounce">✅</div>
        <div style="font-size:22px;font-weight:900;margin-bottom:8px;color:var(--accent)">تم الدفع بنجاح! 🎉</div>
        <div style="font-size:15px;color:var(--text-secondary);margin-bottom:8px;">تم خصم <strong>${amount} ريال</strong> من بطاقتك</div>
        <div style="font-size:13px;color:var(--text-muted);margin-bottom:24px;">سيتواصل معك البائع خلال 24 ساعة لبدء العمل</div>
        <div style="background:var(--bg-input);border-radius:var(--radius);padding:16px;text-align:right;margin-bottom:24px;">
          <div style="font-size:13px;color:var(--text-muted);margin-bottom:4px;">رقم الطلب</div>
          <div style="font-weight:800;font-size:16px;color:var(--primary)">ORD-${Math.floor(Math.random()*900)+100}</div>
        </div>
        <button class="btn btn-primary btn-lg" onclick="closeModal();Toast.show('تم حفظ الطلب بنجاح!')">ممتاز!</button>
      </div>
    `);
    Toast.show('تم الدفع بنجاح! 🎉');
  }, 300);
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
  ThemeManager.init();
  Toast.init();
});
