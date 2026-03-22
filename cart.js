// Responsive Menu Hamburger
(function(){
  var btn = document.getElementById('navHamburger');
  var drawer = document.getElementById('navDrawer');
  if(!btn||!drawer) return;
  btn.addEventListener('click', function(){
    btn.classList.toggle('open');
    drawer.classList.toggle('open');
    document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
  });
  drawer.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){
      btn.classList.remove('open');
      drawer.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
})();


/* ═══════════════════════════════════════════════════
   CART — shared across all pages, persisted in localStorage
   ═══════════════════════════════════════════════════ */

const CART_KEY = 'tr_cart';

/* ── Storage helpers ────────────────────────────── */
function cartLoad() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}
function cartSave(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

/* ── Public API ─────────────────────────────────── */
const Cart = {
  get()          { return cartLoad(); },
  count()        { return cartLoad().length; },
  has(id)        { return cartLoad().some(x => x.id === id); },
  add(item)      { const c = cartLoad(); if (!c.some(x => x.id === item.id)) { c.push(item); cartSave(c); } Cart._notify(); },
  remove(id)     { cartSave(cartLoad().filter(x => x.id !== id)); Cart._notify(); },
  toggle(item)   { Cart.has(item.id) ? Cart.remove(item.id) : Cart.add(item); },
  clear()        { cartSave([]); Cart._notify(); },
  total()        { return cartLoad().reduce((s, x) => s + x.price, 0); },

  /* listeners so every open page tab updates live */
  _listeners: [],
  onChange(fn)   { Cart._listeners.push(fn); },
  _notify()      { Cart._listeners.forEach(fn => fn(Cart.get())); },
};

/* cross-tab sync */
window.addEventListener('storage', e => {
  if (e.key === CART_KEY) Cart._notify();
});

/* ── Render the dropdown ────────────────────────── */
function renderCartDropdown() {
  const itemsEl  = document.getElementById('cartItems');
  const totalEl  = document.getElementById('cartTotal');
  if (!itemsEl || !totalEl) return;

  const items = Cart.get();
  if (!items.length) {
    itemsEl.innerHTML = '<div class="cart-empty">Your cart is empty.</div>';
    totalEl.textContent = '0 Ar';
    return;
  }
  itemsEl.innerHTML = items.map(item => `
    <div class="cart-item">
      <span class="cart-item-name">${item.title}</span>
      <span class="cart-item-price">${item.price.toLocaleString()} Ar</span>
      <button class="cart-item-remove" onclick="Cart.remove(${item.id})">🗑</button>
    </div>`).join('');
  totalEl.textContent = Cart.total().toLocaleString() + ' Ar';
}

/* ── Update badge on every page that has a nav ─── */
function updateBadge() {
  const badge = document.getElementById('cartBadge');
  if (!badge) return;
  const n = Cart.count();
  badge.textContent = n;
  badge.classList.toggle('visible', n > 0);
}

/* ── Wire up the nav cart button (present on all pages) ── */
function initCartNav() {
  const btn      = document.getElementById('cartBtn');
  const dropdown = document.getElementById('cartDropdown');
  const closeBtn = document.getElementById('cartClose');
  const confirmBtn = document.getElementById('confirmBtn');
  const toastClose = document.getElementById('toastClose');

  if (!btn) return;

  btn.addEventListener('click', e => {
    e.stopPropagation();
    renderCartDropdown();
    dropdown && dropdown.classList.toggle('open');
  });
  closeBtn && closeBtn.addEventListener('click', () => dropdown && dropdown.classList.remove('open'));
  document.addEventListener('click', e => {
    if (dropdown && !dropdown.contains(e.target) && !btn.contains(e.target))
      dropdown.classList.remove('open');
  });

  confirmBtn && confirmBtn.addEventListener('click', () => {
    if (!Cart.count()) return;
    Cart.clear();
    dropdown && dropdown.classList.remove('open');
    showToast();
  });

  toastClose && toastClose.addEventListener('click', () => {
    const t = document.getElementById('toast');
    t && t.classList.remove('show');
  });

  /* re-render whenever cart changes */
  Cart.onChange(() => {
    updateBadge();
    if (dropdown && dropdown.classList.contains('open')) renderCartDropdown();
    /* if courses page: re-render add/remove buttons */
    if (typeof renderCourses === 'function') renderCourses();
  });

  /* init */
  updateBadge();
}

/* ── Toast helper ───────────────────────────────── */
function showToast() {
  const t = document.getElementById('toast');
  if (!t) return;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 5000);
}

/* auto-init when DOM is ready */
document.addEventListener('DOMContentLoaded', initCartNav);
