// Dynamic client logic for Packing Orbit
// API base: cloud URL (saved) > local phone server > same origin (hosted browser)
function packingApiBase() {
  try { return (localStorage.getItem('packing_orbit_server_url') || '').replace(/\/$/, ''); }
  catch (err) { return ''; }
}
const nativeFetch = window.fetch.bind(window);
window.fetch = function (input, init) {
  if (typeof input === 'string' && input.startsWith('/api/')) {
    const base = packingApiBase();
    if (base) return nativeFetch(base + input, init);
    if (window.PackingOrbitNative && (location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      return nativeFetch('http://127.0.0.1:3000' + input, init);
    }
  }
  return nativeFetch(input, init);
};

let currentUser = null;
let selectedFinancialYear = null;
let firmCache = [];
// Firm attached to the customer currently being registered (resolved from logged-in firm)
let firmBrandCache = 'Packing Orbit';
let selectedFirmId = null;
let ledgerCustomers = [];
let selectedLedgerCustomer = null;
let selectedLedgerType = null;
let ledgerEntries = [];
let selectedEditCustomer = null;

// Optional JPG signature supplied by the admin — client/signature.jpg
let signatureImage = null;
(function preloadAdminSignature() {
  try {
    const img = new Image();
    img.onload = () => { signatureImage = img; };
    img.src = 'signature.jpg?v=1';
  } catch (err) {
    console.warn('Signature image preload skipped:', err);
  }
})();

// ===== PRICING CONFIG — EDIT THESE VALUES LATER =====
// Lifetime = one-time license fee. AMC = annual maintenance charge (renewed every year).
const PRICING_CONFIG = {
  lifetimePrice: '₹XX,XXX',        // e.g. '₹50,000'
  amcPrice: '₹X,XXX',              // e.g. '₹10,000'
  contactPhone: '+91 XXXXX XXXXX', // display number
  contactTel: '+91XXXXXXXXXX',     // tel: link number (digits with +)
  contactWhatsApp: '91XXXXXXXXXX', // WhatsApp number without +
  contactEmail: 'support@packingorbit.in'
};

// ===== FINANCIAL YEAR / WEEK CONFIG =====
// Week: Monday → Saturday. Add entries here for the 3-4 special weeks per year
// when the Saturday end date is extended by 3-5 days.
const FINANCIAL_CONFIG = {
  financialYearStartMonth: 4,   // April
  weekStartDay: 1,              // Monday
  weekEndDay: 6,                // Saturday
  weekEndExtensions: []         // e.g. [{ date: '28-11-2026', extraDays: 3 }]
};

function formatISTDate(d) {
  return `${String(d.getDate()).padStart(2, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${d.getFullYear()}`;
}

function applyPricingConfig() {
  const lifetimeEl = document.getElementById('pricingLifetimePrice');
  const amcEl = document.getElementById('pricingAmcPrice');
  const phoneEl = document.getElementById('pricingContactPhone');
  const contactLink = document.getElementById('pricingContactLink');
  const contactsPhone = document.getElementById('contactsPhoneValue');
  const contactsPhoneLink = document.getElementById('contactsPhoneLink');
  const contactsEmail = document.getElementById('contactsEmailValue');
  const contactsEmailLink = document.getElementById('contactsEmailLink');

  if (lifetimeEl) lifetimeEl.textContent = PRICING_CONFIG.lifetimePrice;
  if (amcEl) amcEl.textContent = PRICING_CONFIG.amcPrice;
  if (phoneEl) phoneEl.textContent = PRICING_CONFIG.contactPhone;
  if (contactLink) contactLink.href = `tel:${PRICING_CONFIG.contactTel}`;
  if (contactsPhone) contactsPhone.textContent = PRICING_CONFIG.contactPhone;
  if (contactsPhoneLink) contactsPhoneLink.href = `tel:${PRICING_CONFIG.contactTel}`;
  if (contactsEmail) contactsEmail.textContent = PRICING_CONFIG.contactEmail;
  if (contactsEmailLink) contactsEmailLink.href = `mailto:${PRICING_CONFIG.contactEmail}`;
}

function contactPricing() {
  const wa = PRICING_CONFIG.contactWhatsApp;
  if (!wa || /X/i.test(wa)) {
    alert('Quotation ke liye contact number abhi configure nahi hua hai. Please PRICING_CONFIG mein number update karein.');
    return;
  }
  const msg = encodeURIComponent('Hello, mujhe Packing Orbit ka lifetime license + AMC pricing chahiye.');
  window.open(`https://wa.me/${wa}?text=${msg}`, '_blank');
}

// ===== HEADER TABS NAVIGATION =====
function setActiveTab(tab) {
  document.querySelectorAll('.header-tab').forEach((el) => {
    el.classList.toggle('active', el.getAttribute('data-tab') === tab);
  });
}

function switchTab(tab) {
  // Ledger (and its sub-menus) are admin-only; Inward/Outward are for Admin + Employee
  if (tab.startsWith('ledger') && !(currentUser && currentUser.role === 'admin')) {
    tab = 'home';
  }
  if ((tab === 'inward' || tab === 'outward' || tab === 'packingOrders' || tab === 'customerStatement') &&
      !(currentUser && ['admin', 'employee'].includes(currentUser.role))) {
    tab = 'home';
  }
  if (tab === 'completeStatement' &&
      !(currentUser && ['admin', 'employee', 'customer'].includes(currentUser.role))) {
    tab = 'home';
  }
  if (tab === 'adminControlPanel' && !(currentUser && currentUser.role === 'admin')) {
    tab = 'home';
  }

  // Quick Access shell sirf Dashboard (home) par — doosre pages par chhupa rahe
  const headerBelow = document.getElementById('headerBelowStrip');
  if (headerBelow) headerBelow.style.display = (tab === 'home' && currentUser) ? '' : 'none';
  if (tab !== 'home') {
    const cards = document.getElementById('quickAccessCards');
    if (cards) cards.style.display = 'none';
  }

  // Track where this page was opened from (origin-aware Back)
  if (!navigatingBack && tab !== currentViewKey) {
    viewHistory.push(currentViewKey);
    if (viewHistory.length > 30) viewHistory.shift();
  }
  currentViewKey = tab;

  const pageMap = {
    pricing: 'pricingPage',
    ledger: 'ledgerPage',
    inward: 'inwardPage',
    outward: 'outwardPage',
    packingOrders: 'packingOrdersPage',
    completeStatement: 'completeStatementPage',
    customerStatement: 'customerStatementPage',
    create: 'universalCreatePage',
    ledgerEdit: 'ledgerEditPage',
    ledgerDelete: 'ledgerDeletePage',
    download: 'downloadPage',
    help: 'helpPage',
    contacts: 'contactsPage'
  };

  ['authGateContainer', 'protectedDashboard', 'adminControlPanelPage', 'universalCreatePage', 'pricingPage', 'ledgerPage', 'ledgerEditPage', 'ledgerDeletePage', 'inwardPage', 'outwardPage', 'packingOrdersPage', 'completeStatementPage', 'customerStatementPage', 'downloadPage', 'helpPage', 'contactsPage']
    .forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });

  setActiveTab(tab);
  closeSidebar();

  if (tab === 'home') {
    if (currentUser) {
      const dashboard = document.getElementById('protectedDashboard');
      if (dashboard) {
        dashboard.classList.remove('panel-open');
        dashboard.style.display = 'flex';
        setDashboardChromeVisible(true);
      }
    } else {
      const authGate = document.getElementById('authGateContainer');
      if (authGate) authGate.style.display = 'flex';
    }
  } else {
    const pageId = pageMap[tab];
    const pageEl = pageId ? document.getElementById(pageId) : null;
    if (pageEl) pageEl.style.display = 'block';
  }

  if (tab === 'create') {
    loadNewLedgerUnderOptions();
    loadNewLedgerCustomerOptions();
    loadCreatedLedgers();
  }
  if (tab === 'ledgerDelete') loadDeleteLedgerOptions();
  if (tab === 'inward') { loadInwardMeta(); loadInwardList(); }
  if (tab === 'outward') { loadOutwardMeta(); loadOutwardList(); }
  if (tab === 'packingOrders') loadPackingOrders();

  installCardBackButtons();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Origin-aware Back: return to the exact page/menu this card was opened from
function setDashboardChromeVisible(visible) {
  const dashboard = document.getElementById('protectedDashboard');
  if (!dashboard) return;
  Array.from(dashboard.children).forEach((child) => {
    if (child.id === 'adminControlPanelPage') return;
    child.style.display = visible ? '' : 'none';
  });
}

function goBack() {
  // Agar bale panel khula hai to pehle usse minimize karo (top-right Cancel/Back bhi yahi karega)
  if (typeof selectedPackingOrderIndex !== 'undefined' && selectedPackingOrderIndex >= 0) {
    clearPackingSelection();
    return;
  }
  let prev = null;
  while (viewHistory.length) {
    const candidate = viewHistory.pop();
    if (candidate && candidate !== currentViewKey) { prev = candidate; break; }
  }
  if (prev) {
    navigatingBack = true;
    if (prev === 'adminControlPanel') {
      openAdminControlPanel();
    } else if (switchTab && typeof switchTab === 'function') {
      switchTab(prev);
    }
    navigatingBack = false;
  } else {
    switchTab('home');
  }
}

// Install standard ← Back buttons on every card: top-right + bottom-left.
// Safe to call repeatedly — also used by newly created cards in the future.
function installCardBackButtons() {
  // Purane injected back buttons hatao taaki duplicates/overlap na hon
  document.querySelectorAll('.card-back-top, .card-back-btn').forEach((el) => el.remove());

  // Sirf andarle cards — wrapper (jinme doosra card hai) aur pricing page skip
  const targets = Array.from(document.querySelectorAll('.info-page-card')).filter((el) => !el.querySelector('.info-page-card') && !el.classList.contains('quick-card'));
  targets.forEach((card) => {
    if (card.querySelector('.card-back-top')) return;
    card.style.position = card.style.position || 'relative';
    const top = document.createElement('button');
    top.type = 'button';
    top.className = 'btn-secondary card-back-top';
    top.textContent = 'Cancel / Back';
    top.setAttribute('data-back-btn', '1');
    card.insertBefore(top, card.firstChild);
  });
  // Har baar naye buttons banne par turant wire karo (switchTab har baar recreate karta hai)
  wireBackButtons();
}

// Saare back/cancel buttons ko ek hi jagah wire karo — doosri jagah listener nahi
function wireBackButtons() {
  document.querySelectorAll('button').forEach((btn) => {
    if (btn.getAttribute('data-back-wired') === '1') return;
    if (btn.getAttribute('data-no-central-back') === '1') return;
    const txt = String(btn.textContent || '').trim();
    const isBack = btn.getAttribute('data-back-btn') === '1'
      || txt === 'Cancel / Back'
      || txt === '← Back'
      || btn.id === 'pricingBackBtn';
    if (!isBack) return;
    btn.setAttribute('data-back-wired', '1');
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (btn.id === 'pricingBackBtn' && typeof closePricingPage === 'function') {
        closePricingPage();
        return;
      }
      goBack();
    });
  });
}

// Open / close the standalone Pricing page (visible to everyone)
let licenseStatusCache = null;

// Universal origin-aware back navigation
// ===== REUSABLE INLINE FIELD DROPDOWN (list below the field, inside the card) =====
// Har dropdown isi component se banta hai — native picker / full-screen list nahi.
const fieldDropdownState = {};   // key -> { options, value, onChange }
const fieldDropdownHandlers = {};

function getFieldDropdownWrap(key) {
  return document.querySelector('[data-field-dropdown="' + key + '"]');
}

function renderFieldDropdownList(key) {
  const wrap = getFieldDropdownWrap(key);
  if (!wrap) return;
  const list = wrap.querySelector('.field-dropdown-list');
  const state = fieldDropdownState[key] || { options: [], value: '' };
  if (!list) return;

  list.innerHTML = '';
  if (!state.options.length) {
    const empty = document.createElement('div');
    empty.className = 'field-option-empty';
    empty.textContent = 'Koi option nahi';
    list.appendChild(empty);
    return;
  }

  let lastGroup = null;
  state.options.forEach((opt) => {
    if (opt.group && opt.group !== lastGroup) {
      const g = document.createElement('div');
      g.className = 'field-option-group';
      g.textContent = opt.group;
      list.appendChild(g);
      lastGroup = opt.group;
    }
    const el = document.createElement('div');
    el.className = 'field-option' + (String(opt.value) === String(state.value) ? ' selected' : '');
    el.setAttribute('data-value', String(opt.value));
    if (opt.meta) {
      Object.entries(opt.meta).forEach(([k, v]) => el.setAttribute('data-' + k, String(v)));
    }
    el.textContent = opt.label;
    list.appendChild(el);
  });
}

function setFieldDropdown(key, options, selectedValue, onChange) {
  const wrap = getFieldDropdownWrap(key);
  if (!wrap) return;
  const input = wrap.querySelector('.field-dropdown-input');

  fieldDropdownState[key] = {
    options: options || [],
    value: selectedValue == null ? '' : String(selectedValue),
    onChange: null
  };
  if (typeof onChange === 'function') fieldDropdownHandlers[key] = onChange;

  const selected = fieldDropdownState[key].options.find(
    (o) => String(o.value) === String(fieldDropdownState[key].value)
  );
  if (input) input.value = selected ? selected.label : (wrap.dataset.placeholder || '');
  renderFieldDropdownList(key);
}

function fieldDropdownValue(key) {
  const state = fieldDropdownState[key];
  return state ? String(state.value || '') : '';
}

function clearFieldDropdown(key, placeholder) {
  const wrap = getFieldDropdownWrap(key);
  setFieldDropdown(key, fieldDropdownState[key] ? fieldDropdownState[key].options : [], '', null);
  if (wrap) {
    const input = wrap.querySelector('.field-dropdown-input');
    if (input) input.value = placeholder || wrap.dataset.placeholder || '';
  }
  closeAllFieldDropdowns();
}

function closeAllFieldDropdowns(except) {
  document.querySelectorAll('.field-dropdown.open').forEach((el) => {
    if (el !== except) el.classList.remove('open');
  });
}

function initFieldDropdowns() {
  document.querySelectorAll('[data-field-dropdown]').forEach((wrap) => {
    if (wrap.dataset.fieldInit) return;
    wrap.dataset.fieldInit = '1';
    const key = wrap.getAttribute('data-field-dropdown');
    const input = wrap.querySelector('.field-dropdown-input');
    const list = wrap.querySelector('.field-dropdown-list');

    if (input) {
      input.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !wrap.classList.contains('open');
        closeAllFieldDropdowns(wrap);
        if (willOpen) {
          wrap.classList.add('open');
          // Multi-select lists (Bale Numbers) apne options khud manage karte hain —
          // yahan render karne se wo "Koi option nahi" se overwrite ho jate hain
          if (wrap.dataset.multi !== '1') renderFieldDropdownList(key);
        } else {
          wrap.classList.remove('open');
        }
      });
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') wrap.classList.remove('open');
      });
    }

    if (list) {
      list.addEventListener('click', (e) => {
        const opt = e.target.closest('.field-option');
        if (!opt) return;
        e.stopPropagation();
        const value = opt.getAttribute('data-value');
        const state = fieldDropdownState[key];
        const chosen = state && state.options.find((o) => String(o.value) === String(value));
        if (!chosen) return;

        state.value = String(value);
        if (input) input.value = chosen.label;
        list.querySelectorAll('.field-option').forEach((o) => o.classList.remove('selected'));
        opt.classList.add('selected');
        wrap.classList.remove('open');

        const handler = fieldDropdownHandlers[key];
        if (typeof handler === 'function') handler(chosen);

        // Quality group → Per Bales Takha field (handler se independent guarantee)
        if (key === 'newLedger' && typeof syncPerBalesTakhaVisibility === 'function') {
          syncPerBalesTakhaVisibility(chosen.label);
        }
      });
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.field-dropdown')) closeAllFieldDropdowns();
    // Extra safety: jab bhi kahin click ho, New Ledger ka conditional field sync karein
    if (typeof syncPerBalesTakhaVisibility === 'function') syncPerBalesTakhaVisibility();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllFieldDropdowns();
  });
}

let viewHistory = [];
let currentViewKey = 'home';
let navigatingBack = false;

function openPricingPage() {
  switchTab('pricing');
  loadLicenseStatus();
}

function closePricingPage() {
  goBack();
}

async function loadLicenseStatus() {
  const msgEl = document.getElementById('pricingFirmLicenseMsg');
  const btn = document.getElementById('pricingCreateFirmBtn');
  try {
    const boot = window.__PACKING_BOOTSTRAP__;
    let result = null;
    if (boot && boot.license) result = { success: true, data: boot.license };
    else {
      const res = await fetch('/api/license/status');
      result = await res.json();
    }
    if (!result || !result.success || !result.data) return;
    licenseStatusCache = result.data;
    if (msgEl) {
      msgEl.textContent = result.data.message;
      msgEl.classList.toggle('locked', !result.data.allowed);
    }
    if (btn) btn.disabled = !result.data.allowed;
  } catch (err) {
    if (msgEl) msgEl.textContent = 'License status load nahi ho paya.';
  }
}

function openPricingCreateFirm() {
  if (!licenseStatusCache || !licenseStatusCache.allowed) {
    alert(licenseStatusCache ? licenseStatusCache.message : 'License status abhi load nahi hua.');
    return;
  }
  const modal = document.getElementById('createFirmModal');
  if (!modal) return;
  const form = modal.querySelector('form');
  if (form) form.reset();
  modal.classList.add('open');
}

// Universal Create hub — every creation action starts here
function openCreateTarget(target) {
  // Placeholder pages — ab inme se koi active nahi (Ledger Entry delete ho gaya)
  const pageTargets = [];

  if (pageTargets.includes(target)) {
    switchTab(target);
    return;
  }

  // Future Groups with modals will be registered here
  const modalIds = {};
  const modal = document.getElementById(modalIds[target]);
  if (!modal) return;
  const form = modal.querySelector('form');
  if (form) form.reset();

  // Customer registration must know which licensed firm to link — resolve it here
  // (the old Admin-panel "+ Register Customer" button was removed in v0.61.0).
  modal.classList.add('open');
}

// ===== ADMIN CONTROL PANEL (all admin cards in one place) =====
function openAdminControlPanel() {
  if (!currentUser || currentUser.role !== 'admin') return;
  showAdminPanel('Admin Control Panel');
}

// Admin Control Panel → "Delete (Only By Admin)" sub-menu
function openDeleteGroupCard() {
  if (!currentUser || currentUser.role !== 'admin') return;
  showAdminPanel('Delete (Only By Admin)');
}

// Admin Control Panel → "Employees Registration" sub-menu
function openEmployeeRegistrationCard() {
  if (!currentUser || currentUser.role !== 'admin') return;
  showAdminPanel('Employees Registration');
}

// Admin Control Panel → "Customer Registration" sub-menu
// Admin Control Panel → "Admin Registration" sub-menu
function openDefaultMastersCard() {
  if (!currentUser || currentUser.role !== 'admin') return;
  showAdminPanel('Default Masters');
}

function openAdminRegistrationCard() {
  if (!currentUser || currentUser.role !== 'admin') return;
  showAdminPanel('Admin Registration');
}

function openCustomerRegistrationCard() {
  if (!currentUser || currentUser.role !== 'admin') return;
  showAdminPanel('Customer Registration');
}

// Admin Control Panel → "Create Group" sub-menu opens the same panel
// showing only the Group Name card (no dashboard placeholder overlap).
function openCreateGroupCard() {
  if (!currentUser || currentUser.role !== 'admin') return;
  showAdminPanel('Create Group');
}

function showAdminPanel(viewName) {
  // Admin Control Panel — sirf aur sirf Admins ke liye
  if (!currentUser || currentUser.role !== 'admin') {
    switchTab('home');
    return;
  }

  if (!navigatingBack && currentViewKey !== 'adminControlPanel') {
    viewHistory.push(currentViewKey);
    if (viewHistory.length > 30) viewHistory.shift();
  }
  currentViewKey = 'adminControlPanel';

  const dashboard = document.getElementById('protectedDashboard');
  const panel = document.getElementById('adminControlPanelPage');
  const headerBelow = document.getElementById('headerBelowStrip');
  if (headerBelow) headerBelow.style.display = 'none';

  // Saare doosre pages chhupayein — overlap na ho
  ['authGateContainer', 'adminControlPanelPage', 'universalCreatePage', 'pricingPage', 'ledgerPage',    'ledgerEditPage', 'ledgerDeletePage', 'inwardPage', 'outwardPage', 'packingOrdersPage', 'completeStatementPage', 'customerStatementPage', 'downloadPage', 'helpPage', 'contactsPage']
    .forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });

  if (dashboard) {
    dashboard.style.display = 'block';
    dashboard.classList.add('panel-open');
    // Dashboard ke placeholder cards chhupayein — sirf admin panel dikhe
    setDashboardChromeVisible(false);
  }
  if (panel) panel.style.display = 'block';

  // Keval wahi card dikhaayein jo sub-menu se khula hai (overlap nahi)
  const isMasters = viewName === 'Default Masters';
  const isAdminReg = viewName === 'Admin Registration';
  const isCustomer = viewName === 'Customer Registration';
  const isEmployee = viewName === 'Employees Registration';
  const isDelete = viewName === 'Delete (Only By Admin)';
  const cards = document.querySelectorAll('#adminControlPanelPage .info-page-card');
  cards.forEach((card) => {
    let show = false;
    if (isMasters) show = card.id === 'defaultMastersCard';
    else if (isAdminReg) show = card.id === 'adminRegistrationCard';
    else if (isCustomer) show = card.id === 'customerRegistrationCard';
    else if (isEmployee) show = card.id === 'employeeRegistrationCard';
    else if (isDelete) show = card.id === 'deleteGroupCard';
    else show = card.id !== 'defaultMastersCard' && card.id !== 'adminRegistrationCard' && card.id !== 'customerRegistrationCard' && card.id !== 'employeeRegistrationCard' && card.id !== 'deleteGroupCard';
    card.style.display = show ? '' : 'none';
  });

  const currentView = document.getElementById('currentViewName');
  if (currentView) currentView.textContent = viewName;

  loadGroupsList();
  if (isMasters) loadDefaultMasters();
  if (isAdminReg) loadRegisteredAdmins();
  if (isCustomer) loadRegisteredCustomers();
  if (isEmployee) loadRegisteredEmployees();
  if (isCustomer) loadUnderGroupOptions();
  if (isEmployee) loadEmployeeUnderOptions();
  if (isDelete) loadDeleteGroupOptions();
  closeSidebar();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeAdminControlPanel() {
  goBack();
}

// ===== DEFAULT GROUPS (Admin Control Panel — sirf Group Name field) =====
async function loadDefaultMasters() {
  const tbody = document.getElementById('defaultMastersBody');
  const summary = document.getElementById('defaultMastersSummary');
  if (!tbody) return;
  try {
    const res = await fetch('/api/admin/groups', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    if (!data.success) return;
    const groups = data.data || [];
    const masters = groups.filter((g) => ['Inward Group', 'Outward Group'].includes(g.group_name));
    const inwardCount = groups.filter((g) => g.default_master === 'Inward Group').length;
    const outwardCount = groups.filter((g) => g.default_master === 'Outward Group').length;
    if (summary) {
      summary.textContent = 'Inward Database: ' + inwardCount + ' groups  |  Outward Database: ' + outwardCount + ' groups';
    }
    tbody.innerHTML = masters.length
      ? masters.map((m) => '<tr><td><strong>' + escapeHtml(m.group_name) + '</strong></td><td>' +
          escapeHtml(String(m.created_at || '—')) + '</td></tr>').join('')
      : '<tr><td colspan="2" style="text-align:center; color:#9ca3af;">Koi Default Master nahi.</td></tr>';
  } catch (err) {
    console.error('Error loading default masters:', err);
  }
}

async function loadRegisteredAdmins() {
  const tbody = document.getElementById('registeredAdminsBody');
  if (!tbody) return;
  try {
    const res = await fetch('/api/admin/admins', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    if (!data.success) return;
    const rows = data.data || [];
    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; color:#9ca3af;">Koi admin nahi.</td></tr>';
      return;
    }
    tbody.innerHTML = rows.map((a) =>
      '<tr><td><strong>' + escapeHtml(a.full_name || '') + '</strong></td><td>' +
      escapeHtml(a.identifier || '') + '</td><td><strong>' +
      escapeHtml(a.pin || '—') + '</strong></td><td>' +
      (a.is_active ? 'Active' : 'Inactive') + '</td></tr>'
    ).join('');
  } catch (err) {
    console.error('Error loading admins:', err);
  }
}

function initAdminRegistration() {
  const form = document.getElementById('adminRegisterForm');
  if (!form) return;

  const cancelBtn = document.getElementById('adminRegisterCancelBtn');


  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errBox = document.getElementById('adminRegisterErrorMsg');
    if (errBox) errBox.style.display = 'none';

    const adminName = document.getElementById('adminNameInput').value.trim();
    const mobileNumber = document.getElementById('adminMobileInput').value.trim();
    const password = document.getElementById('adminPasswordInput').value.trim();

    if (!adminName || !/^\d{10}$/.test(mobileNumber) || !password) {
      if (errBox) { errBox.textContent = 'Admin Name, 10-digit mobile aur Password zaroori hain.'; errBox.style.display = 'block'; }
      return;
    }

    try {
      const res = await fetch('/api/admin/admins', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') },
        body: JSON.stringify({ adminName, mobileNumber, password })
      });
      const data = await res.json();
      if (data.success) {
        form.reset();
        alert(data.message || 'Admin register ho gaya.');
        loadRegisteredAdmins();
      } else if (errBox) {
        errBox.textContent = data.message || 'Register nahi ho paya.';
        errBox.style.display = 'block';
      }
    } catch (err) {
      if (errBox) { errBox.textContent = 'Server error: ' + err.message; errBox.style.display = 'block'; }
    }
  });
}

async function loadGroupsList() {
  const token = sessionStorage.getItem('packing_orbit_session');
  const tbody = document.getElementById('groupsTableBody');
  const deleteTbody = document.getElementById('deleteGroupsTableBody');
  if (!token || (!tbody && !deleteTbody)) return;

  try {
    const res = await fetch('/api/admin/groups', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const result = await res.json();
    if (!result.success) return;

    const groups = result.data || [];
    setFieldDropdown('groupMaster', ['Inward Group', 'Outward Group'].map((v) => ({ value: v, label: v })), '');

    const baseRows = !groups.length
      ? '<tr><td colspan="3" style="text-align:center; color:#9ca3af;">Abhi koi Group nahi. Upar Group Name daal kar create karein.</td></tr>'
      : groups.map((g) => '<tr><td><strong>' + escapeHtml(g.group_name) + '</strong></td><td>' +
          escapeHtml(g.default_master || '—') + '</td><td>' + escapeHtml(String(g.created_at || '—')) + '</td></tr>').join('');

    if (deleteTbody) {
      deleteTbody.innerHTML = groups.length
        ? groups.map((g) => '<tr><td><strong>' + escapeHtml(g.group_name) + '</strong></td><td>' +
            escapeHtml(g.default_master || '—') + '</td><td>' + escapeHtml(String(g.created_at || '—')) + '</td></tr>').join('')
        : baseRows;
    }

    if (tbody) {
      tbody.innerHTML = !groups.length
        ? '<tr><td colspan="4" style="text-align:center; color:#9ca3af;">Abhi koi Group nahi. Upar Group Name daal kar create karein.</td></tr>'
        : groups.map((g) => '<tr><td><strong>' + escapeHtml(g.group_name) + '</strong></td><td>' +
            escapeHtml(g.default_master || '—') + '</td><td>' + escapeHtml(String(g.created_at || '—')) +
            '</td><td><button type="button" class="btn-action-reinstate" data-edit-group="' + g.id + '">Edit</button></td></tr>').join('');
      tbody.querySelectorAll('[data-edit-group]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const group = groups.find((x) => x.id === Number(btn.getAttribute('data-edit-group')));
          if (group) openEditGroup(group);
        });
      });
    }
  } catch (err) {
    console.error('Error loading groups:', err);
  }
}

function closeEditGroupModal() {
  const modal = document.getElementById('editGroupModal');
  if (modal) modal.classList.remove('open');
}

function openEditGroup(group) {
  const modal = document.getElementById('editGroupModal');
  if (!modal) return;
  const idEl = document.getElementById('editGroupId');
  const nameEl = document.getElementById('editGroupName');
  const errBox = document.getElementById('editGroupErrorMsg');
  if (idEl) idEl.value = String(group.id);
  if (nameEl) nameEl.value = group.group_name || '';
  if (errBox) errBox.style.display = 'none';
  setFieldDropdown('editGroupMaster', ['Inward Group', 'Outward Group'].map((v) => ({ value: v, label: v })), group.default_master || '');
  modal.classList.add('open');
}

function initGroupEdit() {
  const modal = document.getElementById('editGroupModal');
  if (!modal) return;
  const closeBtn = document.getElementById('editGroupCloseBtn');
  const cancelBtn = document.getElementById('editGroupCancelBtn');
  if (closeBtn) closeBtn.addEventListener('click', closeEditGroupModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeEditGroupModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeEditGroupModal(); });

  const form = document.getElementById('editGroupForm');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const errBox = document.getElementById('editGroupErrorMsg');
      if (errBox) errBox.style.display = 'none';
      const id = parseInt(document.getElementById('editGroupId').value, 10);
      const groupName = document.getElementById('editGroupName').value.trim();
      const defaultMaster = fieldDropdownValue('editGroupMaster');

      if (!groupName || !defaultMaster) {
        if (errBox) { errBox.textContent = 'Group Name aur Default Master zaroori hain.'; errBox.style.display = 'block'; }
        return;
      }
      try {
        const res = await fetch('/api/admin/groups/update', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') },
          body: JSON.stringify({ id, groupName, defaultMaster })
        });
        const data = await res.json();
        if (data.success) {
          closeEditGroupModal();
          alert(data.message || 'Group update ho gaya.');
          loadGroupsList();
        } else if (errBox) {
          errBox.textContent = data.message || 'Update nahi ho paya.';
          errBox.style.display = 'block';
        }
      } catch (err) {
        if (errBox) { errBox.textContent = 'Server error: ' + err.message; errBox.style.display = 'block'; }
      }
    });
  }
}

function initGroupCreate() {
  const form = document.getElementById('groupCreateForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = document.getElementById('groupNameInput');
    const errBox = document.getElementById('groupErrorMsg');
    const name = input ? input.value.trim() : '';
    const defaultMaster = fieldDropdownValue('groupMaster');
    if (errBox) errBox.style.display = 'none';

    if (!name) {
      if (errBox) { errBox.textContent = 'Group Name zaroori hai.'; errBox.style.display = 'block'; }
      return;
    }
    if (!defaultMaster) {
      if (errBox) { errBox.textContent = 'Kripya Default Master select karein.'; errBox.style.display = 'block'; }
      return;
    }

    const token = sessionStorage.getItem('packing_orbit_session');
    try {
      const res = await fetch('/api/admin/groups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ groupName: name, defaultMaster })
      });
      const data = await res.json();
      if (data.success) {
        form.reset();
        alert(data.message || 'Group create ho gaya.');
        loadGroupsList();
      } else if (errBox) {
        errBox.textContent = data.message || 'Group create nahi ho paya.';
        errBox.style.display = 'block';
      }
    } catch (err) {
      if (errBox) { errBox.textContent = 'Server error: ' + err.message; errBox.style.display = 'block'; }
    }
  });
}

// ===== CUSTOMER REGISTRATION (Under = native select, A-Z sorted) =====
async function loadUnderGroupOptions() {
  try {
    const res = await fetch('/api/admin/groups', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    if (!data.success) return;

    const groups = [...(data.data || [])].sort((a, b) =>
      String(a.group_name || '').localeCompare(String(b.group_name || ''), undefined, { sensitivity: 'base' })
    );
    setFieldDropdown('customerUnder', groups.map((g) => ({ value: String(g.id), label: g.group_name })), '');
  } catch (err) {
    console.error('Error loading Under group options:', err);
  }
}

async function loadRegisteredCustomers() {
  const tbody = document.getElementById('registeredCustomersBody');
  if (!tbody) return;

  try {
    const res = await fetch('/api/admin/customers', {
      headers: { 'Authorization': `Bearer ${sessionStorage.getItem('packing_orbit_session')}` }
    });
    const data = await res.json();
    if (!data.success) return;

    const rows = data.data || [];
    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:#9ca3af;">Abhi koi customer register nahi hua.</td></tr>';
      return;
    }
    tbody.innerHTML = '';
    rows.forEach((c) => {
      const tr = document.createElement('tr');
      const td0 = document.createElement('td');
      td0.textContent = c.customer_name || '—';
      const td1 = document.createElement('td');
      td1.textContent = c.mobile_number;
      const td2 = document.createElement('td');
      td2.textContent = c.under_group || '—';
      const tdPw = document.createElement('td');
      tdPw.textContent = '••••••';
      const td3 = document.createElement('td');
      const strong = document.createElement('strong');
      strong.textContent = c.pin;
      td3.appendChild(strong);
      tr.appendChild(td0);
      tr.appendChild(td1);
      tr.appendChild(td2);
      tr.appendChild(tdPw);
      tr.appendChild(td3);
      const td4 = document.createElement('td');
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'btn-action-reinstate';
      editBtn.textContent = 'Edit';
      editBtn.addEventListener('click', () => openEditCustomer(c));
      td4.appendChild(editBtn);
      tr.appendChild(td4);
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error('Error loading customers:', err);
  }
}

function initCustomerRegistration() {
  const form = document.getElementById('customerRegisterForm');
  if (!form) return;

  const cancelBtn = document.getElementById('customerRegisterCancelBtn');


  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const customerName = document.getElementById('customerNameInput').value.trim();
    const mobile = document.getElementById('customerMobileInput').value.trim();
    const underGroupId = fieldDropdownValue('customerUnder');
    const password = document.getElementById('customerPasswordInput').value;
    const errBox = document.getElementById('customerRegisterErrorMsg');
    if (errBox) errBox.style.display = 'none';

    if (!/^\d{10}$/.test(mobile)) {
      if (errBox) { errBox.textContent = 'Valid 10-digit Customer Mobile Number daalein.'; errBox.style.display = 'block'; }
      return;
    }
    if (!underGroupId) {
      if (errBox) { errBox.textContent = 'Kripya Under Group select karein.'; errBox.style.display = 'block'; }
      return;
    }
    if (!password) {
      if (errBox) { errBox.textContent = 'Password zaroori hai.'; errBox.style.display = 'block'; }
      return;
    }

    try {
      const res = await fetch('/api/admin/customers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${sessionStorage.getItem('packing_orbit_session')}`
        },
        body: JSON.stringify({ customerName, mobileNumber: mobile, underGroupId: Number(underGroupId), password,
          address: (document.getElementById('customerAddressInput') || {}).value || '' })
      });
      const data = await res.json();
      if (data.success) {
        form.reset();
        clearFieldDropdown('customerUnder', 'Select Group...');
        alert(data.message || `Customer registered. PIN: ${data.pin}`);
        loadRegisteredCustomers();
      } else if (errBox) {
        errBox.textContent = data.message || 'Customer register nahi ho paya.';
        errBox.style.display = 'block';
      }
    } catch (err) {
      if (errBox) { errBox.textContent = 'Server error: ' + err.message; errBox.style.display = 'block'; }
    }
  });
}

// ===== DELETE DEFAULT GROUP (Only By Admin) =====
async function loadDeleteGroupOptions() {
  try {
    const res = await fetch('/api/admin/groups', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    if (!data.success) return;

    const groups = [...(data.data || [])].sort((a, b) =>
      String(a.group_name || '').localeCompare(String(b.group_name || ''), undefined, { sensitivity: 'base' })
    );
    setFieldDropdown('deleteGroup', groups.map((g) => ({ value: String(g.id), label: g.group_name })), '');
  } catch (err) {
    console.error('Error loading delete group options:', err);
  }
}

function initDeleteGroup() {
  const form = document.getElementById('deleteGroupForm');
  if (!form) return;

  const cancelBtn = document.getElementById('deleteGroupCancelBtn');


  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const groupId = fieldDropdownValue('deleteGroup');
    const msg = document.getElementById('deleteGroupMsg');
    const state = fieldDropdownState['deleteGroup'];
    const chosen = state && state.options.find((o) => String(o.value) === String(groupId));
    const groupName = chosen ? chosen.label : '';
    if (msg) msg.style.display = 'none';

    if (!groupId) {
      if (msg) { msg.textContent = 'Kripya Group select karein.'; msg.style.display = 'block'; }
      return;
    }
    if (!confirm(`"${groupName}" ko delete karna hai?`)) return;

    try {
      const res = await fetch('/api/admin/groups/delete', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${sessionStorage.getItem('packing_orbit_session')}`
        },
        body: JSON.stringify({ groupId: Number(groupId) })
      });
      const data = await res.json();
      if (msg) {
        msg.textContent = data.message || (data.success ? 'Group delete ho gaya.' : 'Delete nahi ho paya.');
        msg.style.display = 'block';
        msg.classList.toggle('locked', !data.success);
      }
      if (data.success) {
        loadDeleteGroupOptions();
        loadGroupsList();
      }
    } catch (err) {
      if (msg) { msg.textContent = 'Server error: ' + err.message; msg.style.display = 'block'; }
    }
  });
}

// ===== NEW LEDGER (Ledger → Create) =====
function syncPerBalesTakhaVisibility(groupLabel) {
  const wrap = document.getElementById('perBalesTakhaGroup');
  if (!wrap) return;
  const state = fieldDropdownState['newLedger'];
  let label = String(groupLabel || '');
  if (!label && state && state.value) {
    const sel = state.options.find((o) => String(o.value) === String(state.value));
    label = sel ? String(sel.label || '') : '';
  }
  const isQuality = label.toLowerCase().includes('quality');
  wrap.style.display = isQuality ? '' : 'none';
  const input = document.getElementById('perBalesTakha');
  if (!isQuality && input) input.value = '';
}

async function loadNewLedgerUnderOptions() {
  try {
    const res = await fetch('/api/admin/groups', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    if (!data.success) return;

    const groups = [...(data.data || [])].sort((a, b) =>
      String(a.group_name || '').localeCompare(String(b.group_name || ''), undefined, { sensitivity: 'base' })
    );
    setFieldDropdown('newLedger', groups.map((g) => ({ value: String(g.id), label: g.group_name })), '', (chosen) => {
      syncPerBalesTakhaVisibility(chosen.label);
    });
    syncPerBalesTakhaVisibility();
  } catch (err) {
    console.error('Error loading Ledger Under options:', err);
  }
}

async function loadNewLedgerCustomerOptions() {
  try {
    const res = await fetch('/api/admin/customers', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    if (!data.success) return;

    const customers = (data.data || []).map((c) => ({
      value: String(c.id),
      label: (c.customer_name ? c.customer_name + ' — ' : '') + c.mobile_number + (c.under_group ? ' (' + c.under_group + ')' : '')
    }));
    setFieldDropdown('newLedgerCustomer', customers, '');
  } catch (err) {
    console.error('Error loading customers for ledger:', err);
  }
}

async function fetchDefaultGroups() {
  const res = await fetch('/api/admin/groups', {
    headers: { 'Authorization': `Bearer ${sessionStorage.getItem('packing_orbit_session')}` }
  });
  const data = await res.json();
  if (!data.success) return [];
  return [...(data.data || [])].sort((a, b) =>
    String(a.group_name || '').localeCompare(String(b.group_name || ''), undefined, { sensitivity: 'base' })
  );
}

function buildGroupTables(container, groups, rows, groupOf, headers, cellValues, headersForGroup, cellsForGroup, rowIdOf, onEdit) {
  if (!container) return;
  if (!groups.length) {
    container.innerHTML = '<p class="info-page-sub">Koi Default Group nahi — pehle Create Group karein.</p>';
    return;
  }
  container.innerHTML = '';
  groups.forEach((g) => {
    const name = String(g.group_name || '');
    const isQualityGroup = name.toLowerCase().includes('quality');
    const groupHeaders = typeof headersForGroup === 'function' ? headersForGroup(isQualityGroup, headers) : headers;
    const finalHeaders = typeof onEdit === 'function' ? [...groupHeaders, 'Action'] : groupHeaders;
    const groupCells = typeof cellsForGroup === 'function' ? cellsForGroup(isQualityGroup, cellValues) : cellValues;
    const matching = rows.filter((r) => String(groupOf(r)) === name);
    const block = document.createElement('div');
    block.className = 'group-table-block';
    const heading = document.createElement('h4');
    heading.className = 'admin-card-title group-table-title';
    heading.textContent = name;
    block.appendChild(heading);

    const wrap = document.createElement('div');
    wrap.className = 'table-responsive';
    const table = document.createElement('table');
    table.className = 'data-table';
    const thead = document.createElement('thead');
    const htr = document.createElement('tr');
    finalHeaders.forEach((h) => {
      const th = document.createElement('th');
      th.textContent = h;
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    if (!matching.length) {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = finalHeaders.length;
      td.style.textAlign = 'center';
      td.style.color = '#9ca3af';
      td.textContent = 'Is group ke under abhi koi record nahi.';
      tr.appendChild(td);
      tbody.appendChild(tr);
    } else {
      matching.forEach((r) => {
        const tr = document.createElement('tr');
        groupCells(r).forEach((v) => {
          const td = document.createElement('td');
          td.textContent = String(v == null || v === '' ? '—' : v);
          tr.appendChild(td);
        });
        if (typeof onEdit === 'function') {
          const actionTd = document.createElement('td');
          const editBtn = document.createElement('button');
          editBtn.type = 'button';
          editBtn.className = 'btn-action-reinstate';
          editBtn.textContent = 'Edit';
          editBtn.addEventListener('click', () => onEdit(r));
          actionTd.appendChild(editBtn);
          tr.appendChild(actionTd);
        }
        tbody.appendChild(tr);
      });
    }
    table.appendChild(tbody);
    wrap.appendChild(table);
    block.appendChild(wrap);
    container.appendChild(block);
  });
}

async function loadCreatedLedgers() {
  const container = document.getElementById('ledgerGroupTables');
  if (!container) return;

  try {
    const [groupsRes, ledgersRes] = await Promise.all([
      fetch('/api/admin/groups', { headers: { 'Authorization': `Bearer ${sessionStorage.getItem('packing_orbit_session')}` } }),
      fetch('/api/admin/ledgers', { headers: { 'Authorization': `Bearer ${sessionStorage.getItem('packing_orbit_session')}` } })
    ]);
    const groupsData = await groupsRes.json();
    const ledgersData = await ledgersRes.json();
    const groups = groupsData.success ? [...(groupsData.data || [])].sort((a, b) =>
      String(a.group_name || '').localeCompare(String(b.group_name || ''), undefined, { sensitivity: 'base' })) : [];
    const rows = ledgersData.success ? (ledgersData.data || []) : [];

    const baseHeaders = ['Customer Name', 'Ledger Name', 'Under Group', 'Created (IST)'];
    const baseCells = (l) => [l.customer_name || '—', l.ledger_name || '', l.under_group || '—', l.created_at || '—'];
    const qHeaders = ['Customer Name', 'Ledger Name', 'Under Group', 'Per Bales Takha', 'Created (IST)'];
    const qCells = (l) => [
      l.customer_name || '—', l.ledger_name || '', l.under_group || '—',
      l.per_bales_takha != null && l.per_bales_takha !== '' ? l.per_bales_takha : '—',
      l.created_at || '—'
    ];
    buildGroupTables(container, groups, rows, (l) => l.under_group,
      baseHeaders, baseCells,
      (isQuality, hdrs) => (isQuality ? qHeaders : hdrs),
      (isQuality, cells) => (isQuality ? qCells : cells),
      (l) => l.id,
      (l) => openEditLedger(l)
    );
  } catch (err) {
    console.error('Error loading grouped ledgers:', err);
  }
}

// ===== LEDGER EDIT / ALTER =====
function closeEditLedgerModal() {
  const m = document.getElementById('editLedgerModal');
  if (m) m.classList.remove('open');
}

function syncEditLedgerTakha(groupLabel) {
  const wrap = document.getElementById('editLedgerTakhaGroup');
  if (!wrap) return;
  const show = String(groupLabel || '').toLowerCase().includes('quality');
  wrap.style.display = show ? '' : 'none';
  if (!show) {
    const input = document.getElementById('editLedgerTakha');
    if (input) input.value = '';
  }
}

async function openEditLedger(ledger) {
  const modal = document.getElementById('editLedgerModal');
  if (!modal) return;
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.value = String(val == null ? '' : val); };
  set('editLedgerId', ledger.id);
  set('editLedgerName', ledger.ledger_name || '');
  set('editLedgerTakha', ledger.per_bales_takha || '');
  const errBox = document.getElementById('editLedgerErrorMsg');
  if (errBox) errBox.style.display = 'none';

  try {
    const [customersRes, groupsRes] = await Promise.all([
      fetch('/api/admin/customers', { headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') } }),
      fetch('/api/admin/groups', { headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') } })
    ]);
    const customersData = await customersRes.json();
    const groupsData = await groupsRes.json();
    const customers = customersData.success ? (customersData.data || []) : [];
    const groups = groupsData.success ? [...(groupsData.data || [])].sort((a, b) =>
      String(a.group_name || '').localeCompare(String(b.group_name || ''), undefined, { sensitivity: 'base' })) : [];

    setFieldDropdown('editLedgerCustomer', customers.map((c) => ({
      value: String(c.id), label: (c.customer_name || '') + ' — ' + c.mobile_number
    })), ledger.customer_id ? String(ledger.customer_id) : '');

    setFieldDropdown('editLedgerUnder', groups.map((g) => ({ value: String(g.id), label: g.group_name })),
      (() => { const m = groups.find((g) => g.group_name === ledger.under_group); return m ? String(m.id) : ''; })(),
      (chosen) => syncEditLedgerTakha(chosen.label));
    syncEditLedgerTakha(ledger.under_group || '');
  } catch (err) { console.error(err); }
  modal.classList.add('open');
}

function initLedgerEdit() {
  const modal = document.getElementById('editLedgerModal');
  if (!modal) return;
  const closeBtn = document.getElementById('editLedgerModalCloseBtn');
  const cancelBtn = document.getElementById('editLedgerCancelBtn');
  if (closeBtn) closeBtn.addEventListener('click', closeEditLedgerModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeEditLedgerModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeEditLedgerModal(); });

  const form = document.getElementById('editLedgerForm');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const errBox = document.getElementById('editLedgerErrorMsg');
      if (errBox) errBox.style.display = 'none';
      const id = parseInt(document.getElementById('editLedgerId').value, 10);
      const customerId = fieldDropdownValue('editLedgerCustomer');
      const ledgerName = document.getElementById('editLedgerName').value.trim();
      const underGroupId = fieldDropdownValue('editLedgerUnder');
      const takhaWrap = document.getElementById('editLedgerTakhaGroup');
      const showTakha = takhaWrap && takhaWrap.style.display !== 'none';
      const perBalesTakha = document.getElementById('editLedgerTakha').value.trim();

      if (!customerId || !ledgerName || !underGroupId) {
        if (errBox) { errBox.textContent = 'Customer, Ledger Name aur Under zaroori hain.'; errBox.style.display = 'block'; }
        return;
      }
      if (showTakha && perBalesTakha === '') {
        if (errBox) { errBox.textContent = 'Quality group ke liye Per Bales Takha zaroori hai.'; errBox.style.display = 'block'; }
        return;
      }
      try {
        const res = await fetch('/api/admin/ledgers/update', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') },
          body: JSON.stringify({ id, customerId: Number(customerId), ledgerName, underGroupId: Number(underGroupId),
            perBalesTakha: showTakha ? Number(perBalesTakha) : null })
        });
        const data = await res.json();
        if (data.success) { closeEditLedgerModal(); alert(data.message || 'Ledger update ho gaya.'); loadCreatedLedgers(); }
        else if (errBox) { errBox.textContent = data.message || 'Update nahi ho paya.'; errBox.style.display = 'block'; }
      } catch (err) { if (errBox) { errBox.textContent = 'Server error: ' + err.message; errBox.style.display = 'block'; } }
    });
  }
}

function initNewLedgerForm() {
  const form = document.getElementById('newLedgerForm');
  if (!form) return;

  const cancelBtn = document.getElementById('newLedgerCancelBtn');


  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const customerId = fieldDropdownValue('newLedgerCustomer');
    const name = document.getElementById('newLedgerName').value.trim();
    const underGroupId = fieldDropdownValue('newLedger');
    const showTakha = document.getElementById('perBalesTakhaGroup')
      && document.getElementById('perBalesTakhaGroup').style.display !== 'none';
    const perBalesTakha = document.getElementById('perBalesTakha').value.trim();
    const errBox = document.getElementById('newLedgerErrorMsg');
    if (errBox) errBox.style.display = 'none';

    if (!customerId) {
      if (errBox) { errBox.textContent = 'Kripya Register Customer select karein.'; errBox.style.display = 'block'; }
      return;
    }
    if (!name) {
      if (errBox) { errBox.textContent = 'Ledger Name zaroori hai.'; errBox.style.display = 'block'; }
      return;
    }
    if (!underGroupId) {
      if (errBox) { errBox.textContent = 'Kripya Under Group select karein.'; errBox.style.display = 'block'; }
      return;
    }
    if (showTakha && (perBalesTakha === '' || Number(perBalesTakha) < 0)) {
      if (errBox) { errBox.textContent = 'Quality group ke liye Per Bales Takha zaroori hai.'; errBox.style.display = 'block'; }
      return;
    }

    try {
      const res = await fetch('/api/admin/ledgers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${sessionStorage.getItem('packing_orbit_session')}`
        },
        body: JSON.stringify({ customerId: Number(customerId), ledgerName: name, underGroupId: Number(underGroupId), perBalesTakha: showTakha ? Number(perBalesTakha) : null })
      });
      const data = await res.json();
      if (data.success) {
        form.reset();
        clearFieldDropdown('newLedgerCustomer', 'Select Customer...');
        clearFieldDropdown('newLedger', 'Select Group...');
        syncPerBalesTakhaVisibility();
        alert(data.message || 'Ledger create ho gaya.');
        loadCreatedLedgers();
      } else if (errBox) {
        errBox.textContent = data.message || 'Ledger create nahi ho paya.';
        errBox.style.display = 'block';
      }
    } catch (err) {
      if (errBox) { errBox.textContent = 'Server error: ' + err.message; errBox.style.display = 'block'; }
    }
  });
}

// ===== LEDGER DELETE (Ledger → Delete) =====
async function loadDeleteLedgerOptions() {
  try {
    const res = await fetch('/api/admin/ledgers', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    if (!data.success) return;

    const ledgers = (data.data || []).map((l) => ({ value: String(l.id), label: l.ledger_name }));
    setFieldDropdown('deleteLedger', ledgers, '');
  } catch (err) {
    console.error('Error loading ledgers for delete:', err);
  }
}

function initDeleteLedger() {
  const form = document.getElementById('deleteLedgerForm');
  if (!form) return;

  const cancelBtn = document.getElementById('deleteLedgerCancelBtn');


  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const ledgerId = fieldDropdownValue('deleteLedger');
    const state = fieldDropdownState['deleteLedger'];
    const chosen = state && state.options.find((o) => String(o.value) === String(ledgerId));
    const ledgerName = chosen ? chosen.label : '';
    const msg = document.getElementById('deleteLedgerMsg');
    if (msg) { msg.style.display = 'none'; msg.classList.remove('locked'); }

    if (!ledgerId) {
      if (msg) { msg.textContent = 'Kripya Ledger select karein.'; msg.style.display = 'block'; msg.classList.add('locked'); }
      return;
    }
    if (!confirm('"' + ledgerName + '" ko delete karna hai?')) return;

    try {
      const res = await fetch('/api/admin/ledgers/delete', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session')
        },
        body: JSON.stringify({ ledgerId: Number(ledgerId) })
      });
      const data = await res.json();
      if (msg) {
        msg.textContent = data.message || (data.success ? 'Ledger delete ho gaya.' : 'Delete nahi ho paya.');
        msg.style.display = 'block';
        msg.classList.toggle('locked', !data.success);
      }
      if (data.success) {
        clearFieldDropdown('deleteLedger', 'Select Ledger...');
        loadDeleteLedgerOptions();
      }
    } catch (err) {
      if (msg) { msg.textContent = 'Server error: ' + err.message; msg.style.display = 'block'; }
    }
  });
}

// ===== INWARD (Transactions → Inward) =====
// ===== BALE NUMBER INPUT BOXES (numeric keyboard, 1 to 30) =====
function addBaleBox(containerId, value) {
  const container = document.getElementById(containerId);
  if (!container) return;
  if (container.querySelectorAll('.inward-bale-input').length >= 30) return;

  const row = document.createElement('div');
  row.className = 'bale-input-row';

  const input = document.createElement('input');
  input.type = 'text';
  input.inputMode = 'numeric';
  input.pattern = '[0-9]*';
  input.autocomplete = 'off';
  input.className = 'form-input-plain inward-bale-input';
  input.placeholder = 'Bale No.';
  input.maxLength = 5;
  if (value != null) input.value = String(value).replace(/[^0-9]/g, '').slice(0, 5);

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'btn-action-remove bale-remove';
  remove.title = 'Remove';
  remove.textContent = '×';
  remove.addEventListener('click', () => {
    if (container.querySelectorAll('.inward-bale-input').length <= 1) {
      input.value = '';
      return;
    }
    row.remove();
    if (containerId === 'inwardBaleRows') refreshBaleCount();
    else if (containerId === 'outwardBaleRows') refreshOutwardBaleCount();
    else if (containerId === 'editOutwardBaleRows') refreshEditOutwardBaleCount();
    else if (typeof refreshEditInwardBaleCount === 'function') refreshEditInwardBaleCount();
  });

  input.addEventListener('input', () => {
    const cleaned = String(input.value || '').replace(/[^0-9]/g, '').slice(0, 5);
    if (input.value !== cleaned) input.value = cleaned;
    if (containerId === 'inwardBaleRows') refreshBaleCount();
    else if (containerId === 'outwardBaleRows') refreshOutwardBaleCount();
    else if (containerId === 'editOutwardBaleRows') refreshEditOutwardBaleCount();
    else if (typeof refreshEditInwardBaleCount === 'function') refreshEditInwardBaleCount();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault(); // form submit na ho
    const current = document.getElementById(containerId);
    if (!current || current.querySelectorAll('.inward-bale-input').length >= 30) return;
    const next = addBaleBox(containerId, '');
    if (next) next.focus();
    if (containerId === 'inwardBaleRows') refreshBaleCount();
    else if (containerId === 'outwardBaleRows') refreshOutwardBaleCount();
    else if (containerId === 'editOutwardBaleRows') refreshEditOutwardBaleCount();
    else if (typeof refreshEditInwardBaleCount === 'function') refreshEditInwardBaleCount();
  });

  row.appendChild(input);
  row.appendChild(remove);
  container.appendChild(row);
  return input;
}

function setBaleBoxes(containerId, values) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  const list = values && values.length ? values : [''];
  list.forEach((v) => addBaleBox(containerId, v === '' ? '' : v));
  updateAddBaleButton(containerId);
}

function updateAddBaleButton(containerId) {
  let btnId = 'editInwardAddBaleBtn';
  if (containerId === 'inwardBaleRows') btnId = 'inwardAddBaleBtn';
  else if (containerId === 'outwardBaleRows') btnId = 'outwardAddBaleBtn';
  else if (containerId === 'editOutwardBaleRows') btnId = 'editOutwardAddBaleBtn';
  const btn = document.getElementById(btnId);
  if (!btn) return;
  const container = document.getElementById(containerId);
  btn.disabled = !!container && container.querySelectorAll('.inward-bale-input').length >= 30;
}

function parseBaleNumbers() {
  return Array.from(document.querySelectorAll('#inwardBaleRows .inward-bale-input'))
    .map((el) => String(el.value || '').replace(/[^0-9]/g, '').slice(0, 5))
    .filter(Boolean);
}

function refreshBaleCount() {
  const count = parseBaleNumbers().length;
  const label = document.getElementById('inwardBaleCount');
  const total = document.getElementById('inwardTotalBales');
  if (label) {
    label.textContent = count + ' / 30 bales';
    label.classList.toggle('over-limit', count > 30);
  }
  if (total) total.value = String(count);
  updateAddBaleButton('inwardBaleRows');
  recalcInwardTakha();
}

// Per Bales Takha × Total Bales = Total Takha (auto, Quality ledger se)
let inwardPerBalesTakha = 0;
function recalcInwardTakha() {
  const totalEl = document.getElementById('inwardTotalTakha');
  if (!totalEl) return;
  const baleCount = parseBaleNumbers().length;
  totalEl.value = String((Number(inwardPerBalesTakha) || 0) * baleCount);
  const hint = document.getElementById('inwardTakhaHint');
  if (hint) hint.textContent = (Number(inwardPerBalesTakha) || 0) + ' × ' + baleCount + ' = ' + totalEl.value;
}

async function loadInwardMeta() {
  try {
    const res = await fetch('/api/inward/meta', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    if (!data.success || !data.data) return;

    const d = data.data;
    const at = document.getElementById('inwardAtInput');
    const no = document.getElementById('inwardNoInput');
    if (at) at.value = d.nowIST || '';
    if (no) no.value = d.nextInwardNo || '';

    // Customer Name bhi CREATED LEDGERS se — registered customers se nahi
    // Rule 15.48: sirf Inward Database (Inward Group master) ki ledgers
    const ledgersRes = await fetch('/api/admin/ledgers', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const ledgersData = await ledgersRes.json();
    const allLedgerRows = (ledgersData.success && Array.isArray(ledgersData.data)) ? ledgersData.data : [];
    const rows = allLedgerRows.filter((l) => l.under_master === 'Inward Group');

    const seen = new Set();
    const customerOptions = [];
    rows.forEach((l) => {
      if (!l.customer_id || seen.has(String(l.customer_id))) return;
      seen.add(String(l.customer_id));
      customerOptions.push({
        value: String(l.customer_id),
        label: (l.customer_name || '—') + (l.mobile_number ? ' — ' + l.mobile_number : '')
      });
    });

    setFieldDropdown('inwardCustomer', customerOptions, '', (chosen) => {
      clearFieldDropdown('inwardCode', 'Select Code...');
      clearFieldDropdown('inwardToken', 'Select Token...');
      clearFieldDropdown('inwardQuality', 'Select Quality...');
      inwardPerBalesTakha = 0;
      recalcInwardTakha();
      loadInwardLedgerOptions(chosen.value);
    });
  } catch (err) {
    console.error('Error loading inward meta:', err);
  }
}

async function loadInwardLedgerOptions(customerId) {
  try {
    const res = await fetch('/api/inward/ledger-options?customerId=' + encodeURIComponent(customerId), {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    if (!data.success) return;

    const rows = data.data || [];
    const names = (predicate) => [...new Set(
      rows.filter(predicate).map((r) => String(r.ledger_name || '').trim()).filter(Boolean)
    )];
    const toOpts = (arr) => arr.map((v) => ({ value: v, label: v }));

    // Group (Under) ke hisaab se alag-alag lists
    setFieldDropdown('inwardCode', toOpts(names((r) => String(r.group_name || '') === 'Customer Code')), '');
    setFieldDropdown('inwardToken', toOpts(names((r) => String(r.group_name || '') === 'Customer Token')), '');
    setFieldDropdown('inwardQuality', toOpts(names((r) => String(r.group_name || '').toLowerCase().includes('quality'))), '', (chosen) => {
      const match = rows.find((r) => String(r.ledger_name || '').trim() === String(chosen.value || '').trim());
      inwardPerBalesTakha = match && match.per_bales_takha != null ? Number(match.per_bales_takha) : 0;
      recalcInwardTakha();
    });
  } catch (err) {
    console.error('Error loading inward ledger options:', err);
  }
}

async function confirmGodown(id) {
  if (!confirm('Godown arrival confirm karna hai? Employees ko Packing Order dikh jayega.')) return;
  try {
    const res = await fetch('/api/inward/confirm-godown', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') },
      body: JSON.stringify({ id: Number(id) })
    });
    const data = await res.json();
    alert(data.message || (data.success ? 'Confirm ho gaya.' : 'Confirm nahi ho paya.'));
    if (data.success) { loadInwardList(); loadQuickInward(); loadQuickPacking(); }
  } catch (err) {
    alert('Server error: ' + err.message);
  }
}

let packingOrdersCache = [];
let selectedPackingOrderIndex = -1;

async function loadPackingOrders() {
  const targets = ['packingOrdersBody', 'labourPackingOrdersBody']
    .map((id) => document.getElementById(id)).filter(Boolean);
  if (!targets.length) return;
  try {
    const res = await fetch('/api/packing-orders', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    const allRows = (data.success && Array.isArray(data.data)) ? data.data : [];
    // Zero bales (sab packed) wale records sirf table se clear — DB Safe
    const rows = allRows.filter((r) => Number(r.pending_count || 0) > 0);
    packingOrdersCache = rows;
    if (selectedPackingOrderIndex >= rows.length) selectedPackingOrderIndex = -1;
    targets.forEach((tbody) => { tbody.innerHTML = ''; });
    if (!rows.length) {
      targets.forEach((tbody) => {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = tbody.id === 'labourPackingOrdersBody' ? 5 : 10;
        td.style.textAlign = 'center';
        td.style.color = '#9ca3af';
        td.textContent = 'Abhi koi Packing Order nahi — Admin godown confirm karega.';
        tr.appendChild(td);
        tbody.appendChild(tr);
      });
      renderPackingBalePanel();
      return;
    }
    rows.forEach((r, idx) => {
      targets.forEach((tbody) => {
        const tr = document.createElement('tr');
        tr.className = 'packing-order-row' + (idx === selectedPackingOrderIndex ? ' selected' : '');
        tr.setAttribute('data-packing-index', String(idx));
        const vals = tbody.id === 'labourPackingOrdersBody'
          ? [r.inward_no, r.customer_name || r.mobile_number, r.quality, r.pending_bales, r.pending_count]
          : [r.inward_at, r.inward_no, r.customer_name || r.mobile_number,
             r.customer_code, r.customer_token, r.quality, r.pending_bales, r.pending_count,
             r.godown_confirmed_by || 'Admin', r.status];
        vals.forEach((v) => {
          const td = document.createElement('td');
          td.textContent = String(v == null || v === '' ? '—' : v);
          tr.appendChild(td);
        });
        tr.addEventListener('click', () => selectPackingOrder(idx));
        tbody.appendChild(tr);
      });
    });
    renderPackingBalePanel();
  } catch (err) {
    console.error('Packing orders load error:', err);
  }
}

function selectPackingOrder(idx) {
  selectedPackingOrderIndex = idx;
  document.querySelectorAll('.packing-order-row').forEach((tr) => {
    tr.classList.toggle('selected', Number(tr.getAttribute('data-packing-index')) === idx);
  });
  renderPackingBalePanel();
}

function clearPackingSelection() {
  selectedPackingOrderIndex = -1;
  document.querySelectorAll('.packing-order-row').forEach((tr) => tr.classList.remove('selected'));
  renderPackingBalePanel();
}

function renderPackingBalePanel() {
  const rec = packingOrdersCache[selectedPackingOrderIndex];
  document.querySelectorAll('.packing-bale-panel').forEach((panel) => {
    if (!rec) { panel.style.display = 'none'; return; }
    panel.style.display = '';
    const info = panel.querySelector('.packing-selected-info');
    if (info) info.textContent = rec.inward_no + ' · ' + (rec.customer_name || '-') + ' · ' + (rec.quality || '-');
    const grid = panel.querySelector('.packing-bale-grid');
    if (grid) {
      grid.innerHTML = '';
      (rec.bales || []).forEach((b) => {
        const box = document.createElement('button');
        box.type = 'button';
        box.className = 'packing-bale-box' + (b.packed ? ' packed' : '');
        box.textContent = String(b.number);
        if (b.packed) {
          box.disabled = true;
          box.title = 'Packed & locked' + (b.packed_by ? ' · ' + b.packed_by : '');
        } else {
          box.title = 'Tap karein jab bale pack ho jaye';
          box.addEventListener('click', () => packBale(b.id));
        }
        grid.appendChild(box);
      });
    }
    const progress = panel.querySelector('.packing-bale-progress');
    if (progress) {
      const done = (rec.bales || []).filter((b) => b.packed).length;
      progress.textContent = 'Packed ' + done + ' / ' + (rec.bales || []).length
        + (rec.all_packed ? ' — Sab bales pack ho gayin ✅' : '');
    }
  });
}

async function packBale(baleId) {
  try {
    const res = await fetch('/api/packing-orders/pack', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') },
      body: JSON.stringify({ id: Number(baleId) })
    });
    const data = await res.json();
    if (!data.success) { alert(data.message || 'Pack nahi ho paya.'); return; }
    await loadPackingOrders();
    loadQuickPacking();
  } catch (err) {
    alert('Server error: ' + err.message);
  }
}

async function loadInwardList() {
  const tbody = document.getElementById('inwardListBody');
  if (!tbody) return;

  try {
    const res = await fetch('/api/inward/list', {
      headers: { 'Authorization': `Bearer ${sessionStorage.getItem('packing_orbit_session')}` }
    });
    const data = await res.json();
    if (!data.success) return;

    const rows = data.data || [];
    inwardEntryCache = rows;
    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="12" style="text-align:center; color:#9ca3af;">Abhi koi inward entry nahi.</td></tr>';
      return;
    }
    tbody.innerHTML = '';

    const fieldLabels = ['Date & Time', 'Inward No.', 'Customer Name', 'Customer Code',
      'Customer Token', 'Quality', 'Total Takha', 'Total Bales', 'Bale Numbers', 'Status'];
    const fieldValues = (e) => [
      e.inward_at, e.inward_no, e.customer_name || e.mobile_number, e.customer_code,
      e.customer_token, e.quality, e.total_takha, e.total_bales, e.bale_numbers || '',
      e.status || 'In Stock'
    ];

    rows.forEach((e) => {
      const tr = document.createElement('tr');
      tr.className = 'inward-main-row';

      const expandTd = document.createElement('td');
      expandTd.className = 'expand-col';
      const expandBtn = document.createElement('button');
      expandBtn.type = 'button';
      expandBtn.className = 'row-expand-btn';
      expandBtn.textContent = '▶';
      expandBtn.title = 'Expand / Collapse row';
      expandTd.appendChild(expandBtn);
      tr.appendChild(expandTd);

      const bales = String(e.bale_numbers || '').split(/[\n,]+/).map((s) => s.trim()).filter(Boolean);
      const values = fieldValues(e);
      values.forEach((v, idx) => {
        const td = document.createElement('td');
        td.setAttribute('data-col', String(idx));
        if (idx === 8) {
          td.className = 'bale-list-cell';
          if (!bales.length) td.textContent = '—';
          else bales.forEach((bale, i) => {
            if (i) td.appendChild(document.createElement('br'));
            td.appendChild(document.createTextNode(bale));
          });
        } else if (idx === 9) {
          td.setAttribute('data-col', '10');
          const st = String(v == null || v === '' ? 'In Stock' : v);
          const badge = document.createElement('span');
          badge.className = 'inward-status-badge status-' + (st === 'Delivered to Transport' ? 'delivered' : (st === 'Partially Delivered' ? 'partial' : 'stock'));
          badge.textContent = st;
          td.appendChild(badge);
        } else {
          td.textContent = String(v == null || v === '' ? '—' : v);
        }
        tr.appendChild(td);
      });

      const actionTd = document.createElement('td');
      actionTd.className = 'inward-action-cell';
      actionTd.setAttribute('data-col', '9');
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'btn-action-reinstate';
      editBtn.textContent = 'Edit';
      editBtn.addEventListener('click', () => openEditInward(e));
      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'btn-action-remove';
      deleteBtn.textContent = 'Delete';
      deleteBtn.addEventListener('click', () => deleteInward(e));
      const shareBtn = document.createElement('button');
      shareBtn.type = 'button';
      shareBtn.className = 'btn-action-reinstate';
      shareBtn.textContent = 'Share Badge';
      shareBtn.addEventListener('click', () => shareInwardOnWhatsApp(e.id));
      actionTd.appendChild(editBtn);
      actionTd.appendChild(deleteBtn);
      actionTd.appendChild(shareBtn);
      if (currentUser && currentUser.role === 'admin' && !e.godown_confirmed) {
        const confirmBtn = document.createElement('button');
        confirmBtn.type = 'button';
        confirmBtn.className = 'btn-action-reinstate';
        confirmBtn.textContent = 'Confirm Godown';
        confirmBtn.addEventListener('click', () => confirmGodown(e.id));
        actionTd.appendChild(confirmBtn);
      }
      tr.appendChild(actionTd);

      const detailTr = document.createElement('tr');
      detailTr.className = 'inward-detail-row';
      detailTr.style.display = 'none';
      const detailTd = document.createElement('td');
      detailTd.colSpan = 12;
      const detail = document.createElement('div');
      detail.className = 'row-detail-grid';
      fieldLabels.forEach((label, idx) => {
        const item = document.createElement('div');
        item.className = 'row-detail-item';
        const l = document.createElement('span');
        l.className = 'row-detail-label';
        l.textContent = label;
        const v = document.createElement('strong');
        v.textContent = idx === 8 ? bales.join(', ') : String(values[idx] == null || values[idx] === '' ? '—' : values[idx]);
        item.appendChild(l);
        item.appendChild(v);
        detail.appendChild(item);
      });
      const godownItem = document.createElement('div');
      godownItem.className = 'row-detail-item';
      const godownLabel = document.createElement('span');
      godownLabel.className = 'row-detail-label';
      godownLabel.textContent = 'Godown';
      const godownVal = document.createElement('strong');
      godownVal.textContent = e.godown_confirmed
        ? ('Confirmed' + (e.godown_confirmed_at ? ' · ' + e.godown_confirmed_at : '') + (e.godown_confirmed_by ? ' · ' + e.godown_confirmed_by : ''))
        : 'Pending (Admin confirm required)';
      godownItem.appendChild(godownLabel);
      godownItem.appendChild(godownVal);
      detail.appendChild(godownItem);
      detailTd.appendChild(detail);
      detailTr.appendChild(detailTd);

      expandBtn.addEventListener('click', () => {
        const open = detailTr.style.display === 'none';
        detailTr.style.display = open ? '' : 'none';
        expandBtn.textContent = open ? '▼' : '▶';
      });

      tbody.appendChild(tr);
      tbody.appendChild(detailTr);
    });
  } catch (err) {
    console.error('Error loading inward list:', err);
  }
}

function closeEditInwardModal() {
  const modal = document.getElementById('editInwardModal');
  if (modal) modal.classList.remove('open');
}

async function openEditInward(entry) {
  const modal = document.getElementById('editInwardModal');
  if (!modal) return;

  const set = (id, val) => { const el = document.getElementById(id); if (el) el.value = String(val == null ? '' : val); };
  set('editInwardId', entry.id);
  set('editInwardAt', entry.inward_at || '');
  set('editInwardNo', entry.inward_no || '');
  set('editInwardCode', entry.customer_code || '');
  set('editInwardToken', entry.customer_token || '');
  set('editInwardQuality', entry.quality || '');
  set('editInwardTakha', entry.total_takha || 0);
  setBaleBoxes('editInwardBaleRows', String(entry.bale_numbers || '').split(/[\n,]+/).map((s) => s.trim()).filter(Boolean));
  const errBox = document.getElementById('editInwardErrorMsg');
  if (errBox) errBox.style.display = 'none';

  try {
    const res = await fetch('/api/admin/customers', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    const allCustomers = (data.success && Array.isArray(data.data)) ? data.data : [];
    // Inward card: sirf Inward Database ke customers
    const customers = allCustomers.filter((c) => c.under_master === 'Inward Group');
    const opts = customers.map((c) => ({
      value: String(c.id),
      label: (c.customer_name || '') + ' — ' + c.mobile_number
    }));
    const selected = customers.find((c) => c.mobile_number === entry.mobile_number || c.customer_name === entry.customer_name);
    setFieldDropdown('editInwardCustomer', opts, selected ? String(selected.id) : '');
  } catch (err) {
    console.error('Error loading customers for inward edit:', err);
  }

  refreshEditInwardBaleCount();
  modal.classList.add('open');
}

function refreshEditInwardBaleCount() {
  const count = Array.from(document.querySelectorAll('#editInwardBaleRows .inward-bale-input'))
    .map((el) => String(el.value || '').trim()).filter(Boolean).length;
  const label = document.getElementById('editInwardBaleCount');
  const total = document.getElementById('editInwardTotalBales');
  if (label) {
    label.textContent = count + ' / 30 bales';
    label.classList.toggle('over-limit', count > 30);
  }
  if (total) total.value = String(count);
  updateAddBaleButton('editInwardBaleRows');
}

function initInwardEdit() {
  const modal = document.getElementById('editInwardModal');
  if (!modal) return;
  const closeBtn = document.getElementById('editInwardCloseBtn');
  const cancelBtn = document.getElementById('editInwardCancelBtn');
  if (closeBtn) closeBtn.addEventListener('click', closeEditInwardModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeEditInwardModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeEditInwardModal(); });

  const addBtn = document.getElementById('editInwardAddBaleBtn');
  if (addBtn) addBtn.addEventListener('click', () => {
    addBaleBox('editInwardBaleRows', '');
    refreshEditInwardBaleCount();
  });
  setBaleBoxes('editInwardBaleRows', []);

  const form = document.getElementById('editInwardForm');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const errBox = document.getElementById('editInwardErrorMsg');
      if (errBox) errBox.style.display = 'none';

      const id = parseInt(document.getElementById('editInwardId').value, 10);
      const customerId = fieldDropdownValue('editInwardCustomer');
      const customerCode = document.getElementById('editInwardCode').value.trim();
      const customerToken = document.getElementById('editInwardToken').value.trim();
      const quality = document.getElementById('editInwardQuality').value.trim();
      const totalTakha = document.getElementById('editInwardTakha').value;
      const baleNumbers = Array.from(document.querySelectorAll('#editInwardBaleRows .inward-bale-input'))
        .map((el) => String(el.value || '').replace(/[^0-9]/g, '').slice(0, 5)).filter(Boolean);

      if (!customerId || !customerCode || !customerToken || !quality) {
        if (errBox) { errBox.textContent = 'Customer, Code, Token aur Quality zaroori hain.'; errBox.style.display = 'block'; }
        return;
      }
      if (baleNumbers.length < 1 || baleNumbers.length > 30) {
        if (errBox) { errBox.textContent = 'Bale Numbers 1 se 30 ke beech daalein.'; errBox.style.display = 'block'; }
        return;
      }

      try {
        const res = await fetch('/api/inward/update', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') },
          body: JSON.stringify({
            id, customerId: Number(customerId), customerCode, customerToken, quality,
            totalTakha: Number(totalTakha || 0), baleNumbers
          })
        });
        const data = await res.json();
        if (data.success) {
          closeEditInwardModal();
          alert(data.message || 'Inward update ho gaya.');
          loadInwardList();
          loadQuickInward();
        } else if (errBox) {
          errBox.textContent = data.message || 'Update nahi ho paya.';
          errBox.style.display = 'block';
        }
      } catch (err) {
        if (errBox) { errBox.textContent = 'Server error: ' + err.message; errBox.style.display = 'block'; }
      }
    });
  }
}

async function deleteInward(entry) {
  if (!confirm('Inward "' + entry.inward_no + '" ko delete karna hai?')) return;
  try {
    const res = await fetch('/api/inward/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') },
      body: JSON.stringify({ id: entry.id })
    });
    const data = await res.json();
    alert(data.message || (data.success ? 'Delete ho gaya.' : 'Delete nahi ho paya.'));
    if (data.success) { loadInwardList(); loadQuickInward(); }
  } catch (err) {
    alert('Server error: ' + err.message);
  }
}

// ===== OUTWARD (Transactions → Outward) — same design as Inward =====
let outwardEntryCache = [];
let outwardSelectedBales = [];
let outwardQualityTakha = {};
let outwardOptionsCache = {};

function parseOutwardBales() {
  return outwardSelectedBales.slice();
}

let outwardPerBalesTakha = 0;
function recalcOutwardTakha() {
  const totalEl = document.getElementById('outwardTotalTakha');
  if (!totalEl) return;
  const count = parseOutwardBales().length;
  totalEl.value = String((Number(outwardPerBalesTakha) || 0) * count);
  const hint = document.getElementById('outwardTakhaHint');
  if (hint) hint.textContent = (Number(outwardPerBalesTakha) || 0) + ' × ' + count + ' = ' + totalEl.value;
}

function refreshOutwardBaleCount() {
  const count = parseOutwardBales().length;
  const label = document.getElementById('outwardBaleCount');
  const total = document.getElementById('outwardTotalBales');
  if (label) label.textContent = count + ' bales selected';
  if (total) total.value = String(count);
  recalcOutwardTakha();
}

function refreshEditOutwardBaleCount() {
  const count = editOutwardSelectedBales.length;
  const label = document.getElementById('editOutwardBaleCount');
  const total = document.getElementById('editOutwardTotalBales');
  if (label) label.textContent = count + ' bales selected';
  if (total) total.value = String(count);
}

function initOutwardBaleMulti() {
  const list = document.getElementById('outwardBalesList');
  if (!list || list.dataset.init) return;
  list.dataset.init = '1';
  list.addEventListener('click', (e) => {
    const opt = e.target.closest('.field-option');
    if (!opt) return;
    e.stopPropagation();
    const val = String(opt.getAttribute('data-value') || '');
    if (!val) return;
    const idx = outwardSelectedBales.indexOf(val);
    if (idx >= 0) outwardSelectedBales.splice(idx, 1);
    else outwardSelectedBales.push(val);
    opt.classList.toggle('selected', idx < 0);
    const input = document.getElementById('outwardBalesInput');
    if (input) input.value = outwardSelectedBales.join(', ');
    refreshOutwardBaleCount();
  });
}

let editOutwardSelectedBales = [];

function initEditOutwardBaleMulti() {
  const list = document.getElementById('editOutwardBalesList');
  if (!list || list.dataset.init) return;
  list.dataset.init = '1';
  list.addEventListener('click', (e) => {
    const opt = e.target.closest('.field-option');
    if (!opt) return;
    e.stopPropagation();
    const val = String(opt.getAttribute('data-value') || '');
    if (!val) return;
    const idx = editOutwardSelectedBales.indexOf(val);
    if (idx >= 0) editOutwardSelectedBales.splice(idx, 1);
    else editOutwardSelectedBales.push(val);
    opt.classList.toggle('selected', idx < 0);
    const input = document.getElementById('editOutwardBalesInput');
    if (input) input.value = editOutwardSelectedBales.join(', ');
    refreshEditOutwardBaleCount();
  });
}

function setEditOutwardBaleOptions(values) {
  const list = document.getElementById('editOutwardBalesList');
  if (!list) return;
  list.innerHTML = '';
  const opts = (values || []).map((v) => ({ value: String(v), label: String(v) }));
  if (!opts.length) {
    list.innerHTML = '<div class="field-option-empty">Koi Inward bale number nahi</div>';
    return;
  }
  opts.forEach((o) => {
    const el = document.createElement('div');
    el.className = 'field-option' + (editOutwardSelectedBales.includes(o.value) ? ' selected' : '');
    el.setAttribute('data-value', o.value);
    el.textContent = o.label;
    list.appendChild(el);
  });
}

let outwardBaleCache = [];

function setOutwardBaleOptions(values) {
  const grid = document.getElementById('outwardBaleGrid');
  outwardBaleCache = (values || []).map((v) => (typeof v === 'object'
    ? { number: String(v.number || ''), locked: !!v.locked }
    : { number: String(v), locked: false }));
  if (!grid) return;
  grid.innerHTML = '';
  if (!outwardBaleCache.length) {
    const empty = document.createElement('span');
    empty.className = 'form-hint';
    empty.textContent = 'Pehle koi packed record select karein.';
    grid.appendChild(empty);
    return;
  }
  outwardBaleCache.forEach((b) => {
    const box = document.createElement('button');
    box.type = 'button';
    const selected = outwardSelectedBales.includes(b.number);
    box.className = 'packing-bale-box' + (b.locked ? ' packed' : (selected ? ' selected' : ''));
    box.textContent = b.number;
    if (b.locked) {
      box.disabled = true;
      box.title = 'Already outward / delivered — lock';
    } else {
      box.title = selected ? 'Deselect karne ke liye tap' : 'Is trip me lene ke liye tap';
      box.addEventListener('click', () => toggleOutwardBale(b.number));
    }
    grid.appendChild(box);
  });
}

function toggleOutwardBale(number) {
  const idx = outwardSelectedBales.indexOf(number);
  if (idx >= 0) outwardSelectedBales.splice(idx, 1);
  else outwardSelectedBales.push(number);
  const input = document.getElementById('outwardBalesInput');
  if (input) input.value = outwardSelectedBales.join(', ');
  refreshOutwardBaleCount();
  setOutwardBaleOptions(outwardBaleCache);
}

function resetOutwardBaleSelection() {
  outwardSelectedBales = [];
  const input = document.getElementById('outwardBalesInput');
  if (input) input.value = '';
  outwardPerBalesTakha = 0;
  refreshOutwardBaleCount();
  setOutwardBaleOptions([]);
}

async function loadOutwardMeta() {
  try {
    const res = await fetch('/api/outward/meta', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    if (!data.success || !data.data) return;
    const d = data.data;
    const at = document.getElementById('outwardAtInput');
    const no = document.getElementById('outwardNoInput');
    if (at) at.value = d.nowIST || '';
    if (no) no.value = d.nextOutwardNo || '';

    // Purana Inward integration hata diya gaya — ab top fields Packed Records se auto fill hote hain
    setFieldDropdown('outwardCustomer', [], '');
    clearFieldDropdown('outwardCode', 'Select Code...');
    clearFieldDropdown('outwardToken', 'Select Token...');
    clearFieldDropdown('outwardQuality', 'Select Quality...');
    resetOutwardBaleSelection();
    loadOutwardOptions();
    await loadOutwardPackedOrders();
  } catch (err) {
    console.error('Error loading outward meta:', err);
  }
}

async function loadOutwardOptions() {
  // Sirf neeche ke transport dropdowns — baaki sab fields packed record se aate hain
  try {
    const res = await fetch('/api/outward/options', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    if (!data.success || !data.data) return;
    const d = data.data;
    outwardOptionsCache = d;
    const toOpts = (arr) => (arr || []).map((v) => ({ value: v, label: v }));
    setFieldDropdown('outwardTransport', toOpts(d.transports), '');
    setFieldDropdown('outwardTempo', toOpts(d.tempos), '');
    setFieldDropdown('outwardHammal', toOpts(d.hammals), '');
  } catch (err) {
    console.error('Error loading outward options:', err);
  }
}

let outwardPackedOrdersCache = [];
let selectedOutwardPackedIndex = -1;

async function loadOutwardPackedOrders() {
  const tbody = document.getElementById('outwardPackedOrdersBody');
  const doneBody = document.getElementById('outwardCompletedBody');
  if (!tbody) return;
  try {
    const res = await fetch('/api/outward/packed-orders', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    const rows = (data.success && Array.isArray(data.data)) ? data.data : [];
    outwardPackedOrdersCache = rows;
    tbody.innerHTML = '';
    if (doneBody) doneBody.innerHTML = '';

    // Jo bales 0 ho gayi hain (sab trip me chali gayi) — sirf table se clear, DB me rehti hain
    const active = rows.map((r, idx) => ({ r, idx })).filter((x) => x.r.packed_count > 0);
    const completed = rows.map((r, idx) => ({ r, idx })).filter((x) => x.r.packed_count === 0 && (x.r.trips || []).length > 0);

    if (!active.length) {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = 9;
      td.style.textAlign = 'center';
      td.style.color = '#9ca3af';
      td.textContent = 'Koi active packed record nahi — sab bales outward ho chuki hain.';
      tr.appendChild(td);
      tbody.appendChild(tr);
    }
    active.forEach(({ r, idx }) => {
      const tr = document.createElement('tr');
      tr.className = 'packing-order-row';
      tr.setAttribute('data-packing-index', String(idx));
      const vals = [r.inward_no, r.customer_name || r.mobile_number, r.customer_code,
        r.customer_token, r.quality, (r.bales || []).filter((b) => !b.locked).map((b) => b.number).join(', '),
        r.packed_count, r.all_packed ? 'All Packed ✅' : ('Packed ' + r.packed_count + '/' + r.total_count)];
      vals.forEach((v) => {
        const td = document.createElement('td');
        td.textContent = String(v == null || v === '' ? '—' : v);
        tr.appendChild(td);
      });
      tr.addEventListener('click', () => selectOutwardPackedOrder(idx));
      tbody.appendChild(tr);
    });

    if (doneBody) {
      if (!completed.length) {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 5;
        td.style.textAlign = 'center';
        td.style.color = '#9ca3af';
        td.textContent = 'Koi completed batch nahi.';
        tr.appendChild(td);
        doneBody.appendChild(tr);
      }
      completed.forEach(({ r, idx }) => {
        const tr = document.createElement('tr');
        const firstVals = [r.inward_no, r.customer_name || r.mobile_number, r.quality,
          (r.trips || []).length + ' trip(s)'];
        firstVals.forEach((v) => {
          const td = document.createElement('td');
          td.textContent = String(v == null || v === '' ? '—' : v);
          tr.appendChild(td);
        });
        const countTd = document.createElement('td');
        if (!r.share_count) {
          const dot = document.createElement('span');
          dot.className = 'share-pending-dot';
          dot.title = 'Badge share pending';
          countTd.appendChild(dot);
        }
        const countText = document.createElement('span');
        countText.textContent = String(r.share_count || 0) + ' baar';
        countTd.appendChild(countText);
        tr.appendChild(countTd);
        const lastTd = document.createElement('td');
        lastTd.textContent = (r.last_shared_at ? r.last_shared_at + (r.last_shared_by ? ' · ' + r.last_shared_by : '') : '—');
        tr.appendChild(lastTd);
        const actionTd = document.createElement('td');
        if (currentUser && currentUser.role === 'admin') {
          const badgeBtn = document.createElement('button');
          badgeBtn.type = 'button';
          badgeBtn.className = 'btn-action-reinstate';
          badgeBtn.textContent = 'Share Badge';
          badgeBtn.addEventListener('click', () => shareOutwardMergedBadge(idx));
          actionTd.appendChild(badgeBtn);
        } else {
          actionTd.textContent = '—';
        }
        tr.appendChild(actionTd);
        doneBody.appendChild(tr);
      });
    }
  } catch (err) {
    console.error('Packed outward rows load error:', err);
  }
}

function selectOutwardPackedOrder(idx) {
  const r = outwardPackedOrdersCache[idx];
  if (!r) return;
  selectedOutwardPackedIndex = idx;
  document.querySelectorAll('#outwardPackedOrdersBody tr').forEach((tr, i) => {
    tr.classList.toggle('selected', i === idx);
  });
  const setOne = (key, value, label) => setFieldDropdown(key, [{ value: String(value == null ? '' : value), label: String(label == null || label === '' ? '—' : label) }], String(value == null ? '' : value));
  setOne('outwardCustomer', r.customer_id, (r.customer_name || '-') + ' — ' + (r.mobile_number || '-'));
  setOne('outwardCode', r.customer_code || '', r.customer_code || '');
  setOne('outwardToken', r.customer_token || '', r.customer_token || '');
  setOne('outwardQuality', r.quality || '', r.quality || '');
  const takhaEl = document.getElementById('outwardTotalTakha');
  if (takhaEl) takhaEl.value = String(r.total_takha == null ? 0 : r.total_takha);
  // Employee packing jaisa: bales bold boxes; admin is trip ke liye jitni chaahe tap kare
  outwardSelectedBales = [];
  const input = document.getElementById('outwardBalesInput');
  if (input) input.value = '';
  setOutwardBaleOptions(r.bales || []);
  const sourceEl = document.getElementById('outwardSourceInwardId');
  if (sourceEl) sourceEl.value = String(r.id);
  refreshOutwardBaleCount();
  const hint = document.getElementById('outwardTakhaHint');
  if (hint) hint.textContent = (r.total_takha == null ? 0 : r.total_takha) + ' (packed record)';

  // Record select karte hi bale selection par auto-scroll — manually scroll nahi karna
  const grid = document.getElementById('outwardBaleGrid');
  if (grid && typeof grid.scrollIntoView === 'function') {
    try { grid.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    catch (err) { grid.scrollIntoView(); }
  }
}

async function loadOutwardList() {
  const tbody = document.getElementById('outwardListBody');
  if (!tbody) return;
  try {
    const res = await fetch('/api/outward/list', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    if (!data.success) return;
    const rows = data.data || [];
    outwardEntryCache = rows;
    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="14" style="text-align:center; color:#9ca3af;">Abhi koi outward entry nahi.</td></tr>';
      return;
    }
    tbody.innerHTML = '';
    const labels = ['Date & Time', 'Outward No.', 'Customer Name', 'Customer Code',
      'Customer Token', 'Quality', 'Total Takha', 'Total Bales', 'Bale Numbers',
      'Transport', 'Tempo Numbers', 'Transport Hammal'];

    rows.forEach((e) => {
      const tr = document.createElement('tr');
      tr.className = 'inward-main-row';
      const expandTd = document.createElement('td');
      expandTd.className = 'expand-col';
      const expandBtn = document.createElement('button');
      expandBtn.type = 'button';
      expandBtn.className = 'row-expand-btn';
      expandBtn.textContent = '▶';
      expandTd.appendChild(expandBtn);
      tr.appendChild(expandTd);

      const bales = String(e.bale_numbers || '').split(/[\n,]+/).map((s) => s.trim()).filter(Boolean);
      const values = [e.outward_at, e.outward_no, e.customer_name, e.customer_code,
        e.customer_token, e.quality, e.total_takha, e.total_bales, e.bale_numbers || '',
        e.transport, e.tempo_number, e.transport_hammal];
      values.forEach((v, idx) => {
        const td = document.createElement('td');
        if (idx === 8) {
          td.className = 'bale-list-cell';
          if (!bales.length) td.textContent = '—';
          else bales.forEach((bale, i) => {
            if (i) td.appendChild(document.createElement('br'));
            td.appendChild(document.createTextNode(bale));
          });
        } else {
          td.textContent = String(v == null || v === '' ? '—' : v);
        }
        tr.appendChild(td);
      });

      const actionTd = document.createElement('td');
      actionTd.className = 'inward-action-cell';
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'btn-action-reinstate';
      editBtn.textContent = 'Edit';
      editBtn.addEventListener('click', () => openEditOutward(e));
      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'btn-action-remove';
      deleteBtn.textContent = 'Delete';
      deleteBtn.addEventListener('click', () => deleteOutward(e));
      actionTd.appendChild(editBtn);
      actionTd.appendChild(deleteBtn);
      tr.appendChild(actionTd);

      const detailTr = document.createElement('tr');
      detailTr.className = 'inward-detail-row';
      detailTr.style.display = 'none';
      const detailTd = document.createElement('td');
      detailTd.colSpan = 14;
      const grid = document.createElement('div');
      grid.className = 'row-detail-grid';
      labels.forEach((label, idx) => {
        const item = document.createElement('div');
        item.className = 'row-detail-item';
        const l = document.createElement('span');
        l.className = 'row-detail-label';
        l.textContent = label;
        const v = document.createElement('strong');
        v.textContent = idx === 8 ? bales.join(', ') : String(values[idx] == null || values[idx] === '' ? '—' : values[idx]);
        item.appendChild(l);
        item.appendChild(v);
        grid.appendChild(item);
      });
      detailTd.appendChild(grid);
      detailTr.appendChild(detailTd);
      expandBtn.addEventListener('click', () => {
        const open = detailTr.style.display === 'none';
        detailTr.style.display = open ? '' : 'none';
        expandBtn.textContent = open ? '▼' : '▶';
      });

      tbody.appendChild(tr);
      tbody.appendChild(detailTr);
    });
  } catch (err) {
    console.error('Error loading outward list:', err);
  }
}

function closeEditOutwardModal() {
  const m = document.getElementById('editOutwardModal');
  if (m) m.classList.remove('open');
}

async function openEditOutward(entry) {
  const modal = document.getElementById('editOutwardModal');
  if (!modal) return;
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.value = String(val == null ? '' : val); };
  set('editOutwardId', entry.id);
  set('editOutwardAt', entry.outward_at || '');
  set('editOutwardNo', entry.outward_no || '');
  set('editOutwardCode', entry.customer_code || '');
  set('editOutwardToken', entry.customer_token || '');
  set('editOutwardQuality', entry.quality || '');
  set('editOutwardTakha', entry.total_takha || 0);
  editOutwardSelectedBales = String(entry.bale_numbers || '').split(/[\n,]+/).map((s) => s.trim()).filter(Boolean);
  const editBalesInput = document.getElementById('editOutwardBalesInput');
  if (editBalesInput) editBalesInput.value = editOutwardSelectedBales.join(', ');
  setEditOutwardBaleOptions((outwardOptionsCache || {}).bales || []);
  const errBox = document.getElementById('editOutwardErrorMsg');
  if (errBox) errBox.style.display = 'none';

  try {
    const res = await fetch('/api/admin/customers', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    const allCustomers = data.success ? (data.data || []) : [];
    // Outward card: sirf Outward Database (Outward Group master) ke customers
    const customers = allCustomers.filter((c) => c.under_master === 'Outward Group');
    const opts = customers.map((c) => ({ value: String(c.id), label: (c.customer_name || '') + ' — ' + c.mobile_number }));
    const sel = customers.find((c) => c.mobile_number === entry.mobile_number || c.customer_name === entry.customer_name);
    setFieldDropdown('editOutwardCustomer', opts, sel ? String(sel.id) : '');
    if (sel) {
      const oq = new URLSearchParams({ customerId: String(sel.id), code: entry.customer_code || '', token: entry.customer_token || '', quality: entry.quality || '' });
      const oRes = await fetch('/api/outward/options?' + oq.toString(), {
        headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
      });
      const oData = await oRes.json();
      setEditOutwardBaleOptions((oData.success && oData.data ? oData.data.bales : []) || []);
    }
  } catch (err) { console.error(err); }
  refreshEditOutwardBaleCount();
  modal.classList.add('open');
}

async function deleteOutward(entry) {
  if (!confirm('Outward "' + entry.outward_no + '" ko delete karna hai?\n\nInward record aur packed bales delete nahi honge — bales wapas Packing Orders me aa jayengi.')) return;
  try {
    const res = await fetch('/api/outward/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') },
      body: JSON.stringify({ id: entry.id })
    });
    const data = await res.json();
    alert(data.message || (data.success ? 'Delete ho gaya.' : 'Delete nahi ho paya.'));
    if (data.success) {
      loadOutwardList();
      loadOutwardPackedOrders();
      loadInwardList();
      loadQuickInward();
    }
  } catch (err) { alert('Server error: ' + err.message); }
}

function initOutwardForm() {
  const form = document.getElementById('outwardForm');
  if (!form) return;
  const cancelBtn = document.getElementById('outwardCancelBtn');

  outwardSelectedBales = [];
  const balesInput = document.getElementById('outwardBalesInput');
  if (balesInput) balesInput.value = '';
  refreshOutwardBaleCount();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errBox = document.getElementById('outwardErrorMsg');
    const resultBox = document.getElementById('outwardResult');
    if (errBox) errBox.style.display = 'none';
    if (resultBox) resultBox.style.display = 'none';

    const customerId = fieldDropdownValue('outwardCustomer');
    const customerCode = fieldDropdownValue('outwardCode');
    const customerToken = fieldDropdownValue('outwardToken');
    const quality = fieldDropdownValue('outwardQuality');
    const baleNumbers = parseOutwardBales();

    if (!customerId || !customerCode || !customerToken || !quality) {
      if (errBox) { errBox.textContent = 'Customer, Code, Token aur Quality zaroori hain.'; errBox.style.display = 'block'; }
      return;
    }
    if (baleNumbers.length < 1 || baleNumbers.length > 30) {
      if (errBox) { errBox.textContent = 'Bale Numbers 1 se 30 ke beech daalein.'; errBox.style.display = 'block'; }
      return;
    }
    try {
      const sourceEl = document.getElementById('outwardSourceInwardId');
      const res = await fetch('/api/outward/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') },
        body: JSON.stringify({ sourceInwardId: sourceEl ? Number(sourceEl.value) : 0,
          customerId: Number(customerId), customerCode, customerToken, quality,
          totalTakha: Number(document.getElementById('outwardTotalTakha').value || 0), baleNumbers,
          transport: fieldDropdownValue('outwardTransport'),
          tempoNumber: fieldDropdownValue('outwardTempo'),
          transportHammal: fieldDropdownValue('outwardHammal')
        })
      });
      const data = await res.json();
      if (data.success) {
        form.reset();
        if (sourceEl) sourceEl.value = '';
        selectedOutwardPackedIndex = -1;
        outwardSelectedBales = [];
        const balesInput = document.getElementById('outwardBalesInput');
        if (balesInput) balesInput.value = '';
        clearFieldDropdown('outwardCustomer', 'Select Customer...');
        clearFieldDropdown('outwardCode', 'Select Code...');
        clearFieldDropdown('outwardToken', 'Select Token...');
        clearFieldDropdown('outwardQuality', 'Select Quality...');
        clearFieldDropdown('outwardTransport', 'Select Transport...');
        clearFieldDropdown('outwardTempo', 'Select Tempo...');
        clearFieldDropdown('outwardHammal', 'Select Hammal...');
        setOutwardBaleOptions([]);
        outwardPerBalesTakha = 0;
        refreshOutwardBaleCount();
        if (resultBox) { resultBox.textContent = data.message || ('Outward ' + data.data.outwardNo + ' save ho gaya.'); resultBox.style.display = 'block'; }
        loadOutwardMeta();
        loadOutwardList();
      } else if (errBox) {
        errBox.textContent = data.message || 'Outward save nahi ho paya.';
        errBox.style.display = 'block';
      }
    } catch (err) {
      if (errBox) { errBox.textContent = 'Server error: ' + err.message; errBox.style.display = 'block'; }
    }
  });
}

function initOutwardEdit() {
  const modal = document.getElementById('editOutwardModal');
  if (!modal) return;
  const closeBtn = document.getElementById('editOutwardCloseBtn');
  const cancelBtn = document.getElementById('editOutwardCancelBtn');
  if (closeBtn) closeBtn.addEventListener('click', closeEditOutwardModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeEditOutwardModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeEditOutwardModal(); });
  initEditOutwardBaleMulti();
  editOutwardSelectedBales = [];
  const editBalesInput = document.getElementById('editOutwardBalesInput');
  if (editBalesInput) editBalesInput.value = '';

  const form = document.getElementById('editOutwardForm');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const errBox = document.getElementById('editOutwardErrorMsg');
      if (errBox) errBox.style.display = 'none';
      const id = parseInt(document.getElementById('editOutwardId').value, 10);
      const customerId = fieldDropdownValue('editOutwardCustomer');
      const customerCode = document.getElementById('editOutwardCode').value.trim();
      const customerToken = document.getElementById('editOutwardToken').value.trim();
      const quality = document.getElementById('editOutwardQuality').value.trim();
      const baleNumbers = editOutwardSelectedBales.slice();
      if (!customerId || !customerCode || !customerToken || !quality || baleNumbers.length < 1) {
        if (errBox) { errBox.textContent = 'Saari required fields bharin.'; errBox.style.display = 'block'; }
        return;
      }
      try {
        const existing = outwardEntryCache.find((x) => x.id === id) || {};
        const res = await fetch('/api/outward/update', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') },
          body: JSON.stringify({ id, customerId: Number(customerId), customerCode, customerToken, quality,
            totalTakha: Number(document.getElementById('editOutwardTakha').value || 0), baleNumbers,
            transport: existing.transport || '', tempoNumber: existing.tempo_number || '',
            transportHammal: existing.transport_hammal || ''
          })
        });
        const data = await res.json();
        if (data.success) { closeEditOutwardModal(); alert(data.message || 'Outward update ho gaya.'); loadOutwardList(); }
        else if (errBox) { errBox.textContent = data.message || 'Update nahi ho paya.'; errBox.style.display = 'block'; }
      } catch (err) { if (errBox) { errBox.textContent = 'Server error: ' + err.message; errBox.style.display = 'block'; } }
    });
  }
}

function initInwardForm() {
  const form = document.getElementById('inwardForm');
  if (!form) return;

  const cancelBtn = document.getElementById('inwardCancelBtn');


  const addBtn = document.getElementById('inwardAddBaleBtn');
  if (addBtn) addBtn.addEventListener('click', () => {
    addBaleBox('inwardBaleRows', '');
    refreshBaleCount();
  });
  setBaleBoxes('inwardBaleRows', []);
  refreshBaleCount();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errBox = document.getElementById('inwardErrorMsg');
    const resultBox = document.getElementById('inwardResult');
    if (errBox) errBox.style.display = 'none';
    if (resultBox) resultBox.style.display = 'none';

    const customerId = fieldDropdownValue('inwardCustomer');
    const customerCode = fieldDropdownValue('inwardCode');
    const customerToken = fieldDropdownValue('inwardToken');
    const quality = fieldDropdownValue('inwardQuality');
    const totalTakha = document.getElementById('inwardTotalTakha').value;
    const baleNumbers = parseBaleNumbers();

    if (!customerId || !customerCode || !customerToken || !quality) {
      if (errBox) { errBox.textContent = 'Customer, Code, Token aur Quality zaroori hain.'; errBox.style.display = 'block'; }
      return;
    }
    if (baleNumbers.length < 1 || baleNumbers.length > 30) {
      if (errBox) { errBox.textContent = 'Bale Numbers 1 se 30 ke beech daalein.'; errBox.style.display = 'block'; }
      return;
    }

    try {
      const res = await fetch('/api/inward/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session')
        },
        body: JSON.stringify({
          customerId: Number(customerId),
          customerCode,
          customerToken,
          quality,
          totalTakha: Number(totalTakha || 0),
          baleNumbers
        })
      });
      const data = await res.json();
      if (data.success) {
        form.reset();
        setBaleBoxes('inwardBaleRows', []);
        clearFieldDropdown('inwardCustomer', 'Select Customer...');
        clearFieldDropdown('inwardCode', 'Select Code...');
        clearFieldDropdown('inwardToken', 'Select Token...');
        clearFieldDropdown('inwardQuality', 'Select Quality...');
        inwardPerBalesTakha = 0;
        refreshBaleCount();
        if (resultBox) {
          resultBox.textContent = data.message || ('Inward ' + data.data.inwardNo + ' save ho gaya.');
          resultBox.style.display = 'block';
        }
        loadInwardMeta();
        loadInwardList();
        loadQuickInward();
      } else if (errBox) {
        errBox.textContent = data.message || 'Inward save nahi ho paya.';
        errBox.style.display = 'block';
      }
    } catch (err) {
      if (errBox) { errBox.textContent = 'Server error: ' + err.message; errBox.style.display = 'block'; }
    }
  });
}

// ===== CUSTOMER EDIT / ALTER =====
async function loadEditCustomerGroups() {
  try {
    const res = await fetch('/api/admin/groups', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    if (!data.success) return;

    const groups = [...(data.data || [])].sort((a, b) =>
      String(a.group_name || '').localeCompare(String(b.group_name || ''), undefined, { sensitivity: 'base' })
    );
    setFieldDropdown('editCustomerUnder', groups.map((g) => ({ value: String(g.id), label: g.group_name })), '');
  } catch (err) {
    console.error('Error loading groups for customer edit:', err);
  }
}

function openEditCustomer(customer) {
  const modal = document.getElementById('editCustomerModal');
  if (!modal) return;

  const idEl = document.getElementById('editCustomerId');
  const nameEl = document.getElementById('editCustomerName');
  const mobileEl = document.getElementById('editCustomerMobile');
  const addressEl = document.getElementById('editCustomerAddress');
  const pwEl = document.getElementById('editCustomerPassword');
  const errBox = document.getElementById('editCustomerErrorMsg');

  if (idEl) idEl.value = String(customer.id);
  if (nameEl) nameEl.value = customer.customer_name || '';
  if (mobileEl) mobileEl.value = customer.mobile_number || '';
  if (addressEl) addressEl.value = customer.address || '';
  if (pwEl) pwEl.value = '';
  if (errBox) errBox.style.display = 'none';

  loadEditCustomerGroups().then(() => {
    if (customer.group_id) setFieldDropdown('editCustomerUnder',
      (fieldDropdownState['editCustomerUnder'] || {}).options || [],
      String(customer.group_id), null);
  });

  modal.classList.add('open');
}

function closeEditCustomerModal() {
  const modal = document.getElementById('editCustomerModal');
  if (modal) modal.classList.remove('open');
}

function initCustomerEdit() {
  const modal = document.getElementById('editCustomerModal');
  if (!modal) return;

  const closeBtn = document.getElementById('editCustomerModalCloseBtn');
  const cancelBtn = document.getElementById('editCustomerCancelBtn');
  if (closeBtn) closeBtn.addEventListener('click', closeEditCustomerModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeEditCustomerModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeEditCustomerModal(); });

  const form = document.getElementById('editCustomerForm');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const errBox = document.getElementById('editCustomerErrorMsg');
      if (errBox) errBox.style.display = 'none';

      const customerId = parseInt(document.getElementById('editCustomerId').value, 10);
      const customerName = document.getElementById('editCustomerName').value.trim();
      const mobileNumber = document.getElementById('editCustomerMobile').value.trim();
      const underGroupId = fieldDropdownValue('editCustomerUnder');
      const password = document.getElementById('editCustomerPassword').value.trim();

      if (!customerName || !/^\d{10}$/.test(mobileNumber) || !underGroupId) {
        if (errBox) {
          errBox.textContent = 'Customer Name, 10-digit mobile aur Under zaroori hain.';
          errBox.style.display = 'block';
        }
        return;
      }

      try {
        const res = await fetch('/api/admin/customers/update', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session')
          },
          body: JSON.stringify({ customerId, customerName, mobileNumber, underGroupId: Number(underGroupId), password,
            address: (document.getElementById('editCustomerAddress') || {}).value || '' })
        });
        const data = await res.json();
        if (data.success) {
          closeEditCustomerModal();
          form.reset();
          clearFieldDropdown('editCustomerUnder', 'Select Group...');
          alert(data.message || 'Customer update ho gaya.');
          loadRegisteredCustomers();
        } else if (errBox) {
          errBox.textContent = data.message || 'Update nahi ho paya.';
          errBox.style.display = 'block';
        }
      } catch (err) {
        if (errBox) { errBox.textContent = 'Server error: ' + err.message; errBox.style.display = 'block'; }
      }
    });
  }
}

// ===== EMPLOYEES REGISTRATION (native Under dropdown, sorted A-Z) =====
async function loadEmployeeUnderOptions() {
  try {
    const res = await fetch('/api/admin/groups', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    if (!data.success) return;

    const groups = [...(data.data || [])].sort((a, b) =>
      String(a.group_name || '').localeCompare(String(b.group_name || ''), undefined, { sensitivity: 'base' })
    );
    setFieldDropdown('employeeUnder', groups.map((g) => ({ value: String(g.id), label: g.group_name })), '');
  } catch (err) {
    console.error('Error loading employee Under options:', err);
  }
}

async function loadRegisteredEmployees() {
  const tbody = document.getElementById('registeredEmployeesBody');
  if (!tbody) return;

  try {
    const res = await fetch('/api/admin/employees', {
      headers: { 'Authorization': `Bearer ${sessionStorage.getItem('packing_orbit_session')}` }
    });
    const data = await res.json();
    if (!data.success) return;

    const rows = data.data || [];
    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="3" style="text-align:center; color:#9ca3af;">Abhi koi employee register nahi hua.</td></tr>';
      return;
    }
    tbody.innerHTML = '';
    rows.forEach((e) => {
      const tr = document.createElement('tr');
      const td1 = document.createElement('td');
      td1.textContent = e.mobile_number;
      const td2 = document.createElement('td');
      td2.textContent = e.under_group || '—';
      const td3 = document.createElement('td');
      const strong = document.createElement('strong');
      strong.textContent = e.pin;
      td3.appendChild(strong);
      tr.appendChild(td1);
      tr.appendChild(td2);
      tr.appendChild(td3);
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error('Error loading employees:', err);
  }
}

function initEmployeeRegistration() {
  const form = document.getElementById('employeeRegisterForm');
  if (!form) return;

  const cancelBtn = document.getElementById('employeeRegisterCancelBtn');


  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const mobile = document.getElementById('employeeMobileInput').value.trim();
    const underGroupId = fieldDropdownValue('employeeUnder');
    const errBox = document.getElementById('employeeRegisterErrorMsg');
    if (errBox) errBox.style.display = 'none';

    if (!/^\d{10}$/.test(mobile)) {
      if (errBox) { errBox.textContent = 'Valid 10-digit Mobile Number daalein.'; errBox.style.display = 'block'; }
      return;
    }
    if (!underGroupId) {
      if (errBox) { errBox.textContent = 'Kripya Under Group select karein.'; errBox.style.display = 'block'; }
      return;
    }

    try {
      const res = await fetch('/api/admin/employees', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${sessionStorage.getItem('packing_orbit_session')}`
        },
        body: JSON.stringify({ mobileNumber: mobile, underGroupId: Number(underGroupId) })
      });
      const data = await res.json();
      if (data.success) {
        form.reset();
        clearFieldDropdown('employeeUnder', 'Select Group...');
        alert(data.message || `Employee registered. PIN: ${data.pin}`);
        loadRegisteredEmployees();
      } else if (errBox) {
        errBox.textContent = data.message || 'Employee register nahi ho paya.';
        errBox.style.display = 'block';
      }
    } catch (err) {
      if (errBox) { errBox.textContent = 'Server error: ' + err.message; errBox.style.display = 'block'; }
    }
  });
}

// Admin-only transport list for Outward
// Login page — Financial Year + Week data fields (loaded from server)
function shortFinancialYear(fy) {
  const parts = String(fy || '').split('-');
  return parts.length > 1 ? `${parts[0]}-${parts[1].slice(-2)}` : String(fy || '');
}

async function loadFinancialContext() {
  const startEl = document.getElementById('loginWeekStart');
  const endEl = document.getElementById('loginWeekEnd');
  try {
    const boot = window.__PACKING_BOOTSTRAP__;
    let ctx = (boot && boot.financial) ? boot.financial : null;
    if (!ctx) {
      const res = await fetch('/api/financial/context');
      const result = await res.json();
      if (!result.success || !result.data) return;
      ctx = result.data;
    }

    const years = (ctx.financialYears || []).map((fy) => ({ value: fy, label: shortFinancialYear(fy) }));
    setFieldDropdown('financialYear', years, ctx.financialYear, (chosen) => {
      selectedFinancialYear = chosen.value;
    });
    selectedFinancialYear = ctx.financialYear;

    if (startEl) startEl.value = ctx.weekStart;
    if (endEl) endEl.value = ctx.weekEnd + (ctx.extensionDays ? ' (+' + ctx.extensionDays + ' days)' : '');
  } catch (err) {
    console.error('Financial context load error:', err);
  }
}

let QUICK_ACCOUNT_OPTIONS = [
  { value: 'admin', label: 'admin — Firm Owner (Main Admin)', group: 'Admin', meta: { role: 'admin', password: 'admin123' } }
];
let refreshLoginRole = null;

async function loadQuickLoginOptions() {
  try {
    const boot = window.__PACKING_BOOTSTRAP__;
    let admins = [], employees = [], customers = [];
    if (boot && boot.admins) {
      admins = boot.admins || [];
      employees = boot.employees || [];
      customers = boot.customers || [];
    } else {
      const [adminsRes, employeesRes, customersRes] = await Promise.all([
        fetch('/api/public/admins'),
        fetch('/api/public/employees'),
        fetch('/api/public/customers')
      ]);
      const adminsData = await adminsRes.json();
      const employeesData = await employeesRes.json();
      const customersData = await customersRes.json();
      admins = adminsData.success ? (adminsData.data || []) : [];
      employees = employeesData.success ? (employeesData.data || []) : [];
      customers = customersData.success ? (customersData.data || []) : [];
    }

    const options = [
      ...admins.map((a) => ({
        value: a.identifier,
        label: (a.full_name || a.identifier) + ' — ' + a.identifier,
        group: 'Admin',
        meta: { role: 'admin', password: a.identifier === 'admin' ? 'admin123' : '' }
      })),
      ...employees.map((e) => ({
        value: e.identifier,
        label: (e.full_name || e.identifier) + ' — ' + e.identifier,
        group: 'Packing Labour' + (e.under_group ? ' · ' + e.under_group : ''),
        meta: { role: 'employee', password: '' }
      })),
      ...customers.map((c) => ({
        value: c.identifier,
        label: (c.full_name || c.identifier) + ' — ' + c.identifier,
        group: 'Customer' + (c.under_group ? ' · ' + c.under_group : ''),
        meta: { role: 'customer', password: '' }
      }))
    ];
    QUICK_ACCOUNT_OPTIONS = options.length ? options : QUICK_ACCOUNT_OPTIONS;
    const activeRole = document.querySelector('.login-role-tab.active');
    if (refreshLoginRole && typeof refreshLoginRole === 'function') {
      refreshLoginRole(activeRole ? activeRole.getAttribute('data-role-tab') : 'admin');
    }
  } catch (err) {
    console.error('Error loading quick login admins:', err);
  }
}

function initLoginRoleTabs() {
  const tabs = document.querySelectorAll('.login-role-tab');
  const quickWrap = document.querySelector('[data-field-dropdown="quickAccount"]');
  const quickGroup = quickWrap ? quickWrap.closest('.form-group') : null;
  const quickInput = quickWrap ? quickWrap.querySelector('.field-dropdown-input') : null;
  const identifier = document.getElementById('mainLoginIdentifier');
  const password = document.getElementById('mainLoginPassword');
  const idLabel = document.getElementById('loginIdentifierLabel');
  const pwLabel = document.getElementById('loginPasswordLabel');
  const note = document.getElementById('loginRoleNote');
  const submitBtn = document.getElementById('mainLoginSubmitBtn');
  const weekEditBtn = document.getElementById('weekEndEditBtn');
  const weekEndInput = document.getElementById('loginWeekEnd');
  const cardTitle = document.getElementById('loginCardTitle');
  const financialFields = document.getElementById('loginFinancialFields');

  const roleTitles = {
    admin: 'Admin Login',
    employee: 'Employees Login',
    customer: 'Customer Login',
    subscriber: 'Subscribers Login'
  };

  const applyLoginRole = (role) => {
    tabs.forEach((t) => t.classList.toggle('active', t.getAttribute('data-role-tab') === role));

    // Quick-login inline list filtered by tab
    const visible = QUICK_ACCOUNT_OPTIONS.filter((o) => o.meta && o.meta.role === role);
    setFieldDropdown('quickAccount', visible, '', (chosen) => {
      if (!identifier || !password) return;
      identifier.value = chosen.value;
      password.value = String(chosen.meta.password || '');
      password.focus();
      const weekEditBtn2 = document.getElementById('weekEndEditBtn');
      const weekEndInput2 = document.getElementById('loginWeekEnd');
      if (weekEditBtn2) weekEditBtn2.style.display = chosen.meta.role === 'admin' ? '' : 'none';
      if (chosen.meta.role !== 'admin' && weekEndInput2) {
        weekEndInput2.disabled = true;
        if (weekEditBtn2) weekEditBtn2.classList.remove('active');
      }
    });
    if (quickInput) {
      quickInput.placeholder = role === 'admin' ? '-- Select Admin --'
        : role === 'employee' ? '-- Select Packing Labour --'
        : role === 'customer' ? '-- Mobile / PIN se login karein --'
        : '-- Select Account --';
    }

    if (identifier) {
      identifier.value = '';
      identifier.placeholder = role === 'customer' ? 'Customer mobile number' : 'Mobile number ya username';
    }
    if (password) {
      password.value = '';
      password.placeholder = role === 'customer' ? 'PIN' : 'Enter password or PIN';
    }
    if (idLabel) idLabel.textContent = role === 'customer' ? 'Customer Mobile Number' : 'Mobile Number or Username';
    if (pwLabel) pwLabel.textContent = role === 'customer' ? 'Login PIN' : 'Password / 4-digit PIN';

    if (note) {
      if (role === 'customer') {
        note.textContent = 'Customer login: admin se diya gaya mobile number aur PIN use karein.';
        note.style.display = 'block';
      } else if (role === 'subscriber') {
        note.textContent = 'Subscriber login abhi available nahi hai.';
        note.style.display = 'block';
      } else {
        note.style.display = 'none';
      }
    }
    if (financialFields) financialFields.style.display = role === 'subscriber' ? 'none' : '';

    if (cardTitle) cardTitle.textContent = roleTitles[role] || 'Sign In';

    if (submitBtn) submitBtn.disabled = role === 'subscriber';

    // Week Ends editable only when Admin is selected
    if (weekEndInput) weekEndInput.disabled = true;
    if (weekEditBtn) {
      weekEditBtn.style.display = role === 'admin' ? '' : 'none';
      weekEditBtn.classList.remove('active');
    }
  };

  refreshLoginRole = applyLoginRole;
  tabs.forEach((tab) => tab.addEventListener('click', () => applyLoginRole(tab.getAttribute('data-role-tab'))));

  // Admin can temporarily unlock Week Ends (festival weeks can be 10-12 days)
  if (weekEditBtn && weekEndInput) {
    weekEditBtn.addEventListener('click', () => {
      const unlock = weekEndInput.disabled;
      weekEndInput.disabled = !unlock;
      weekEditBtn.classList.toggle('active', unlock);
      if (unlock) weekEndInput.focus();
    });
  }

  applyLoginRole('admin');
}

// ===== LOGIN: ACTIVE FIRM / PAID LICENSE SELECTION =====
function initFirmSelection() {
  loadFirmOptions();
}

async function loadFirmOptions() {
  try {
    const boot = window.__PACKING_BOOTSTRAP__;
    let firms = (boot && Array.isArray(boot.firms)) ? boot.firms : null;
    if (!firms) {
      const res = await fetch('/api/firms/active');
      const result = await res.json();
      firms = (result.success && Array.isArray(result.data)) ? result.data : [];
    }

    const options = firms.map((firm) => {
      const typeLabel = firm.license_type === 'owner' ? 'Owner'
        : firm.license_type === 'testing' ? 'Testing' : 'Lifetime';
      return { value: String(firm.id), label: firm.firm_name + ' — ' + typeLabel };
    });
    const firstId = firms.length ? String(firms[0].id) : '';
    setFieldDropdown('firm', options, firstId, (chosen) => {
      selectedFirmId = parseInt(chosen.value, 10) || null;
    });
    selectedFirmId = firms.length ? firms[0].id : null;
  } catch (err) {
    setFieldDropdown('firm', [], '', null);
  }
}

// ===== COMMON QUICK ACCESS CARD SHELL =====
// Future cards (Inward / Packing Orders / Outward) isi builder se banein — ek hi UI.
function buildQuickAccessCard(cfg) {
  const container = document.getElementById('quickAccessCards');
  if (!container) return null;
  const toggleId = cfg.id + 'Toggle';
  const wrapId = cfg.id + 'Wrap';
  const bodyId = cfg.id + 'Body';
  const actionId = cfg.id + 'Action';

  // Card ko remove mat karo — warna refresh par position shift hoti hai
  let card = document.getElementById(cfg.id);
  const isNew = !card;
  if (isNew) {
    card = document.createElement('div');
    card.className = 'info-page-card ledger-create-card quick-card qa-shell compact collapsed';
    card.id = cfg.id;
    card.innerHTML =
      '<div class="qa-card-head">' +
        '<h3 class="qa-card-title"></h3>' +
        '<button type="button" id="' + toggleId + '" class="qa-toggle-btn">OFF</button>' +
      '</div>' +
      '<button type="button" id="' + actionId + '" class="qa-blink-chip qa-action" style="display:none;"></button>' +
      '<p class="info-page-sub" style="display:none;"></p>' +
      '<div id="' + wrapId + '" style="display:none; margin-top:0.6rem;">' +
        '<div class="table-responsive"><table class="data-table"><thead><tr></tr></thead>' +
        '<tbody id="' + bodyId + '"></tbody></table></div>' +
      '</div>';
    container.appendChild(card);
  }
  card._qaConfig = cfg;
  const colorClass = 'qa-color-' + String(cfg.headerColor || 'blue');
  Array.from(card.classList).forEach((c) => { if (c.startsWith('qa-color-')) card.classList.remove(c); });
  card.classList.add(colorClass);

  const head = card.querySelector('.qa-card-head');
  if (head) head.className = 'qa-card-head qa-head-' + String(cfg.headerColor || 'blue');
  const titleEl = card.querySelector('.qa-card-title');
  if (titleEl) titleEl.textContent = cfg.title || 'Quick Access';
  const subEl = card.querySelector('.info-page-sub');
  if (subEl) {
    subEl.textContent = cfg.subtitle || '';
    subEl.style.display = cfg.subtitle ? '' : 'none';
  }
  const action = document.getElementById(actionId);
  if (action) {
    action.textContent = cfg.actionLabel || '';
    action.title = cfg.actionTitle || cfg.actionLabel || '';
    action.style.display = cfg.actionLabel ? '' : 'none';
    action.classList.toggle('blink', !!cfg.pending);
  }

  const hasRowAction = !!cfg.rowAction;
  const thead = card.querySelector('thead tr');
  if (thead) {
    thead.innerHTML = (cfg.columns || []).map((c) => '<th>' + escapeHtml(String(c)) + '</th>').join('')
      + (hasRowAction ? '<th>' + escapeHtml(cfg.rowAction.header || 'Action') + '</th>' : '');
  }

  const toggle = document.getElementById(toggleId);
  const wrap = document.getElementById(wrapId);
  if (isNew) {
    if (toggle && wrap) {
      toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const on = toggle.textContent.trim() === 'OFF';
        toggle.textContent = on ? 'ON' : 'OFF';
        toggle.classList.toggle('on', on);
        wrap.style.display = on ? '' : 'none';
        card.classList.toggle('collapsed', !on);
      });
    }
    if (action) {
      action.addEventListener('click', (e) => {
        e.stopPropagation();
        const c = card._qaConfig || cfg;
        if (typeof c.onAction === 'function') { c.onAction(); return; }
        if (toggle && toggle.textContent.trim() === 'OFF') toggle.click();
        else if (wrap) {
          wrap.style.display = '';
          if (typeof wrap.scrollIntoView === 'function') {
            try { wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
            catch (err) { wrap.scrollIntoView(); }
          }
        }
      });
    }
  }

  const tbody = document.getElementById(bodyId);
  const rows = Array.isArray(cfg.rows) ? cfg.rows : [];
  if (tbody) {
    tbody.innerHTML = '';
    if (!rows.length) {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = Math.max(1, (cfg.columns || []).length) + (hasRowAction ? 1 : 0);
      td.style.textAlign = 'center';
      td.style.color = '#9ca3af';
      td.textContent = cfg.emptyText || 'Koi record nahi.';
      tr.appendChild(td);
      tbody.appendChild(tr);
    } else {
      rows.forEach((row, idx) => {
        const tr = document.createElement('tr');
        (row || []).forEach((v) => {
          const td = document.createElement('td');
          td.textContent = String(v == null || v === '' ? '—' : v);
          tr.appendChild(td);
        });
        if (hasRowAction && (!cfg.rowAction.visible || cfg.rowAction.visible(row, idx))) {
          const actionTd = document.createElement('td');
          const rowBtn = document.createElement('button');
          rowBtn.type = 'button';
          rowBtn.className = 'qa-blink-chip' + (cfg.rowAction.blink ? ' blink' : '');
          rowBtn.textContent = cfg.rowAction.label || 'Action';
          rowBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const c = card._qaConfig || cfg;
            if (c.rowAction && typeof c.rowAction.onClick === 'function') c.rowAction.onClick(row, idx);
          });
          actionTd.appendChild(rowBtn);
          tr.appendChild(actionTd);
        } else if (hasRowAction) {
          tr.appendChild(document.createElement('td'));
        }
        if (typeof cfg.onRowClick === 'function') {
          tr.style.cursor = 'pointer';
          tr.addEventListener('click', () => cfg.onRowClick(row, idx));
        }
        tbody.appendChild(tr);
      });
    }
  }
  return card;
}

function setQuickCardSummary(cardId, text) {
  const el = document.getElementById(cardId + 'Summary');
  if (el) el.textContent = String(text);
}

// Teeno cards ko pehle hi fixed order me banao — async loaders sirf update karenge
function initQuickAccessCards() {
  buildQuickAccessCard({ id: 'quickInwardCard', headerColor: 'green',
    title: 'INWARD - Quick Access', columns: ['Inward No.', 'Customer', 'Quality', 'Total Bales', 'Status', 'Godown'], rows: [], emptyText: 'Koi pending record nahi.' });
  buildQuickAccessCard({ id: 'quickPackingCard', headerColor: 'purple',
    title: 'PACKING ORDERS - Quick Access', columns: ['Inward No.', 'Customer', 'Quality', 'Bales to Pack', 'Total'], rows: [], emptyText: 'Koi packing order nahi.' });
  buildQuickAccessCard({ id: 'quickOutwardCard', headerColor: 'orange',
    title: 'OUTWARD - Quick Access', columns: ['Inward No.', 'Customer', 'Quality', 'Trips', 'Bales', 'Share Count'], rows: [], emptyText: 'Koi outward record nahi.' });
}

async function loadQuickInward() {
  if (!(currentUser && currentUser.role === 'admin')) return;
  try {
    const res = await fetch('/api/inward/list', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    const all = (data.success && Array.isArray(data.data)) ? data.data : [];
    // Sirf confirmation ke liye pending records — poori inward list nahi
    const rows = all.filter((r) => !r.godown_confirmed);
    buildQuickAccessCard({
      id: 'quickInwardCard',
      label: 'Inward',
      headerColor: 'green',
      title: 'INWARD - Quick Access',
      subtitle: '',
      summary: '',
      actionLabel: rows.length ? ('Confirm (' + rows.length + ')') : 'Waiting...',
      actionTitle: rows.length ? (rows.length + ' Confirm pending') : 'Waiting...',
      pending: rows.length > 0,
      columns: ['Inward No.', 'Customer', 'Quality', 'Total Bales', 'Status', 'Godown'],
      rows: rows.map((r) => [r.inward_no, r.customer_name || r.mobile_number, r.quality,
        r.total_bales, r.status || 'In Stock', 'Pending']),
      rowAction: {
        header: 'Action',
        label: 'Confirm',
        blink: rows.length > 0,
        onClick: (row) => {
          const rec = rows.find((r) => r.inward_no === row[0]);
          if (rec) confirmGodown(rec.id);
        }
      },
      emptyText: 'Sab confirmed — nayi inward ka intezaar hai.'
    });
  } catch (err) {
    console.error('Quick inward load error:', err);
  }
}

async function loadQuickPacking() {
  if (!(currentUser && ['admin', 'employee'].includes(currentUser.role))) return;
  try {
    const res = await fetch('/api/packing-orders', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    const all = (data.success && Array.isArray(data.data)) ? data.data : [];
    // Zero bales (sab packed) wale records table se clear — DB safe
    const rows = all.filter((r) => Number(r.pending_count || 0) > 0);
    buildQuickAccessCard({
      id: 'quickPackingCard',
      label: 'Packing Orders',
      headerColor: 'purple',
      title: 'PACKING ORDERS - Quick Access',
      subtitle: '',
      summary: '',
      actionLabel: rows.length ? ('Pack Now (' + rows.length + ')') : 'Waiting...',
      actionTitle: rows.length ? ('Pack Now (' + rows.length + ' pending)') : 'Waiting...',
      pending: rows.length > 0,
      columns: ['Inward No.', 'Customer', 'Quality', 'Bales to Pack', 'Total'],
      rows: rows.map((r) => [r.inward_no, r.customer_name || r.mobile_number, r.quality,
        r.pending_bales, r.pending_count]),
      rowAction: {
        header: 'Action',
        label: 'Pack',
        blink: rows.length > 0,
        onClick: () => switchTab('packingOrders')
      },
      emptyText: 'Sab packed — nayi packing order ka intezaar hai.'
    });
  } catch (err) {
    console.error('Quick packing load error:', err);
  }
}

async function loadQuickOutward() {
  if (!(currentUser && currentUser.role === 'admin')) return;
  try {
    const res = await fetch('/api/outward/packed-orders', {
      headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
    });
    const data = await res.json();
    const all = (data.success && Array.isArray(data.data)) ? data.data : [];
    // Outward ke saare records dikhte hain (share pending ho to hi blink)
    const rows = all;
    const pendingShare = rows.filter((r) => !r.share_count && (r.trips || []).length).length;
    buildQuickAccessCard({
      id: 'quickOutwardCard',
      label: 'Outward',
      headerColor: 'orange',
      title: 'OUTWARD - Quick Access',
      subtitle: '',
      summary: '',
      actionLabel: pendingShare ? ('Share Badge (' + pendingShare + ')') : 'Waiting...',
      actionTitle: pendingShare ? ('Share Badge (' + pendingShare + ' pending)') : 'Waiting...',
      pending: pendingShare > 0,
      columns: ['Inward No.', 'Customer', 'Quality', 'Trips', 'Bales', 'Share Count'],
      rows: rows.map((r) => [r.inward_no, r.customer_name || '-', r.quality,
        (r.trips || []).length, (r.bales || []).map((b) => b.number).join(', '),
        String(r.share_count || 0)]),
      rowAction: {
        header: 'Action',
        label: 'Share',
        blink: pendingShare > 0,
        visible: (row) => {
          const rec = rows.find((r) => r.inward_no === row[0]);
          return !!(rec && (rec.trips || []).length);
        },
        onClick: (row) => {
          const rec = rows.find((r) => r.inward_no === row[0]);
          if (rec) shareOutwardRecord(rec);
        }
      },
      emptyText: 'Koi outward record nahi.'
    });
  } catch (err) {
    console.error('Quick outward load error:', err);
  }
}

// ===== REPORT PDF (A4, fixed margins) =====
let activeReportUrl = '';
let activeReportName = '';
let activeReportBlob = null;

function showReportPdf(blob, fileName) {
  const modal = document.getElementById('reportPdfModal');
  const frame = document.getElementById('reportPdfFrame');
  if (!modal || !frame) return;
  activeReportName = fileName || 'report.pdf';
  activeReportBlob = blob;
  activeReportUrl = URL.createObjectURL(blob);
  frame.src = activeReportUrl;
  modal.classList.add('open');
}

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') }
  });
  return res.json();
}

function pdfBankTable(doc, startY, headers, rows, widths, endY, aligns, headColor) {
  const M = 15;
  const TOP = 9;
  const totalW = widths.reduce((a, b) => a + b, 0);
  let y = startY;

  const drawHead = () => {
    if (headColor) {
      doc.setFillColor(headColor[0], headColor[1], headColor[2]);
      doc.setTextColor(255, 255, 255);
      doc.setDrawColor(headColor[0], headColor[1], headColor[2]);
    } else {
      doc.setTextColor(17, 24, 39);
      doc.setDrawColor(71, 85, 105);
    }
    doc.setLineWidth(0.25);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    if (headColor) doc.rect(M, y, totalW, 7, 'F');
    let x = M;
    headers.forEach((h, idx) => {
      doc.text(String(h), x + widths[idx] / 2, y + 4.75, { maxWidth: widths[idx] - 2, align: 'center' });
      x += widths[idx];
    });
    doc.setDrawColor(55, 65, 81);
    doc.setLineWidth(0.4);
    doc.line(M, y, M + totalW, y);
    doc.line(M, y + 7, M + totalW, y + 7);
    doc.setTextColor(17, 24, 39);
    doc.setFont('helvetica', 'normal');
    y += 9;
  };
  drawHead();

  rows.forEach((row, ri) => {
    const cells = (row || []).map((v, idx) => doc.splitTextToSize(String(v == null || v === '' ? '-' : v), widths[idx] - 3));
    const lines = Math.max.apply(null, cells.map((c) => c.length));
    const h = Math.max(8, lines * 3.4 + 3);
    if (y + h > endY) {
      doc.addPage();
      y = TOP + 4;
      drawHead();
    }
    doc.setFillColor(ri % 2 ? 244 : 255, ri % 2 ? 247 : 255, ri % 2 ? 250 : 255);
    doc.rect(M, y, totalW, h, 'F');
    let x = M;
    cells.forEach((linesArr, idx) => {
      const align = (aligns && aligns[idx]) || 'left';
      const tx = align === 'right' ? x + widths[idx] - 1.5 : x + 1.5;
      doc.setFontSize(7);
      doc.text(linesArr, tx, y + 4.5, { maxWidth: widths[idx] - 3, align });
      x += widths[idx];
    });
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.15);
    doc.line(M, y + h, M + totalW, y + h);
    let cx = M;
    widths.forEach((w) => { doc.line(cx, y, cx, y + h); cx += w; });
    doc.line(cx, y, cx, y + h);
    y += h;
  });
  return y + 6;
}
function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

async function downloadReportPdf(blob, fileName) {
  if (!blob) return false;
  if (window.PackingOrbitNative && typeof window.PackingOrbitNative.savePdfToDownloads === 'function') {
    try {
      const dataUrl = await blobToDataUrl(blob);
      const saved = window.PackingOrbitNative.savePdfToDownloads(dataUrl, fileName || 'statement.pdf');
      if (saved) return true;
    } catch (err) {
      console.warn('Native PDF save failed:', err);
    }
  }
  try {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName || 'statement.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
    return true;
  } catch (err) {
    console.warn('Browser PDF save failed:', err);
    return false;
  }
}

function showStatementDone() {
  alert('Statement download Completed');
}

async function openCompleteStatement() {
  if (!(currentUser && ['admin', 'employee', 'customer'].includes(currentUser.role))) {
    alert('Report access nahi hai.');
    return;
  }
  if (!window.jspdf || !window.jspdf.jsPDF) {
    alert('PDF library load nahi hui.');
    return;
  }
  try {
    let allInward, allOutward, firms, packedRows;
    let statementCustomer = null;
    if (currentUser.role === 'customer') {
      // Customer sirf apna hi statement — bank-style
      const res = await fetchJson('/api/customer/statement');
      if (!res.success) throw new Error(res.message || 'Statement nahi mila.');
      statementCustomer = res.data.customer || null;
      allInward = res.data.inward || [];
      allOutward = res.data.outward || [];
      firms = [res.data.firm || {}];
      packedRows = res.data.trips || [];
    } else {
      const [inwardData, outwardData, firmsData, packedData] = await Promise.all([
        fetchJson('/api/inward/list'),
        fetchJson('/api/outward/list'),
        fetchJson('/api/admin/firms'),
        fetchJson('/api/outward/packed-orders')
      ]);
      allInward = (inwardData.success && inwardData.data) ? inwardData.data : [];
      allOutward = (outwardData.success && outwardData.data) ? outwardData.data : [];
      firms = (firmsData.success && firmsData.data) ? firmsData.data : [];
      packedRows = (packedData.success && packedData.data) ? packedData.data : [];
    }
    const fromEl = document.getElementById('completeFromDate');
    const toEl = document.getElementById('completeToDate');
    const from = fromEl ? fromEl.value : '';
    const to = toEl ? toEl.value : '';
    const isoDate = (s) => {
      const m = String(s || '').match(/^(\d{2})-(\d{2})-(\d{4})/);
      return m ? (m[3] + '-' + m[2] + '-' + m[1]) : '';
    };
    const inRange = (dateStr) => {
      const iso = isoDate(dateStr);
      if (!iso) return true;
      return (!from || iso >= from) && (!to || iso <= to);
    };
    const byDateAsc = (a, b, key) => isoDate(a[key]).localeCompare(isoDate(b[key])) || Number(a.id || 0) - Number(b.id || 0);
    const inward = allInward.filter((r) => inRange(r.inward_at)).sort((a, b) => byDateAsc(a, b, 'inward_at'));
    const outward = allOutward.filter((r) => inRange(r.outward_at)).sort((a, b) => byDateAsc(a, b, 'outward_at'));
    const firm = firms.find((f) => f.id === (currentUser.firmId || 1)) || firms[0] || {};

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
    const M = 15, RIGHT = 195, BOTTOM = 282;
    const TOP = 9;
    let y = TOP;

    // Header — left: brand + firm, right: E-Statement + period + sections
    const headerTop = y;
    doc.setTextColor(156, 163, 175);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    // Dark red brand icon with "PO" initials
    doc.setFillColor(127, 29, 29);
    doc.roundedRect(M, headerTop - 4, 8, 5.5, 1.2, 1.2, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.text('PO', M + 4, headerTop - 0.3, { align: 'center' });
    doc.setTextColor(156, 163, 175);
    doc.setFontSize(8);
    doc.text('PACKING ORBIT', M + 9, headerTop);
    doc.setTextColor(17, 24, 39);
    doc.setFontSize(14);
    doc.text(String(firm.firm_name || currentUser.firmName || '-'), M, headerTop + 8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    const addr = [firm.address, firm.city].filter(Boolean).join(', ') || '-';
    doc.text('Address: ' + addr, M, headerTop + 13);
    doc.text('Mobile: ' + (firm.mobile || '-') + '   GSTIN: ' + (firm.gstin || '-'), M, headerTop + 17);
    let headerBottom = headerTop + 17;
    if (statementCustomer) {
      doc.setFontSize(7);
      headerBottom = headerTop + 21;
      doc.text('Customer Name: ' + (statementCustomer.customer_name || '-'), M, headerBottom);
      headerBottom += 3;
      const addressLines = doc.splitTextToSize('Address: ' + (statementCustomer.address || '-'), 90);
      doc.text(addressLines, M, headerBottom);
      headerBottom += addressLines.length * 3 + 1;
      doc.text('Mobile: ' + (statementCustomer.mobile_number || '-'), M, headerBottom);
      doc.setFontSize(8);
    }

    const fmtPeriod = (v) => {
      if (!v) return 'All';
      const p = String(v).split('-');
      return p.length === 3 ? (p[2] + '-' + p[1] + '-' + p[0]) : String(v);
    };
    const period = (from ? fmtPeriod(from) : 'All') + '  to  ' + (to ? fmtPeriod(to) : 'All');
    doc.setTextColor(17, 24, 39);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text('E-Statement', RIGHT, headerTop + 8, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text('Statement Period: ' + period, RIGHT, headerTop + 13, { align: 'right' });
    doc.text('Inwarded Data | Outwarded Data | Balance', RIGHT, headerTop + 17, { align: 'right' });

    y = headerBottom + 6;
    doc.setDrawColor(6, 95, 70);
    doc.setLineWidth(0.25);
    doc.line(M, y, RIGHT, y);
    y += 5;

    const num = (v) => Number(v || 0);
    const ddmmyyyy = (s) => String(s || '').slice(0, 10) || '-';

    // ---- PART 1 : INWARDED DATA ----
    if (y + 30 > BOTTOM) { doc.addPage(); y = TOP + 4; }
    doc.setTextColor(75, 85, 99);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('Inwarded Data', M, y);
    doc.setTextColor(17, 24, 39);
    y += 1.5;
    const inHeaders = ['Inward Date', 'Inward No.', 'Customer Name', 'Customer Code', 'Customer Token', 'Quality', 'Bale Numbers'];
    const inWidths = [20, 26, 26, 22, 24, 34, 28];
    const inRows = inward.map((r) => [ddmmyyyy(r.inward_at), r.inward_no,
      r.customer_name || r.mobile_number || '-', r.customer_code || '-', r.customer_token || '-',
      r.quality || '-', String(r.bale_numbers || '-')]);
    y = pdfBankTable(doc, y, inHeaders, inRows, inWidths, BOTTOM,
      ['left', 'left', 'left', 'left', 'left', 'left', 'left'], [6, 95, 70]);

    // ---- PART 2 : OUTWARDED DATA ----
    if (y + 30 > BOTTOM) { doc.addPage(); y = TOP + 4; }
    doc.setTextColor(75, 85, 99);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('Outwarded Data', M, y);
    doc.setTextColor(17, 24, 39);
    y += 1.5;
    const tripByNo = {};
    const flatTrips = [];
    packedRows.forEach((pr) => {
      if (Array.isArray(pr.trips)) pr.trips.forEach((t) => flatTrips.push(t));
      else flatTrips.push(pr);
    });
    flatTrips.forEach((trip, idx) => {
      tripByNo[trip.outward_no] = 'Trip ' + (idx + 1) + ' (' + ddmmyyyy(trip.outward_at) + '): ' + (trip.bale_numbers || '-');
    });
    const outHeaders = ['Outward Date', 'Outward No.', 'Customer Name', 'Transport', 'Trips (bales delivered)'];
    const outWidths = [22, 28, 30, 34, 66];
    const outRows = outward.map((r) => [ddmmyyyy(r.outward_at), r.outward_no,
      r.customer_name || '-', r.transport || '-',
      tripByNo[r.outward_no] || ('Bales: ' + String(r.bale_numbers || '-'))]);
    y = pdfBankTable(doc, y, outHeaders, outRows, outWidths, BOTTOM,
      ['left', 'left', 'left', 'left', 'left'], [153, 27, 27]);

    // ---- BALANCE (0.75 line spacing) ----
    if (y + 26 > BOTTOM) { doc.addPage(); y = TOP + 4; }
    doc.setTextColor(75, 85, 99);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('BALANCE', M, y);
    y += 5;

    const totalInBales = inward.reduce((a, r) => a + num(r.total_bales), 0);
    const totalOutBales = outward.reduce((a, r) => a + num(r.total_bales), 0);
    // Opening = closing balance of the date before the selected period
    const openingIn = allInward.filter((r) => from && isoDate(r.inward_at) < from).reduce((a, r) => a + num(r.total_bales), 0);
    const openingOut = allOutward.filter((r) => from && isoDate(r.outward_at) < from).reduce((a, r) => a + num(r.total_bales), 0);
    const openingBales = openingIn - openingOut;
    const balanceBales = openingBales + totalInBales - totalOutBales;

    const balanceLine = (label, value, bold, lineAfter) => {
      doc.setFont('helvetica', bold ? 'bold' : 'normal');
      doc.setFontSize(9);
      doc.setTextColor(17, 24, 39);
      doc.text(label, M, y);
      doc.text(String(value), M + 75, y, { align: 'right' });
      if (lineAfter) {
        doc.setDrawColor(100, 116, 139);
        doc.setLineWidth(0.3);
        doc.line(M + 55, y + 3, M + 75, y + 3);
      }
      y += lineAfter ? 7 : 4.5;
    };
    balanceLine('Opening Balance Bales:', openingBales, false, false);
    balanceLine('Total Inwarded Bales:', totalInBales, false, false);
    balanceLine('Total Outwarded Bales:', totalOutBales, false, true);
    balanceLine('Closing/Balance Bales:', balanceBales, true, false);
    y += 4;
    // Page numbers
    const pages = doc.getNumberOfPages();
    for (let pg = 1; pg <= pages; pg++) {
      doc.setPage(pg);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.text('Page ' + pg + ' / ' + pages, 105, 288, { align: 'center' });
    }

    const d = new Date();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = String(d.getFullYear());
    const firmSlug = String(firm.firm_name || currentUser.firmName || 'hanspackingfirm')
      .toLowerCase().replace(/[^a-z0-9]/g, '') || 'hanspackingfirm';
    const fileName = 'e-statment-' + firmSlug + '-' + mm + yyyy + '.pdf';
    const blob = doc.output('blob');
    const saved = await downloadReportPdf(blob, fileName);
    const msg = document.getElementById('completeStatementMsg');
    if (msg) {
      msg.textContent = saved
        ? ('Statement download Completed — ' + inward.length + ' inward, ' + outward.length + ' outward records.')
        : 'PDF save nahi ho paya — dobara try karein.';
      msg.style.display = 'block';
    }
    showStatementDone(saved
      ? (fileName + '\nMobile Downloads folder me save ho gayi.')
      : 'PDF save nahi ho paya. Dobara try karein.');
  } catch (err) {
    console.error('Complete statement error:', err);
    alert('Report nahi ban paya: ' + err.message);
  }
}

function initAppUI() {
  const safe = (fn) => { try { fn(); } catch (err) { console.error('Init error:', fn && fn.name, err); } };

  // Login page pehle — baaki cards me koi error ho to bhi login theek rahe
  safe(initFieldDropdowns);
  safe(initFirmSelection);
  safe(initLoginRoleTabs);
  safe(loadQuickLoginOptions);
  safe(loadFinancialContext);

  safe(applyPricingConfig);
  safe(initSystemInfo);
  safe(initNavigation);
  safe(initSidebarDrawer);
  safe(initMandatoryAuthGate);
  safe(initAdminFeatures);
  safe(initAdminRegistration);
  safe(initGroupCreate);
  safe(initGroupEdit);
  safe(initCustomerRegistration);
  safe(initCustomerEdit);
  safe(initEmployeeRegistration);
  safe(initNewLedgerForm);
  safe(initLedgerEdit);
  safe(initDeleteLedger);
  safe(initInwardForm);
  safe(initOutwardBaleMulti);
  safe(initEditOutwardBaleMulti);
  safe(initOutwardForm);
  safe(initOutwardEdit);
  safe(initInwardEdit);
  safe(initDeleteGroup);
  safe(initQuickAccessCards);
  safe(loadQuickInward);
  safe(loadQuickPacking);
  safe(loadQuickOutward);
  safe(installCardBackButtons);
  safe(wireBackButtons);

  const reportClose = document.getElementById('reportPdfCloseBtn');
  if (reportClose) reportClose.addEventListener('click', () => {
    const modal = document.getElementById('reportPdfModal');
    const frame = document.getElementById('reportPdfFrame');
    if (frame) frame.src = '';
    if (modal) modal.classList.remove('open');
  });
  const reportDownload = document.getElementById('reportPdfDownloadBtn');
  const generateStatement = document.getElementById('completeStatementGenerateBtn');
  if (generateStatement) generateStatement.addEventListener('click', () => openCompleteStatement());

  if (reportDownload) reportDownload.addEventListener('click', async () => {
    if (!activeReportBlob || !activeReportUrl) return;
    if (window.PackingOrbitNative && typeof window.PackingOrbitNative.savePdfToDownloads === 'function') {
      try {
        const dataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(activeReportBlob);
        });
        const saved = window.PackingOrbitNative.savePdfToDownloads(dataUrl, activeReportName);
        alert(saved ? ('PDF Mobile Downloads folder me save ho gayi: ' + activeReportName) : 'PDF save nahi ho paya.');
        if (saved) return;
      } catch (err) {
        console.warn('Native PDF save failed:', err);
      }
    }
    const a = document.createElement('a');
    a.href = activeReportUrl;
    a.download = activeReportName || 'report.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
  });

  const cloudUrlInput = document.getElementById('cloudServerUrl');
  if (cloudUrlInput) {
    try {
      let current = '';
      if (window.PackingOrbitNative && typeof window.PackingOrbitNative.getServerUrl === 'function') {
        current = window.PackingOrbitNative.getServerUrl() || '';
      }
      cloudUrlInput.value = current || localStorage.getItem('packing_orbit_server_url') || '';
    } catch (err) { /* ignore */ }
  }
  const cloudSave = document.getElementById('cloudServerSaveBtn');
  if (cloudSave) cloudSave.addEventListener('click', () => {
    const url = (document.getElementById('cloudServerUrl') || {}).value || '';
    const clean = url.trim().replace(/\/$/, '');
    try { localStorage.setItem('packing_orbit_server_url', clean); } catch (err) { /* ignore */ }
    if (window.PackingOrbitNative && typeof window.PackingOrbitNative.setServerUrl === 'function') {
      window.PackingOrbitNative.setServerUrl(clean);
      return;
    }
    location.reload();
  });

  const quickBtn = document.getElementById('dashboardQuickAccessBtn');
  if (quickBtn) quickBtn.addEventListener('click', () => {
    const cards = document.getElementById('quickAccessCards');
    if (cards) cards.style.display = cards.style.display === 'none' ? '' : 'none';
  });

}

let serverBooting = false;
async function bootPackingOrbit() {
  if (serverBooting) return;
  serverBooting = true;
  const overlay = document.getElementById('serverBootOverlay');
  const msg = document.getElementById('serverBootMsg');
  const retry = document.getElementById('serverBootRetry');
  const openTermux = document.getElementById('serverBootOpenTermux');
  if (overlay) overlay.style.display = 'flex';
  if (msg) msg.textContent = 'Server start ho raha hai...';
  if (retry) retry.style.display = 'none';
  if (openTermux) openTermux.style.display = 'none';

  // APK me Retry ke saath server start karne ki koshish bhi karein
  try {
    if (window.PackingOrbitNative && typeof window.PackingOrbitNative.startServer === 'function') {
      window.PackingOrbitNative.startServer();
    }
  } catch (err) { console.warn('Native server start failed:', err); }

  let ready = false;
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch('/api/info', { cache: 'no-store' });
      if (res.ok) { ready = true; break; }
    } catch (err) { /* server abhi start ho raha hai */ }
    await new Promise((resolve) => setTimeout(resolve, 400));
  }
  serverBooting = false;

  if (!ready) {
    if (msg) msg.textContent = 'Local server nahi mila. Cloud server URL daal kar Connect karein (ya Termux me local server start karein).';
    if (retry) retry.style.display = 'inline-block';
    if (openTermux) openTermux.style.display = 'inline-block';
    const cloudBox = document.getElementById('serverBootCloud');
    const bootUrl = document.getElementById('bootServerUrl');
    if (cloudBox) cloudBox.style.display = '';
    if (bootUrl) {
      let saved = '';
      try { saved = localStorage.getItem('packing_orbit_server_url') || ''; } catch (err) { /* ignore */ }
      if (!saved && window.PackingOrbitNative && typeof window.PackingOrbitNative.getServerUrl === 'function') {
        saved = window.PackingOrbitNative.getServerUrl() || '';
      }
      bootUrl.value = saved;
      const connect = document.getElementById('bootConnectBtn');
      if (connect) connect.onclick = () => {
        const clean = String(bootUrl.value || '').trim().replace(/\/$/, '');
        try { localStorage.setItem('packing_orbit_server_url', clean); } catch (err) { /* ignore */ }
        if (window.PackingOrbitNative && typeof window.PackingOrbitNative.setServerUrl === 'function') {
          window.PackingOrbitNative.setServerUrl(clean);
          return;
        }
        location.reload();
      };
    }
    return;
  }
  try {
    const bootRes = await fetch('/api/bootstrap', { cache: 'no-store' });
    const bootJson = await bootRes.json();
    if (bootJson.success) window.__PACKING_BOOTSTRAP__ = bootJson.data;
  } catch (err) { console.warn('Bootstrap preload skipped:', err.message); }
  if (overlay) overlay.style.display = 'none';
  initAppUI();
}

document.addEventListener('DOMContentLoaded', () => {
  // Termux Settings se wapas aate hi (focus/visibility) retry — sirf tab jab boot screen dikhe
  const resumeBootCheck = function () {
    const overlay = document.getElementById('serverBootOverlay');
    if (overlay && overlay.style.display === 'flex') bootPackingOrbit();
  };
  window.onPackingOrbitResume = resumeBootCheck;
  window.addEventListener('focus', resumeBootCheck);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) resumeBootCheck();
  });
  const retry = document.getElementById('serverBootRetry');
  if (retry) retry.addEventListener('click', () => bootPackingOrbit());
  const openTermux = document.getElementById('serverBootOpenTermux');
  if (openTermux) openTermux.addEventListener('click', () => {
    try {
      if (window.PackingOrbitNative && typeof window.PackingOrbitNative.openTermux === 'function') {
        window.PackingOrbitNative.openTermux();
      }
    } catch (err) { console.warn('Termux open failed:', err); }
  });
  bootPackingOrbit();
});

// 1. Fetch system information from backend API
async function initSystemInfo() {
  try {
    const boot = window.__PACKING_BOOTSTRAP__;
    let data = null;
    if (boot && boot.info) data = boot.info;
    else {
      const res = await fetch('/api/info');
      if (!res.ok) throw new Error('API network response error');
      const result = await res.json();
      data = (result.success && result.data) ? result.data : null;
    }
    if (data) {
      if (data.app_name) {
        document.getElementById('appName').textContent = data.app_name;
        const footerName = document.getElementById('brandFooterName');
        if (footerName) footerName.textContent = data.app_name;
        const firmBrand = document.getElementById('firmBrandName');
        if (firmBrand) firmBrand.textContent = data.app_name;
        const loginBrand = document.getElementById('loginBrandName');
        if (loginBrand) loginBrand.textContent = data.app_name;
        firmBrandCache = data.app_name;
      }
      if (data.tagline) document.getElementById('appTagline').textContent = data.tagline;
      if (data.version) document.getElementById('systemVersion').textContent = data.version;
    }
  } catch (error) {
    console.warn('Backend API connection notice:', error.message);
    const statusLabel = document.getElementById('systemStatus');
    if (statusLabel) {
      statusLabel.textContent = 'Offline';
      statusLabel.style.color = '#ef4444';
    }
  }
}

// 2. Load Nav Menus dynamically
async function initNavigation() {
  try {
    const boot = window.__PACKING_BOOTSTRAP__;
    if (boot && Array.isArray(boot.menus)) {
      renderNavMenus(boot.menus);
      return;
    }
    const res = await fetch('/api/menus');
    if (!res.ok) throw new Error('Failed to load navigation menus');

    const result = await res.json();
    if (result.success && Array.isArray(result.data)) {
      renderNavMenus(result.data);
    }
  } catch (err) {
    console.error('Menu load error:', err);
  }
}

function renderNavMenus(menus) {
  const navList = document.getElementById('navList');
  if (!navList) return;

  navList.innerHTML = '';

  menus.forEach((menu, index) => {
    const li = document.createElement('li');
    li.className = `nav-item ${index === 0 ? 'active' : ''}`;
    li.setAttribute('data-menu', menu.key_name);

    li.innerHTML = `
      <a href="#${menu.key_name}" class="nav-link">
        <span class="nav-icon">
          <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
            <rect x="3" y="3" width="7" height="7"></rect>
            <rect x="14" y="3" width="7" height="7"></rect>
            <rect x="14" y="14" width="7" height="7"></rect>
            <rect x="3" y="14" width="7" height="7"></rect>
          </svg>
        </span>
        <span class="nav-label">${menu.label}</span>
      </a>
    `;

    li.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
      li.classList.add('active');

      const currentView = document.getElementById('currentViewName');
      if (currentView) currentView.textContent = menu.label;

      switchTab('home');
    });

    navList.appendChild(li);
  });

  // Download + Contacts merged into "Support & Help" (added after other menus)

  // Admin-only sidebar entry (never rendered for employees/customers/guests)
  syncAdminNavItem();
  // Admin-only Ledger placeholder
  syncLedgerNavItem();
  syncOpsNavItems();
  syncReportsNavItem();
  syncSupportNavItem();
}

// Reports — between Transactions and Admin Control Panel
function syncReportsNavItem() {
  const navList = document.getElementById('navList');
  if (!navList) return;
  const canAccess = !!(currentUser && ['admin', 'employee', 'customer'].includes(currentUser.role));
  const existing = navList.querySelector('.nav-item[data-menu="reports"]');
  if (!canAccess) { if (existing) existing.remove(); return; }
  if (existing) return;

  const isCustomer = currentUser.role === 'customer';
  const statementSubs = isCustomer
    ? '<li class="nav-subitem" data-sub-menu="completeStatement"><a href="#completeStatement" class="nav-link"><span class="nav-label">E-Statement</span></a></li>'
    : '<li class="nav-subitem" data-sub-menu="completeStatement"><a href="#completeStatement" class="nav-link"><span class="nav-label">Complete Statement</span></a></li>' +
      '<li class="nav-subitem" data-sub-menu="customerStatement"><a href="#customerStatement" class="nav-link"><span class="nav-label">Customer\'s Statement</span></a></li>';

  const li = document.createElement('li');
  li.className = 'nav-item ledger-parent';
  li.setAttribute('data-menu', 'reports');
  li.innerHTML = `
    <a href="#reports" class="nav-link">
      <span class="nav-icon">
        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
          <path d="M3 3v18h18"></path><path d="M7 15l4-4 3 3 5-6"></path>
        </svg>
      </span>
      <span class="nav-label">Reports</span>
      <svg class="ledger-chevron" viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none">
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </a>
    <ul class="nav-sublist">
      ${statementSubs}
    </ul>
  `;

  const parentLink = li.querySelector('.nav-link');
  if (parentLink) parentLink.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation();
    li.classList.toggle('expanded');
    document.querySelectorAll('.nav-item').forEach((el) => el.classList.remove('active'));
    li.classList.add('active');
  });
  li.querySelectorAll('.nav-subitem').forEach((sub) => {
    sub.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      document.querySelectorAll('.nav-item, .nav-subitem').forEach((el) => el.classList.remove('active'));
      li.classList.add('active');
      sub.classList.add('active');
      switchTab(sub.getAttribute('data-sub-menu'));
    });
  });

  const adminLi = navList.querySelector('.nav-item[data-menu="admin-control"]');
  const supportLi = navList.querySelector('.nav-item[data-menu="support"]');
  if (adminLi) navList.insertBefore(li, adminLi);
  else if (supportLi) navList.insertBefore(li, supportLi);
  else navList.appendChild(li);
}

// Support & Help — directly above Admin Control Panel
function syncSupportNavItem() {
  const navList = document.getElementById('navList');
  if (!navList) return;
  if (navList.querySelector('.nav-item[data-menu="support"]')) return;

  const li = document.createElement('li');
  li.className = 'nav-item';
  li.setAttribute('data-menu', 'support');
  li.innerHTML = `
    <a href="#support" class="nav-link">
      <span class="nav-icon">
        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
          <line x1="12" y1="17" x2="12.01" y2="17"></line>
        </svg>
      </span>
      <span class="nav-label">Support &amp; Help</span>
    </a>
  `;
  li.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.nav-item').forEach((el) => el.classList.remove('active'));
    li.classList.add('active');
    switchTab('contacts');
  });

  const adminLi = navList.querySelector('.nav-item[data-menu="admin-control"]');
  if (adminLi) navList.insertBefore(li, adminLi);
  else navList.appendChild(li);
}

// Ledger and all its future sub-menus are ADMIN ONLY
function syncLedgerNavItem() {
  const navList = document.getElementById('navList');
  if (!navList) return;

  const existing = navList.querySelector('.nav-item[data-menu="ledger"]');
  const isAdmin = !!(currentUser && currentUser.role === 'admin');

  if (!isAdmin) {
    if (existing) existing.remove();
    return;
  }
  if (existing) return;

  const ledgerLi = document.createElement('li');
  ledgerLi.className = 'nav-item ledger-parent';
  ledgerLi.setAttribute('data-menu', 'ledger');
  ledgerLi.innerHTML = `
    <a href="#ledger" class="nav-link">
      <span class="nav-icon">
        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
          <line x1="9" y1="7" x2="16" y2="7"></line>
          <line x1="9" y1="11" x2="16" y2="11"></line>
        </svg>
      </span>
      <span class="nav-label">Ledger</span>
      <svg class="ledger-chevron" viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none">
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </a>
    <ul class="nav-sublist">
      <li class="nav-subitem" data-sub-menu="create">
        <a href="#create" class="nav-link">
          <span class="nav-label">Create</span>
        </a>
      </li>
      <li class="nav-subitem" data-sub-menu="ledgerEdit">
        <a href="#ledger-edit" class="nav-link">
          <span class="nav-label">Edit / Alter</span>
            </a>
      </li>
      <li class="nav-subitem" data-sub-menu="ledgerDelete">
        <a href="#ledger-delete" class="nav-link">
          <span class="nav-label">Delete</span>
            </a>
      </li>
    </ul>
  `;
  ledgerLi.addEventListener('click', (e) => {
    if (e.target.closest('.nav-subitem')) return;
    e.preventDefault();
    e.stopPropagation();
    // Only expand/collapse — never switchTab here (it would close the sidebar)
    ledgerLi.classList.toggle('expanded');
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    ledgerLi.classList.add('active');
  });

  ledgerLi.querySelectorAll('.nav-subitem').forEach((sub) => {
    sub.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      document.querySelectorAll('.nav-item, .nav-subitem').forEach(el => el.classList.remove('active'));
      ledgerLi.classList.add('active');
      sub.classList.add('active');
      switchTab(sub.getAttribute('data-sub-menu'));
    });
  });

  // Order: Dashboard → Download → Contacts → Ledger → Inward → Outward → Admin Control Panel
  const ledgerAnchor = navList.querySelector('.nav-item[data-menu="contacts"]')
    || navList.querySelector('.nav-item[data-menu="download"]')
    || navList.querySelector('.nav-item');
  if (ledgerAnchor) ledgerAnchor.after(ledgerLi);
  else navList.appendChild(ledgerLi);
}

// Transactions — parent menu with Inward / Outward sub-menus (Admin + Employee only)
function syncOpsNavItems() {
  const navList = document.getElementById('navList');
  if (!navList) return;

  const canAccess = !!(currentUser && ['admin', 'employee'].includes(currentUser.role));
  const existing = navList.querySelector('.nav-item[data-menu="transactions"]');
  if (!canAccess) {
    if (existing) existing.remove();
    return;
  }
  if (existing) return;

  const li = document.createElement('li');
  li.className = 'nav-item ledger-parent';
  li.setAttribute('data-menu', 'transactions');
  li.innerHTML = `
    <a href="#transactions" class="nav-link">
      <span class="nav-icon">
        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
          <polyline points="16 3 21 3 21 8"></polyline>
          <line x1="4" y1="20" x2="21" y2="3"></line>
          <polyline points="21 16 21 21 16 21"></polyline>
          <line x1="15" y1="15" x2="21" y2="21"></line>
          <line x1="4" y1="4" x2="9" y2="9"></line>
        </svg>
      </span>
      <span class="nav-label">Transactions</span>
      <svg class="ledger-chevron" viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none">
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </a>
    <ul class="nav-sublist">
      <li class="nav-subitem" data-sub-menu="inward">
        <a href="#inward" class="nav-link"><span class="nav-label">Inward</span></a>
      </li>
      <li class="nav-subitem" data-sub-menu="outward">
        <a href="#outward" class="nav-link"><span class="nav-label">Outward</span></a>
      </li>
      <li class="nav-subitem" data-sub-menu="packingOrders">
        <a href="#packingOrders" class="nav-link"><span class="nav-label">Packing Orders</span></a>
      </li>
    </ul>
  `;

  // Parent click toggles the sub-menu
  const parentLink = li.querySelector('.nav-link');
  if (parentLink) {
    parentLink.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      li.classList.toggle('expanded');
      document.querySelectorAll('.nav-item').forEach((el) => el.classList.remove('active'));
      li.classList.add('active');
    });
  }

  // Sub-items open their pages
  li.querySelectorAll('.nav-subitem').forEach((sub) => {
    sub.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      document.querySelectorAll('.nav-item, .nav-subitem').forEach((el) => el.classList.remove('active'));
      li.classList.add('active');
      sub.classList.add('active');
      switchTab(sub.getAttribute('data-sub-menu'));
    });
  });

  // Place just before Support & Help / Admin Control Panel
  const supportLi = navList.querySelector('.nav-item[data-menu="support"]');
  const adminLi = navList.querySelector('.nav-item[data-menu="admin-control"]');
  if (supportLi) navList.insertBefore(li, supportLi);
  else if (adminLi) navList.insertBefore(li, adminLi);
  else navList.appendChild(li);
}

// Add or remove the Admin Control Panel item in the left sidebar based on role
function syncAdminNavItem() {
  const navList = document.getElementById('navList');
  if (!navList) return;

  const existing = navList.querySelector('.nav-item[data-menu="admin-control"]');
  const isAdmin = !!(currentUser && currentUser.role === 'admin');

  if (!isAdmin) {
    if (existing) existing.remove();
    return;
  }
  if (existing) return;

  const adminLi = document.createElement('li');
  adminLi.className = 'nav-item';
  adminLi.setAttribute('data-menu', 'admin-control');
  adminLi.innerHTML = `
    <a href="#admin-control" class="nav-link">
      <span class="nav-icon">
        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c0 .66.39 1.26 1 1.51H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
        </svg>
      </span>
      <span class="nav-label">Admin Control Panel</span>
      <svg class="ledger-chevron" viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none">
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </a>
    <ul class="nav-sublist">
      <li class="nav-subitem" data-sub-menu="defaultMasters">
        <a href="#default-masters" class="nav-link">
          <span class="nav-label">Default Masters</span>
        </a>
      </li>
      <li class="nav-subitem" data-sub-menu="adminRegistration">
        <a href="#admin-registration" class="nav-link">
          <span class="nav-label">Admin Registration</span>
        </a>
      </li>
      <li class="nav-subitem" data-sub-menu="createGroup">
        <a href="#create-group" class="nav-link">
          <span class="nav-label">Create Group</span>
        </a>
      </li>
      <li class="nav-subitem" data-sub-menu="customerRegistration">
        <a href="#customer-registration" class="nav-link">
          <span class="nav-label">Customer Registration</span>
        </a>
      </li>
      <li class="nav-subitem" data-sub-menu="employeeRegistration">
        <a href="#employee-registration" class="nav-link">
          <span class="nav-label">Employees Registration</span>
        </a>
      </li>
      <li class="nav-subitem" data-sub-menu="deleteGroup">
        <a href="#delete-group" class="nav-link">
          <span class="nav-label">Delete (Only By Admin)</span>
        </a>
      </li>
    </ul>
  `;
  adminLi.classList.add('ledger-parent');
  adminLi.addEventListener('click', (e) => {
    if (e.target.closest('.nav-subitem')) return;
    e.preventDefault();
    e.stopPropagation();
    adminLi.classList.toggle('expanded');
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    adminLi.classList.add('active');
  });

  adminLi.querySelectorAll('.nav-subitem').forEach((sub) => {
    sub.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      document.querySelectorAll('.nav-item, .nav-subitem').forEach(el => el.classList.remove('active'));
      adminLi.classList.add('active');
      sub.classList.add('active');
      const subMenu = sub.getAttribute('data-sub-menu');
      const currentView = document.getElementById('currentViewName');
      if (subMenu === 'defaultMasters') {
        if (currentView) currentView.textContent = 'Default Masters';
        openDefaultMastersCard();
      } else if (subMenu === 'adminRegistration') {
        if (currentView) currentView.textContent = 'Admin Registration';
        openAdminRegistrationCard();
      } else if (subMenu === 'customerRegistration') {
        if (currentView) currentView.textContent = 'Customer Registration';
        openCustomerRegistrationCard();
      } else if (subMenu === 'employeeRegistration') {
        if (currentView) currentView.textContent = 'Employees Registration';
        openEmployeeRegistrationCard();
      } else if (subMenu === 'deleteGroup') {
        if (currentView) currentView.textContent = 'Delete (Only By Admin)';
        openDeleteGroupCard();
      } else {
        if (currentView) currentView.textContent = 'Create Group';
        openCreateGroupCard();
      }
    });
  });
  navList.appendChild(adminLi);
}

// 3. Mobile Sidebar Drawer Handlers
function initSidebarDrawer() {
  const toggleBtn = document.getElementById('menuToggleBtn');
  const closeBtn = document.getElementById('sidebarCloseBtn');
  const backdrop = document.getElementById('sidebarBackdrop');

  if (toggleBtn) toggleBtn.addEventListener('click', () => {
    // Only open if user is logged in
    if (!currentUser) {
      alert('Kripya pehle account login kijiye!');
      return;
    }
    openSidebar();
  });
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  if (backdrop) backdrop.addEventListener('click', closeSidebar);

  // Tap/click ANYWHERE outside the sidebar (right-side empty area) closes it
  document.addEventListener('pointerdown', (e) => {
    const sidebarEl = document.getElementById('sidebar');
    if (!sidebarEl || !sidebarEl.classList.contains('open')) return;
    if (sidebarEl.contains(e.target)) return;
    if (e.target.closest && e.target.closest('#menuToggleBtn')) return;
    closeSidebar();
  }, true);
}

function openSidebar() {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  if (sidebar) sidebar.classList.add('open');
  if (backdrop) backdrop.classList.add('active');
}

function closeSidebar() {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  if (sidebar) sidebar.classList.remove('open');
  if (backdrop) backdrop.classList.remove('active');
}

// 4. MANDATORY LOGIN GATE (App start hamesha login screen se hoga)
async function initMandatoryAuthGate() {
  const form = document.getElementById('mainLoginForm');

  // Handle Login submission
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const identifier = document.getElementById('mainLoginIdentifier').value;
      const password = document.getElementById('mainLoginPassword').value;
      const errorMsg = document.getElementById('mainLoginErrorMsg');
      const submitBtn = document.getElementById('mainLoginSubmitBtn');

      errorMsg.style.display = 'none';

      if (!selectedFirmId) {
        errorMsg.textContent = 'Kripya pehle firm select karein.';
        errorMsg.style.display = 'block';
        return;
      }

      submitBtn.disabled = true;
      submitBtn.querySelector('span').textContent = 'Verifying credentials...';

      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            identifier,
            password,
            firmId: selectedFirmId,
            financialYear: selectedFinancialYear,
            weekStart: document.getElementById('loginWeekStart').value,
            weekEnd: document.getElementById('loginWeekEnd').value
          })
        });

        const data = await res.json();

        if (data.success && data.token) {
          sessionStorage.setItem('packing_orbit_session', data.token);
          sessionStorage.setItem('packing_orbit_financial_year', selectedFinancialYear || '');
          sessionStorage.setItem('packing_orbit_week_start', document.getElementById('loginWeekStart').value);
          sessionStorage.setItem('packing_orbit_week_end', document.getElementById('loginWeekEnd').value);
          currentUser = data.user;
          renderAppUI(currentUser);
        } else {
          errorMsg.textContent = data.message || 'Login failed';
          errorMsg.style.display = 'block';
        }
      } catch (err) {
        errorMsg.textContent = 'Server error: ' + err.message;
        errorMsg.style.display = 'block';
      } finally {
        submitBtn.disabled = false;
        submitBtn.querySelector('span').textContent = 'Login to Account';
      }
    });
  }

  // Handle Logout (delegated from header pill so it survives re-render)
  const authHeaderContainerLogout = document.getElementById('authHeaderContainer');
  if (authHeaderContainerLogout) {
    authHeaderContainerLogout.addEventListener('click', async (e) => {
      const logoutBtn = e.target.closest('#logoutBtn');
      if (!logoutBtn) return;
      const token = sessionStorage.getItem('packing_orbit_session');
      if (token) {
        try {
          await fetch('/api/auth/logout', {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}` }
          });
        } catch (e) {
          console.warn('Logout API err:', e);
        }
      }
      sessionStorage.removeItem('packing_orbit_session');
      currentUser = null;
      renderAppUI(null);
      loadFirmOptions();
    });
  }

  // Silent session restore — refresh par logout na ho
  const savedSession = sessionStorage.getItem('packing_orbit_session');
  if (savedSession) {
    try {
      const res = await fetch('/api/auth/me', {
        headers: { 'Authorization': `Bearer ${savedSession}` }
      });
      const result = await res.json();
      if (result.authenticated && result.user) {
        currentUser = {
          id: result.user.id,
          identifier: result.user.identifier,
          fullName: result.user.fullName,
          role: result.user.role,
          partyName: result.user.partyName,
          loginTimeIST: result.user.loginTimeIST,
          firmId: result.user.firmId || null,
          firmName: result.user.firmName || null,
          licenseType: result.user.licenseType || null
        };
        sessionStorage.setItem('packing_orbit_session', savedSession);
        renderAppUI(currentUser);
        loadFirmOptions();
        return;
      }
    } catch (err) {
      console.warn('Session restore failed:', err);
    }
  }

  // Clear previous persistent logins so every app launch starts at Login Screen
  sessionStorage.removeItem('packing_orbit_session');
  renderAppUI(null);
}

// ===== LEDGER > CREATE — searchable firm-customer dropdown + form =====
function renderLedgerCustomerOptions(query) {
  const list = document.getElementById('ledgerCustomerList');
  if (!list) return;
  const q = String(query || '').toLowerCase();
  const matches = ledgerCustomers.filter((c) => {
    const label = `${c.identifier} ${c.party_name || c.full_name}`.toLowerCase();
    return label.includes(q);
  });

  if (!matches.length) {
    list.innerHTML = '<div class="select-option disabled">Koi customer nahi mila.</div>';
    return;
  }

  list.innerHTML = '';
  matches.forEach((c) => {
    const option = document.createElement('div');
    option.className = 'select-option';
    option.setAttribute('data-customer-id', c.id);
    option.setAttribute('data-mobile', c.identifier);
    option.setAttribute('data-party', c.party_name || c.full_name);
    option.textContent = `${c.identifier} — ${c.party_name || c.full_name}`;
    list.appendChild(option);
  });
}

async function loadLedgerCustomers() {
  const token = sessionStorage.getItem('packing_orbit_session');
  const placeholder = document.getElementById('ledgerCustomerPlaceholder');
  if (!token) return;
  const firmId = (currentUser && currentUser.firmId) ? currentUser.firmId : null;
  const query = firmId ? `?firmId=${encodeURIComponent(firmId)}` : '';

  try {
    const res = await fetch(`/api/admin/customers${query}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const result = await res.json();
    ledgerCustomers = (result.success && Array.isArray(result.data)) ? result.data : [];
    if (placeholder) placeholder.textContent = ledgerCustomers.length ? 'Customer select karein...' : 'Koi registered customer nahi';
    renderLedgerCustomerOptions(document.getElementById('ledgerCustomerSearch')?.value || '');
    renderEditCustomerOptions(document.getElementById('editLedgerCustomerSearch')?.value || '');
  } catch (err) {
    console.error('Ledger customer load error:', err);
  }
}

// ===== LEDGER > EDIT / ALTER + DELETE =====
async function loadLedgerEntries() {
  const token = sessionStorage.getItem('packing_orbit_session');
  if (!token) return;
  const firmId = (currentUser && currentUser.firmId) ? currentUser.firmId : null;
  const query = firmId ? `?firmId=${encodeURIComponent(firmId)}` : '';

  try {
    const res = await fetch(`/api/admin/ledger${query}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const result = await res.json();
    ledgerEntries = (result.success && Array.isArray(result.data)) ? result.data : [];
    renderLedgerTables();
  } catch (err) {
    console.error('Ledger entries load error:', err);
  }
}

function renderLedgerTables() {
  const build = (action) => {
    if (!ledgerEntries.length) {
      return '<p style="color:#9ca3af; text-align:center;">Is firm ki koi ledger entry nahi.</p>';
    }
    let html = '<table class="data-table"><thead><tr>' +
      '<th>Customer</th><th>Code</th><th>Token</th><th>Type</th><th>Quality</th><th>Takha / Bales</th><th>Records</th><th>Action</th>' +
      '</tr></thead><tbody>';
    ledgerEntries.forEach((e) => {
      const count = e.record_count || 0;
      html += `<tr>
        <td>${escapeHtml(e.mobile)}<br><span style="font-size:0.68rem; color:#9ca3af;">${escapeHtml(e.party_name)}</span></td>
        <td>${escapeHtml(e.customer_code)}</td>
        <td>${escapeHtml(e.token)}</td>
        <td>${escapeHtml(e.type)}</td>
        <td>${escapeHtml(e.quality)}</td>
        <td>${escapeHtml(e.takha_bales)}</td>
        <td>${count > 0 ? `<strong style="color:#fbbf24;">${count}</strong>` : '<span style="color:#9ca3af;">0</span>'}</td>
        <td>${action === 'edit'
          ? `<button class="btn-action-reinstate" onclick="openLedgerEdit(${e.id})">Edit</button>
             <button class="btn-action-reinstate" onclick="addLedgerRecord(${e.id})">+ Record</button>
             ${count > 0 ? `<button class="btn-action-reinstate" onclick="manageLedgerRecords(${e.id})">Records (${count})</button>` : ''}`
          : (count > 0
            ? `<span style="font-size:0.65rem; color:#f87171;">Records hain — delete blocked</span>`
            : `<button class="btn-action-remove" onclick="deleteLedgerEntry(${e.id})">Delete</button>`)}</td>
      </tr>`;
    });
    return html + '</tbody></table>';
  };

  const editList = document.getElementById('ledgerEditList');
  const deleteList = document.getElementById('ledgerDeleteList');
  if (editList) editList.innerHTML = build('edit');
  if (deleteList) deleteList.innerHTML = build('delete');
}

function renderEditCustomerOptions(query) {
  const list = document.getElementById('editLedgerCustomerList');
  if (!list) return;
  const q = String(query || '').toLowerCase();
  const matches = ledgerCustomers.filter((c) =>
    `${c.identifier} ${c.party_name || c.full_name}`.toLowerCase().includes(q)
  );
  if (!matches.length) {
    list.innerHTML = '<div class="select-option disabled">Koi customer nahi mila.</div>';
    return;
  }
  list.innerHTML = '';
  matches.forEach((c) => {
    const option = document.createElement('div');
    option.className = 'select-option';
    option.setAttribute('data-customer-id', c.id);
    option.textContent = `${c.identifier} — ${c.party_name || c.full_name}`;
    list.appendChild(option);
  });
}

function initLedgerEditDelete() {
  const selectWrap = document.getElementById('editLedgerCustomerSelect');
  const trigger = document.getElementById('editLedgerCustomerTrigger');
  const options = document.getElementById('editLedgerCustomerOptions');
  const search = document.getElementById('editLedgerCustomerSearch');
  const placeholder = document.getElementById('editLedgerCustomerPlaceholder');
  const form = document.getElementById('ledgerEditForm');
  const errBox = document.getElementById('editLedgerErrorMsg');
  const wrap = document.getElementById('ledgerEditFormWrap');
  const cancelBtn = document.getElementById('editLedgerCancelBtn');

  if (selectWrap && trigger && options && search && placeholder) {
    const close = () => { options.classList.remove('open'); trigger.classList.remove('open'); };
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !options.classList.contains('open');
      options.classList.toggle('open', willOpen);
      trigger.classList.toggle('open', willOpen);
      if (willOpen) { search.value = ''; renderEditCustomerOptions(''); search.focus(); }
    });
    search.addEventListener('input', () => renderEditCustomerOptions(search.value.trim()));
    options.addEventListener('click', (e) => {
      const option = e.target.closest('.select-option');
      if (!option || option.classList.contains('disabled')) return;
      const id = parseInt(option.getAttribute('data-customer-id'), 10);
      const customer = ledgerCustomers.find((c) => c.id === id);
      selectedEditCustomer = customer || null;
      placeholder.textContent = option.textContent;
      placeholder.classList.remove('select-placeholder');
      close();
    });
    document.addEventListener('click', (e) => { if (!selectWrap.contains(e.target)) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }

  if (cancelBtn && wrap) cancelBtn.addEventListener('click', () => { wrap.style.display = 'none'; });

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (errBox) errBox.style.display = 'none';
      if (!selectedEditCustomer) {
        if (errBox) { errBox.textContent = 'Customer select karein.'; errBox.style.display = 'block'; }
        return;
      }
      const payload = {
        id: document.getElementById('editLedgerId').value,
        firmId: (currentUser && currentUser.firmId) ? currentUser.firmId : null,
        customerId: selectedEditCustomer.id,
        customerCode: document.getElementById('editLedgerCustomerCode').value.trim(),
        token: document.getElementById('editLedgerToken').value.trim(),
        type: document.getElementById('editLedgerType').value,
        quality: document.getElementById('editLedgerQuality').value.trim(),
        takhaBales: document.getElementById('editLedgerTakhaBales').value
      };
      const token = sessionStorage.getItem('packing_orbit_session');
      try {
        const res = await fetch('/api/admin/ledger/update', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (data.success) {
          if (wrap) wrap.style.display = 'none';
          alert(data.message || 'Ledger entry update ho gayi!');
          loadLedgerEntries();
        } else if (errBox) {
          errBox.textContent = data.message || 'Update nahi ho paya.';
          errBox.style.display = 'block';
        }
      } catch (err) {
        if (errBox) { errBox.textContent = 'Server error: ' + err.message; errBox.style.display = 'block'; }
      }
    });
  }
}

window.openLedgerEdit = function(id) {
  const entry = ledgerEntries.find((e) => e.id === id);
  const wrap = document.getElementById('ledgerEditFormWrap');
  if (!entry || !wrap) return;

  document.getElementById('editLedgerId').value = entry.id;
  document.getElementById('editLedgerCustomerCode').value = entry.customer_code || '';
  document.getElementById('editLedgerToken').value = entry.token || '';
  document.getElementById('editLedgerType').value = entry.type || '';
  document.getElementById('editLedgerQuality').value = entry.quality || '';
  document.getElementById('editLedgerTakhaBales').value = entry.takha_bales || '';

  const customer = ledgerCustomers.find((c) => c.id === entry.customer_id);
  selectedEditCustomer = customer || {
    id: entry.customer_id,
    identifier: entry.mobile,
    party_name: entry.party_name
  };
  const placeholder = document.getElementById('editLedgerCustomerPlaceholder');
  if (placeholder) {
    placeholder.textContent = `${entry.mobile} — ${entry.party_name}`;
    placeholder.classList.remove('select-placeholder');
  }
  const errBox = document.getElementById('editLedgerErrorMsg');
  if (errBox) errBox.style.display = 'none';

  wrap.style.display = 'block';
  wrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
};

window.deleteLedgerEntry = async function(id) {
  const entry = ledgerEntries.find((e) => e.id === id);
  if (entry && (entry.record_count || 0) > 0) {
    alert(`Yeh ledger delete nahi ho sakta — iske andar ${entry.record_count} record(s) hain. Pehle records hatayein.`);
    return;
  }
  if (!confirm('Kya ye ledger entry delete karni hai? Ye wapas nahi aayegi.')) return;
  const token = sessionStorage.getItem('packing_orbit_session');
  const firmId = (currentUser && currentUser.firmId) ? currentUser.firmId : null;
  try {
    const res = await fetch('/api/admin/ledger/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ id, firmId })
    });
    const data = await res.json();
    alert(data.message || (data.success ? 'Entry delete ho gayi!' : 'Delete nahi ho paya.'));
    if (data.success) loadLedgerEntries();
  } catch (err) {
    alert('Server error: ' + err.message);
  }
};

window.addLedgerRecord = async function(id) {
  const note = prompt('Is ledger ke under record ka detail (optional):');
  if (note === null) return;
  const token = sessionStorage.getItem('packing_orbit_session');
  const firmId = (currentUser && currentUser.firmId) ? currentUser.firmId : null;
  try {
    const res = await fetch('/api/admin/ledger/records', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ ledgerId: id, firmId, note })
    });
    const data = await res.json();
    alert(data.message || (data.success ? 'Record add ho gaya!' : 'Record add nahi ho paya.'));
    if (data.success) loadLedgerEntries();
  } catch (err) {
    alert('Server error: ' + err.message);
  }
};

window.manageLedgerRecords = async function(id) {
  const token = sessionStorage.getItem('packing_orbit_session');
  const firmId = (currentUser && currentUser.firmId) ? currentUser.firmId : null;
  try {
    const res = await fetch(`/api/admin/ledger/records?ledgerId=${id}&firmId=${firmId}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    if (!data.success || !data.data.length) { alert('Is ledger ke under koi record nahi.'); return; }
    const lines = data.data.map((r) => `ID ${r.id}: ${r.note || '(no note)'}`).join('\n');
    const input = prompt(`Is ledger ke records:\n${lines}\n\nDelete karne ka record ID (blank = cancel):`);
    if (!input || !input.trim()) return;
    const del = await fetch('/api/admin/ledger/records/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ id: parseInt(input.trim(), 10), firmId })
    });
    const result = await del.json();
    alert(result.message || 'Record delete nahi ho paya.');
    if (result.success) loadLedgerEntries();
  } catch (err) {
    alert('Server error: ' + err.message);
  }
};

// ===== INWARD ENTRY — searchable dropdowns powered by Ledger Create data =====
let inwardCustomers = [];
let inwardRows = [];
let inwardEntryCache = [];
const inwardSelection = { customer: null, code: null, token: null, type: null, quality: null, takhaPerBale: 0 };
let inwardCustomerCtrl = null;
let inwardCodeCtrl = null;

function makeInwardDropdown(key, onSelect) {
  const wrap = document.getElementById(`inward${key}Select`);
  const trigger = document.getElementById(`inward${key}Trigger`);
  const options = document.getElementById(`inward${key}Options`);
  const search = document.getElementById(`inward${key}Search`);
  const list = document.getElementById(`inward${key}List`);
  const placeholder = document.getElementById(`inward${key}Placeholder`);
  if (!wrap || !trigger || !options || !search || !list || !placeholder) return null;

  let values = [];
  let selected = null;

  const close = () => {
    options.classList.remove('open');
    trigger.classList.remove('open');
    wrap.style.zIndex = '';
  };

  const render = (q) => {
    const query = String(q || '').toLowerCase();
    const matches = values.filter((v) => String(v).toLowerCase().includes(query));
    if (!matches.length) {
      list.innerHTML = '<div class="select-option disabled">Koi option nahi mila.</div>';
      return;
    }
    list.innerHTML = '';
    matches.forEach((v) => {
      const option = document.createElement('div');
      option.className = 'select-option';
      option.setAttribute('data-inward-value', v);
      option.textContent = v;
      list.appendChild(option);
    });
  };

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = !options.classList.contains('open');
    options.classList.toggle('open', willOpen);
    trigger.classList.toggle('open', willOpen);
    // Active dropdown must sit above sibling fields so options are clickable
    wrap.style.zIndex = willOpen ? '1000' : '';
    if (willOpen) { search.value = ''; render(''); search.focus(); }
  });
  search.addEventListener('input', () => render(search.value.trim()));
  options.addEventListener('click', (e) => {
    const option = e.target.closest('.select-option');
    if (!option || option.classList.contains('disabled')) return;
    e.stopPropagation();
    selected = option.getAttribute('data-inward-value');
    placeholder.textContent = selected;
    placeholder.classList.remove('select-placeholder');
    close();
    if (typeof onSelect === 'function') onSelect(selected);
  });
  document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  return {
    setValues(arr, hint) {
      values = arr || [];
      selected = null;
      placeholder.textContent = hint || 'Select karein...';
      placeholder.classList.add('select-placeholder');
      render('');
    },
    clear(hint) {
      values = [];
      selected = null;
      placeholder.textContent = hint || 'Select karein...';
      placeholder.classList.add('select-placeholder');
      list.innerHTML = '';
      close();
    },
    get value() { return selected; }
  };
}



async function loadInwardCustomers() {
  const token = sessionStorage.getItem('packing_orbit_session');
  if (!token) return;
  const firmId = (currentUser && currentUser.firmId) ? currentUser.firmId : null;
  try {
    const res = await fetch(`/api/inward/customers?firmId=${encodeURIComponent(firmId || '')}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const result = await res.json();
    inwardCustomers = (result.success && Array.isArray(result.data)) ? result.data : [];
    const values = inwardCustomers.map((c) => `${c.mobile} — ${c.partyName}`);
    if (inwardCustomerCtrl) {
      inwardCustomerCtrl.setValues(values, values.length ? 'Customer select karein...' : 'Koi registered customer nahi');
    }
  } catch (err) {
    console.error('Inward customer load error:', err);
  }
}

async function loadInwardOptions(customerId) {
  const token = sessionStorage.getItem('packing_orbit_session');
  const firmId = (currentUser && currentUser.firmId) ? currentUser.firmId : null;
  try {
    const res = await fetch(`/api/inward/options?firmId=${encodeURIComponent(firmId || '')}&customerId=${encodeURIComponent(customerId)}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const result = await res.json();
    inwardRows = (result.success && result.data && Array.isArray(result.data.rows)) ? result.data.rows : [];
    const codes = [...new Set(inwardRows.map((r) => r.customer_code).filter(Boolean))];
    if (inwardCodeCtrl) {
      inwardCodeCtrl.setValues(codes, codes.length ? 'Code select karein' : 'Is customer ke ledger entry nahi');
    }
  } catch (err) {
    console.error('Inward options load error:', err);
  }
}



function crc32(bytes) {
  let c = ~0;
  for (let i = 0; i < bytes.length; i++) {
    c ^= bytes[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (0xEDB88320 & -(c & 1));
    }
  }
  return (~c) >>> 0;
}

// Inject pHYs chunk so the PNG carries 300 DPI metadata
async function pngWithDpi(blob, dpi) {
  try {
    const src = new Uint8Array(await blob.arrayBuffer());
    if (src.length < 40 || src[0] !== 137 || src[1] !== 80) return blob;
    const ppm = Math.round(dpi / 0.0254);
    const data = new Uint8Array(9);
    data[0] = (ppm >>> 24) & 255; data[1] = (ppm >>> 16) & 255;
    data[2] = (ppm >>> 8) & 255;  data[3] = ppm & 255;
    data[4] = data[0]; data[5] = data[1]; data[6] = data[2]; data[7] = data[3];
    data[8] = 1;
    const type = [112, 72, 89, 115]; // pHYs
    const crcInput = new Uint8Array(type.length + data.length);
    crcInput.set(type, 0);
    crcInput.set(data, type.length);
    const crc = crc32(crcInput);
    const chunk = new Uint8Array(21);
    chunk[0] = 0; chunk[1] = 0; chunk[2] = 0; chunk[3] = 9;
    chunk.set(type, 4);
    chunk.set(data, 8);
    chunk[17] = (crc >>> 24) & 255; chunk[18] = (crc >>> 16) & 255;
    chunk[19] = (crc >>> 8) & 255;  chunk[20] = crc & 255;
    const insertAt = 8 + 25; // signature + IHDR chunk
    const out = new Uint8Array(src.length + chunk.length);
    out.set(src.slice(0, insertAt), 0);
    out.set(chunk, insertAt);
    out.set(src.slice(insertAt), insertAt + chunk.length);
    return new Blob([out], { type: 'image/png' });
  } catch (err) {
    console.warn('DPI metadata skip:', err);
    return blob;
  }
}

function drawCircularText(ctx, text, cx, cy, radius, startAngle, font, color) {
  ctx.save();
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const chars = text.split('');
  const step = (Math.PI * 1.25) / Math.max(chars.length - 1, 1);
  chars.forEach((ch, i) => {
    const a = startAngle + i * step;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  });
  ctx.restore();
}

function badgeBales(e) {
  if (Array.isArray(e.bales) && e.bales.length) return e.bales.map(String);
  return String(e.bale_numbers || '').split(/[\n,]+/).map((s) => s.trim()).filter(Boolean);
}

function buildInwardBadgeCanvas(e) {
  e = Object.assign({}, e, {
    party_name: e.party_name || e.customer_name || '-',
    mobile: e.mobile || e.mobile_number || '-',
    token: e.token || e.customer_token || '-',
    bales: badgeBales(e)
  });
  const canvas = document.createElement('canvas');
  canvas.width = 638;
  canvas.height = 1011;
  const ctx = canvas.getContext('2d');

  // Rounded-corner card — everything below is clipped to this shape
  const radius = 28;
  ctx.clearRect(0, 0, 638, 1011);
  ctx.beginPath();
  ctx.moveTo(radius, 0);
  ctx.arcTo(638, 0, 638, 1011, radius);
  ctx.arcTo(638, 1011, 0, 1011, radius);
  ctx.arcTo(0, 1011, 0, 0, radius);
  ctx.arcTo(0, 0, 638, 0, radius);
  ctx.closePath();
  ctx.save();
  ctx.clip();

  // White background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 638, 1011);

  const put = (text, x, y, font, color, maxWidth) => {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.fillText(text == null || text === '' ? '—' : String(text), x, y, maxWidth || 560);
  };

  const firmName = (currentUser && currentUser.firmName) ? currentUser.firmName : '—';

  // Watermark — licensed firm name (faint, diagonal)
  ctx.save();
  ctx.translate(319, 560);
  ctx.rotate(-Math.PI / 6);
  ctx.font = 'bold 58px Arial';
  ctx.fillStyle = 'rgba(6, 95, 70, 0.06)';
  ctx.textAlign = 'center';
  ctx.fillText(firmName, 0, 0, 700);
  ctx.restore();

  // Header band with white brand text
  ctx.fillStyle = '#065f46';
  ctx.fillRect(0, 0, 638, 240);
  put('PACKING ORBIT', 32, 58, 'bold 30px Arial', '#ffffff');
  put('Original Brand - License Protected', 32, 80, '15px Arial', '#d1fae5');
  // QR — unique for this record, top-right inside header
  try {
    if (typeof qrcode === 'function') {
      const qrData = [
        'PACKING ORBIT', firmName,
        `Inward: ${e.inward_no || '-'}`,
        `Date: ${e.inward_at || '-'}`,
        `Customer: ${e.party_name || '-'} (${e.mobile || '-'})`,
        `Code: ${e.customer_code || '-'} | Token: ${e.token || '-'}`,
        `Bales: ${e.bales.join(', ')}`,
        `Total Takha: ${e.total_takha != null ? e.total_takha : '-'}`
      ].join('\n');
      const qr = qrcode(0, 'M');
      qr.addData(qrData);
      qr.make();
      const modules = qr.getModuleCount();
      const boxX = 414, boxY = 20, boxSize = 200, quiet = 3;
      const cell = boxSize / (modules + quiet * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(boxX, boxY, boxSize, boxSize);
      ctx.fillStyle = '#000000';
      for (let r = 0; r < modules; r++) {
        for (let c = 0; c < modules; c++) {
          if (qr.isDark(r, c)) {
            ctx.fillRect(boxX + (c + quiet) * cell, boxY + (r + quiet) * cell, cell + 0.6, cell + 0.6);
          }
        }
      }
    }
  } catch (err) {
    console.error('QR generate error:', err);
  }

  // Headings after the header
  ctx.textAlign = 'center';
  put(firmName, 319, 270, 'bold 32px Arial', '#111827', 560);
  put('INWARD ENTRY', 319, 312, 'bold 25px Arial', '#047857');
  ctx.textAlign = 'left';

  ctx.strokeStyle = '#e5e7eb';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 330, 590, 600);

  // Compact rows — minimal line spacing
  const compactRows = [
    ['Inward No', e.inward_no],
    ['Date & Time', e.inward_at],
    ['Customer', e.party_name],
    ['Mobile', e.mobile],
    ['Customer Code', e.customer_code],
    ['Token', e.token],
    ['Quality', `${e.type === 'Roti' ? 'Roto' : (e.type || '')} ${e.quality || ''}`.trim()]
  ];

  let y = 368;
  compactRows.forEach(([label, value]) => {
    put(label, 44, y, '19px Arial', '#4b5563');
    put(value, 240, y, 'bold 22px Arial', '#111827', 360);
    y += 34;
  });

  // Bale Numbers — split into two clear, larger lines using the free space below
  const bales = e.bales.map(String);
  put('Bale Numbers', 44, 640, '19px Arial', '#4b5563');

  // Hollow rectangle boxes for each bale number (no comma separator)
  const boxW = bales.length <= 10 ? 56 : 46;
  const boxH = 34;
  const gap = 8;
  const cols = Math.max(1, Math.floor((360 + gap) / (boxW + gap)));
  const lines = Math.min(3, Math.max(1, Math.ceil(bales.length / cols)));
  bales.forEach((num, i) => {
    const line = Math.floor(i / cols);
    const col = i % cols;
    const x = 240 + col * (boxW + gap);
    const yc = 632 + line * 36;
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, yc - boxH / 2, boxW, boxH);
    ctx.textAlign = 'center';
    put(num, x + boxW / 2, yc + 6, 'bold 18px Arial', '#111827', boxW - 4);
    ctx.textAlign = 'left';
  });
  if (!bales.length) put('—', 240, 640, 'bold 26px Arial', '#111827');

  const balesBottom = 632 + (lines - 1) * 36 + 17;
  const balesPatchY = balesBottom + 18;
  const totalPatchY = Math.min(balesPatchY + 66, 780);

  // Total Bales — light cyan patch (just above Total Takha)
  ctx.fillStyle = '#cffafe';
  ctx.fillRect(40, balesPatchY, 558, 58);
  put('Total Bales', 44, balesPatchY + 38, '20px Arial', '#4b5563');
  ctx.textAlign = 'right';
  const totalBalesCount = e.total_bales != null && e.total_bales !== '' ? e.total_bales : bales.length;
  put(totalBalesCount, 590, balesPatchY + 38, 'bold 30px Arial', '#0e7490', 200);
  ctx.textAlign = 'left';

  // Total Takha — light green patch
  ctx.fillStyle = '#d1fae5';
  ctx.fillRect(40, totalPatchY, 558, 58);
  put('Total Takha', 44, totalPatchY + 38, '20px Arial', '#4b5563');
  ctx.textAlign = 'right';
  put(e.total_takha != null ? e.total_takha : '—', 590, totalPatchY + 38, 'bold 30px Arial', '#065f46', 200);
  ctx.textAlign = 'left';

  const sepY = Math.min(totalPatchY + 72, 905);
  ctx.fillStyle = '#e5e7eb';
  ctx.fillRect(24, sepY, 590, 1);

  // Digital signature + Authorised Signatory placeholder (bottom right)
  // Signatory stamping — tucked into the bottom-right corner of the outer box
  const rightEdge = 606;             // 8px inside box right edge (614)
  const signHeadingY = 918;          // 12px above box bottom (930)
  const signImgH = 52;
  const signImgY = signHeadingY - 64;

  // Terms & Conditions placeholder — fills the blank left of the signatory block
  const terms = [
    'Terms & Conditions',
    '1. Material must be received in good condition.',
    '2. Report shortage within 24 hours.',
    '3. Quality / rate as per ledger entry.',
    '4. Computer-generated inward record.',
    '5. Dispatch to transport within 24 hrs of inward.',
    '6. Goods risk ceases at our godown only.',
    '7. >10 days late dispatch - godown charge applicable.'
  ];
  ctx.textAlign = 'left';
  terms.forEach((line, i) => {
    ctx.font = i === 0 ? 'bold 10px Arial' : '9px Arial';
    ctx.fillStyle = i === 0 ? '#374151' : '#6b7280';
    ctx.fillText(line, 44, signImgY - 12 + i * 12, 350);
  });

  ctx.textAlign = 'right';
  put(`${firmName} [Admin1]`, rightEdge, signImgY - 8, '13px Arial', '#4b5563');
  ctx.textAlign = 'left';

  if (signatureImage && signatureImage.complete && signatureImage.naturalWidth > 0) {
    ctx.drawImage(signatureImage, rightEdge - 100, signImgY, 100, signImgH);
  } else {
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(rightEdge - 100, signImgY + signImgH / 2);
    ctx.lineTo(rightEdge, signImgY + signImgH / 2);
    ctx.stroke();
  }

  // Ink-pad RECTANGLE stamp — between Terms & Conditions and Authorised Signatory
  ctx.save();
  const ink = 'rgba(185, 28, 28, 0.85)';
  const bx = 404, by = signImgY + 4, bw = 84, bh = 56; // lower border raised
  // Pivot at the RIGHT edge — rotate like a hand-stamped impression
  ctx.translate(bx + bw, by + bh / 2);
  ctx.rotate(16 * Math.PI / 180);
  ctx.translate(-(bx + bw), -(by + bh / 2));

  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(bx, by, bw, bh);
  ctx.lineWidth = 1;
  ctx.strokeRect(bx + 4, by + 4, bw - 8, bh - 8);

  // Fine ink-spread speckles around the stamp
  ctx.fillStyle = 'rgba(185, 28, 28, 0.35)';
  for (let i = 0; i < 46; i++) {
    const a = (i * 2.399) % (Math.PI * 2);
    const r = 6 + ((i * 17) % 46);
    const px = bx + bw / 2 + Math.cos(a) * r;
    const py = by + bh / 2 + Math.sin(a) * r * 0.7;
    ctx.fillRect(px, py, i % 5 === 0 ? 1.6 : 1, i % 5 === 0 ? 1.6 : 1);
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = ink;
  ctx.font = 'bold 8px Arial';
  ctx.fillText('PACKING ORBIT', bx + bw / 2, by + 15, bw - 10);
  ctx.font = '8px Arial';
  ctx.fillText(firmName, bx + bw / 2, by + 27, bw - 10);
  ctx.font = 'bold 8px Arial';
  ctx.fillText('OFFICIAL SEAL', bx + bw / 2, by + 38, bw - 10);
  ctx.font = 'bold 12px Arial';
  ctx.fillText('VERIFIED', bx + bw / 2, by + 51, bw - 10);
  ctx.textAlign = 'left';
  ctx.restore();

  ctx.textAlign = 'right';
  put('Authorised Signatory', rightEdge, signHeadingY, '13px Arial', '#6b7280');
  ctx.textAlign = 'left';

  // Brand footer — compact dark green patch with white text
  const footerH = 34;
  const footerY = 1011 - footerH;
  ctx.fillStyle = '#065f46';
  ctx.fillRect(0, footerY, 638, footerH);
  ctx.textAlign = 'center';
  put('Original Brand - License Protected', 319, footerY + 22, '13px Arial', '#ffffff', 620);
  ctx.textAlign = 'left';

  ctx.restore();
  return canvas;
}


function buildOutwardBadgeCanvas(e) {
  e = Object.assign({}, e, {
    party_name: e.party_name || e.customer_name || '-',
    mobile: e.mobile || e.mobile_number || '-',
    token: e.token || e.customer_token || '-',
    bales: badgeBales(e)
  });
  const trips = Array.isArray(e.trips) && e.trips.length ? e.trips : null;
  const canvas = document.createElement('canvas');
  canvas.width = 638;
  canvas.height = 1011;
  const ctx = canvas.getContext('2d');

  const radius = 28;
  ctx.clearRect(0, 0, 638, 1011);
  ctx.beginPath();
  ctx.moveTo(radius, 0);
  ctx.arcTo(638, 0, 638, 1011, radius);
  ctx.arcTo(638, 1011, 0, 1011, radius);
  ctx.arcTo(0, 1011, 0, 0, radius);
  ctx.arcTo(0, 0, 638, 0, radius);
  ctx.closePath();
  ctx.save();
  ctx.clip();

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 638, 1011);

  const put = (text, x, y, font, color, maxWidth) => {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.fillText(text == null || text === '' ? '—' : String(text), x, y, maxWidth || 560);
  };

  const firmName = (currentUser && currentUser.firmName) ? currentUser.firmName : '—';

  // Watermark — red tint for outward
  ctx.save();
  ctx.translate(319, 560);
  ctx.rotate(-Math.PI / 6);
  ctx.font = 'bold 58px Arial';
  ctx.fillStyle = 'rgba(127, 29, 29, 0.06)';
  ctx.textAlign = 'center';
  ctx.fillText(firmName, 0, 0, 700);
  ctx.restore();

  // RED header band
  ctx.fillStyle = '#7f1d1d';
  ctx.fillRect(0, 0, 638, 240);
  put('PACKING ORBIT', 32, 58, 'bold 30px Arial', '#ffffff');
  put('Original Brand - License Protected', 32, 80, '15px Arial', '#fee2e2');
  try {
    if (typeof qrcode === 'function') {
      const qrData = [
        'PACKING ORBIT', firmName,
        `Outward: ${e.outward_no || '-'}`,
        `Date: ${e.outward_at || '-'}`,
        `Customer: ${e.party_name || '-'} (${e.mobile || '-'})`,
        `Code: ${e.customer_code || '-'} | Token: ${e.token || '-'}`,
        `Quality: ${e.quality || '-'}`,
        `Bales: ${e.bales.join(', ')}`,
        `Total Takha: ${e.total_takha != null ? e.total_takha : '-'}`,
        `Transport: ${e.transport || '-'} | Tempo: ${e.tempo_number || '-'} | Hammal: ${e.transport_hammal || '-'}`,
        ...(trips ? trips.map((t, i) => `Trip ${i + 1}: ${t.outward_at || '-'} → ${t.bale_numbers || '-'}`) : [])
      ].join('\n');
      const qr = qrcode(0, 'M');
      qr.addData(qrData);
      qr.make();
      const modules = qr.getModuleCount();
      const boxX = 414, boxY = 20, boxSize = 200, quiet = 3;
      const cell = boxSize / (modules + quiet * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(boxX, boxY, boxSize, boxSize);
      ctx.fillStyle = '#000000';
      for (let r = 0; r < modules; r++) {
        for (let c = 0; c < modules; c++) {
          if (qr.isDark(r, c)) {
            ctx.fillRect(boxX + (c + quiet) * cell, boxY + (r + quiet) * cell, cell + 0.6, cell + 0.6);
          }
        }
      }
    }
  } catch (err) {
    console.error('QR generate error:', err);
  }

  ctx.textAlign = 'center';
  put(firmName, 319, 270, 'bold 32px Arial', '#111827', 560);
  put('OUTWARD ENTRY', 319, 312, 'bold 25px Arial', '#b91c1c');
  ctx.textAlign = 'left';

  ctx.strokeStyle = '#e5e7eb';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 330, 590, 600);

  const compactRows = trips ? [
    ['Inward No', e.inward_no || (trips[0] || {}).outward_no || '-'],
    ['Date & Time', (trips[0] || {}).outward_at || e.outward_at],
    ['Customer', e.party_name],
    ['Mobile', e.mobile],
    ['Customer Code', e.customer_code],
    ['Token', e.token],
    ['Quality', e.quality]
  ] : [
    ['Outward No', e.outward_no],
    ['Date & Time', e.outward_at],
    ['Customer', e.party_name],
    ['Mobile', e.mobile],
    ['Customer Code', e.customer_code],
    ['Token', e.token],
    ['Quality', e.quality],
    ['Transport', e.transport],
    ['Tempo Numbers', e.tempo_number],
    ['Transport Hammal', e.transport_hammal]
  ];
  let y = 350;
  compactRows.forEach(([label, value]) => {
    put(label, 44, y, trips ? '16px Arial' : '17px Arial', '#4b5563');
    put(value, 240, y, trips ? 'bold 18px Arial' : 'bold 19px Arial', '#111827', 360);
    y += trips ? 26 : 25;
  });

  const bales = e.bales.map(String);
  if (trips) {
    // Trip-wise merged — ek hi badge, har trip ki apni date/time ke saath
    put('Trip-wise Bales (same badge)', 44, 528, '18px Arial', '#4b5563');
    let ty = 546;
    const shownTrips = trips.slice(0, 3);
    shownTrips.forEach((trip, ti) => {
      const nums = String(trip.bale_numbers || '').split(/[\n,]+/).map((s) => s.trim()).filter(Boolean);
      put('Trip ' + (ti + 1) + ' · ' + (trip.outward_at || '-') + ' · ' + (trip.outward_no || '-'),
        44, ty, '10px Arial', '#6b7280', 540);
      ty += 14;
      const bw = 40, bh = 26, bgap = 6, cols = 7, lineH = 30;
      const lines = Math.max(1, Math.ceil(nums.length / cols));
      nums.forEach((num, i) => {
        const line = Math.floor(i / cols);
        const col = i % cols;
        const x = 240 + col * (bw + bgap);
        const yc = ty + 13 + line * lineH;
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x, yc - bh / 2, bw, bh);
        ctx.textAlign = 'center';
        put(num, x + bw / 2, yc + 6, 'bold 15px Arial', '#111827', bw - 4);
        ctx.textAlign = 'left';
      });
      ty += 14 + lines * lineH + 4;
    });
    // Dono Total ek hi line me — amber + red, jisse trip boxes ko space mile
    const totalsY = Math.min(Math.max(ty + 8, 690), 770);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(40, totalsY, 280, 44);
    ctx.fillStyle = '#fee2e2';
    ctx.fillRect(324, totalsY, 274, 44);
    put('Total Bales', 44, totalsY + 28, '16px Arial', '#4b5563');
    ctx.textAlign = 'right';
    put(e.total_bales != null && e.total_bales !== '' ? e.total_bales : bales.length,
      312, totalsY + 30, 'bold 24px Arial', '#a16207', 120);
    ctx.textAlign = 'left';
    put('Total Takha', 328, totalsY + 28, '16px Arial', '#4b5563');
    ctx.textAlign = 'right';
    put(e.total_takha != null ? e.total_takha : '—',
      590, totalsY + 30, 'bold 24px Arial', '#991b1b', 140);
    ctx.textAlign = 'left';
    const sepY = Math.min(totalsY + 54, 832);
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(24, sepY, 590, 1);
    // signature block for trip mode
    const rightEdgeT = 606;
    const signHeadingYT = 918;
    const signImgYT = signHeadingYT - 64;
    const termsT = ['Terms & Conditions', '1. Material dispatched in good condition.',
      '2. Computer-generated outward record.', '3. Bales shown trip-wise with dates.',
      '4. Goods risk ceases at our godown gate.'];
    ctx.textAlign = 'left';
    termsT.forEach((line, i) => {
      ctx.font = i === 0 ? 'bold 9px Arial' : '8px Arial';
      ctx.fillStyle = i === 0 ? '#374151' : '#6b7280';
      ctx.fillText(line, 44, signImgYT - 12 + i * 11, 350);
    });
    ctx.textAlign = 'right';
    put(firmName + ' [Admin1]', rightEdgeT, signImgYT - 8, '12px Arial', '#4b5563');
    ctx.textAlign = 'left';
    if (signatureImage && signatureImage.complete && signatureImage.naturalWidth > 0) {
      ctx.drawImage(signatureImage, rightEdgeT - 100, signImgYT, 100, 52);
    }
    ctx.textAlign = 'right';
    put('Authorised Signatory', rightEdgeT, signHeadingYT, '12px Arial', '#6b7280');
    ctx.textAlign = 'left';

    // Brand footer — compact red patch with white text (same as normal badge)
    const footerHT = 34;
    const footerYT = 1011 - footerHT;
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(0, footerYT, 638, footerHT);
    ctx.textAlign = 'center';
    put('Original Brand - License Protected', 319, footerYT + 22, '13px Arial', '#ffffff', 620);
    ctx.textAlign = 'left';

    ctx.restore();
    return canvas;
  }

  put('Bale Numbers', 44, 610, '19px Arial', '#4b5563');
  const boxW = bales.length <= 10 ? 56 : 46;
  const boxH = 32;
  const gap = 8;
  const cols = Math.max(1, Math.floor((360 + gap) / (boxW + gap)));
  const lines = Math.min(3, Math.max(1, Math.ceil(bales.length / cols)));
  bales.forEach((num, i) => {
    const line = Math.floor(i / cols);
    const col = i % cols;
    const x = 240 + col * (boxW + gap);
    const yc = 606 + line * 32;
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, yc - boxH / 2, boxW, boxH);
    ctx.textAlign = 'center';
    put(num, x + boxW / 2, yc + 6, 'bold 18px Arial', '#111827', boxW - 4);
    ctx.textAlign = 'left';
  });
  if (!bales.length) put('—', 240, 610, 'bold 26px Arial', '#111827');

  const balesPatchY = 660;
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(40, balesPatchY, 558, 58);
  put('Total Bales', 44, balesPatchY + 38, '20px Arial', '#4b5563');
  ctx.textAlign = 'right';
  const totalBalesCount = e.total_bales != null && e.total_bales !== '' ? e.total_bales : bales.length;
  put(totalBalesCount, 590, balesPatchY + 38, 'bold 30px Arial', '#a16207', 200);
  ctx.textAlign = 'left';

  const totalPatchY = 726;
  ctx.fillStyle = '#fee2e2';
  ctx.fillRect(40, totalPatchY, 558, 58);
  put('Total Takha', 44, totalPatchY + 38, '20px Arial', '#4b5563');
  ctx.textAlign = 'right';
  put(e.total_takha != null ? e.total_takha : '—', 590, totalPatchY + 38, 'bold 30px Arial', '#991b1b', 200);
  ctx.textAlign = 'left';

  const sepY = 800;
  ctx.fillStyle = '#e5e7eb';
  ctx.fillRect(24, sepY, 590, 1);

  const rightEdge = 606;
  const signHeadingY = 918;
  const signImgH = 52;
  const signImgY = signHeadingY - 64;

  const terms = [
    'Terms & Conditions',
    '1. Material dispatched in good condition.',
    '2. Computer-generated outward record.',
    '3. Goods risk ceases at our godown gate.',
    '4. Bales listed are inwarded only.'
  ];
  ctx.textAlign = 'left';
  terms.forEach((line, i) => {
    ctx.font = i === 0 ? 'bold 10px Arial' : '9px Arial';
    ctx.fillStyle = i === 0 ? '#374151' : '#6b7280';
    ctx.fillText(line, 44, signImgY - 12 + i * 12, 350);
  });

  ctx.textAlign = 'right';
  put(`${firmName} [Admin1]`, rightEdge, signImgY - 8, '13px Arial', '#4b5563');
  ctx.textAlign = 'left';

  if (signatureImage && signatureImage.complete && signatureImage.naturalWidth > 0) {
    ctx.drawImage(signatureImage, rightEdge - 100, signImgY, 100, signImgH);
  } else {
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(rightEdge - 100, signImgY + signImgH / 2);
    ctx.lineTo(rightEdge, signImgY + signImgH / 2);
    ctx.stroke();
  }

  ctx.save();
  const ink = 'rgba(185, 28, 28, 0.85)';
  const bx = 404, by = signImgY + 4, bw = 84, bh = 56;
  ctx.translate(bx + bw, by + bh / 2);
  ctx.rotate(16 * Math.PI / 180);
  ctx.translate(-(bx + bw), -(by + bh / 2));
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(bx, by, bw, bh);
  ctx.lineWidth = 1;
  ctx.strokeRect(bx + 4, by + 4, bw - 8, bh - 8);
  ctx.fillStyle = 'rgba(185, 28, 28, 0.35)';
  for (let i = 0; i < 46; i++) {
    const a = (i * 2.399) % (Math.PI * 2);
    const r = 6 + ((i * 17) % 46);
    const px = bx + bw / 2 + Math.cos(a) * r;
    const py = by + bh / 2 + Math.sin(a) * r * 0.7;
    ctx.fillRect(px, py, i % 5 === 0 ? 1.6 : 1, i % 5 === 0 ? 1.6 : 1);
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = ink;
  ctx.font = 'bold 8px Arial';
  ctx.fillText('PACKING ORBIT', bx + bw / 2, by + 15, bw - 10);
  ctx.font = '8px Arial';
  ctx.fillText(firmName, bx + bw / 2, by + 27, bw - 10);
  ctx.font = 'bold 8px Arial';
  ctx.fillText('OFFICIAL SEAL', bx + bw / 2, by + 38, bw - 10);
  ctx.font = 'bold 12px Arial';
  ctx.fillText('VERIFIED', bx + bw / 2, by + 51, bw - 10);
  ctx.textAlign = 'left';
  ctx.restore();

  ctx.textAlign = 'right';
  put('Authorised Signatory', rightEdge, signHeadingY, '13px Arial', '#6b7280');
  ctx.textAlign = 'left';

  const footerH = 34;
  const footerY = 1011 - footerH;
  ctx.fillStyle = '#7f1d1d';
  ctx.fillRect(0, footerY, 638, footerH);
  ctx.textAlign = 'center';
  put('Original Brand - License Protected', 319, footerY + 22, '13px Arial', '#ffffff', 620);
  ctx.textAlign = 'left';

  ctx.restore();
  return canvas;
}

window.shareOutwardOnWhatsApp = async function(id) {
  const e = outwardEntryCache.find((x) => x.id === id);
  if (!e) { alert('Outward entry nahi mila.'); return; }

  const digits = String(e.mobile_number || e.mobile || '').replace(/\D/g, '');
  const phone = (digits.length === 12 && digits.startsWith('91')) ? digits
    : (digits.length === 10 ? `91${digits}` : digits);

  const canvas = buildOutwardBadgeCanvas(e);
  const fileName = `outward-${e.outward_no || 'entry'}.png`;
  const waText = '';

  canvas.toBlob(async (rawBlob) => {
    if (!rawBlob) { alert('Image ban nahi payi.'); return; }
    const blob = await pngWithDpi(rawBlob, 300);

    if (window.PackingOrbitNative && typeof window.PackingOrbitNative.shareImageToWhatsApp === 'function') {
      try {
        const dataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
        const shared = window.PackingOrbitNative.shareImageToWhatsApp(dataUrl, phone, waText);
        if (shared) return;
      } catch (err) {
        console.warn('Native WhatsApp share failed:', err);
      }
    }

    const imageFile = new File([blob], fileName, { type: 'image/png' });
    if (navigator.share && navigator.canShare && navigator.canShare({ files: [imageFile] })) {
      try {
        await navigator.share({ title: 'Outward Badge', text: waText, files: [imageFile] });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    alert('Is browser me image share support nahi. Badge image directly customer chat me bhejne ke liye Packing Orbit APK use karein.');
  }, 'image/png');
};

async function shareOutwardRecord(rec) {
  if (!rec) { alert('Packed record nahi mila.'); return; }
  if (!(rec.trips || []).length) { alert('Abhi koi outward trip nahi hua — badge ke liye pehle outward save karein.'); return; }

  // Har share ka count DB me save — " Admin kitni baar yeh badge share kiya"
  try {
    await fetch('/api/outward/badge-share', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + sessionStorage.getItem('packing_orbit_session') },
      body: JSON.stringify({ sourceInwardId: Number(rec.id) })
    });
    loadOutwardPackedOrders();
    loadQuickOutward();
  } catch (err) {
    console.warn('Badge share count error:', err);
  }

  const digits = String(rec.mobile_number || '').replace(/\D/g, '');
  const phone = (digits.length === 12 && digits.startsWith('91')) ? digits
    : (digits.length === 10 ? `91${digits}` : digits);

  const badgeRecord = Object.assign({}, rec, {
    outward_no: (rec.trips[0] || {}).outward_no || '',
    outward_at: (rec.trips[0] || {}).outward_at || '',
    transport: (rec.trips[0] || {}).transport || '',
    tempo_number: (rec.trips[0] || {}).tempo_number || '',
    transport_hammal: (rec.trips[0] || {}).transport_hammal || '',
    trips: rec.trips,
    bales: rec.bales.filter((b) => b.locked).map((b) => b.number)
  });
  const canvas = buildOutwardBadgeCanvas(badgeRecord);
  const fileName = `outward-${rec.inward_no || 'entry'}-merged-badge.png`;
  const waText = '';

  canvas.toBlob(async (rawBlob) => {
    if (!rawBlob) { alert('Image ban nahi payi.'); return; }
    const blob = await pngWithDpi(rawBlob, 300);
    if (window.PackingOrbitNative && typeof window.PackingOrbitNative.shareImageToWhatsApp === 'function') {
      try {
        const dataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
        if (window.PackingOrbitNative.shareImageToWhatsApp(dataUrl, phone, waText)) return;
      } catch (err) {
        console.warn('Native WhatsApp share failed:', err);
      }
    }
    const imageFile = new File([blob], fileName, { type: 'image/png' });
    if (navigator.share && navigator.canShare && navigator.canShare({ files: [imageFile] })) {
      try {
        await navigator.share({ title: 'Outward Badge', text: waText, files: [imageFile] });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    alert('Is browser me image share support nahi. Badge directly customer chat me bhejne ke liye Packing Orbit APK use karein.');
  }, 'image/png');
};

window.shareOutwardMergedBadge = async function(idx) {
  const rec = outwardPackedOrdersCache[idx];
  if (!rec) { alert('Packed record nahi mila.'); return; }
  return shareOutwardRecord(rec);
};

window.shareInwardOnWhatsApp = async function(id) {
  const e = inwardEntryCache.find((x) => x.id === id);
  if (!e) { alert('Inward entry nahi mila.'); return; }

  const digits = String(e.mobile_number || e.mobile || '').replace(/\D/g, '');
  const phone = (digits.length === 12 && digits.startsWith('91')) ? digits
    : (digits.length === 10 ? `91${digits}` : digits);

  const canvas = buildInwardBadgeCanvas(e);
  const fileName = `inward-${e.inward_no || 'entry'}.png`;
  const waText = ''; // image badge me saari details hai — extra caption nahi

  canvas.toBlob(async (rawBlob) => {
    if (!rawBlob) { alert('Image ban nahi payi.'); return; }
    // Standard 638x1011 px portrait PNG with 300 DPI metadata
    const blob = await pngWithDpi(rawBlob, 300);

    // APK me native bridge: image directly customer ke WhatsApp chat me attach hoti hai
    if (window.PackingOrbitNative && typeof window.PackingOrbitNative.shareImageToWhatsApp === 'function') {
      try {
        const dataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
        const shared = window.PackingOrbitNative.shareImageToWhatsApp(dataUrl, phone, waText);
        if (shared) return;
      } catch (err) {
        console.warn('Native WhatsApp share failed:', err);
      }
    }

    // Web par: directly IMAGE share (text-only nahi, koi download nahi)
    const imageFile = new File([blob], fileName, { type: 'image/png' });
    if (navigator.share && navigator.canShare && navigator.canShare({ files: [imageFile] })) {
      try {
        await navigator.share({ title: 'Inward Badge', text: waText, files: [imageFile] });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    alert('Is browser me image share support nahi. Badge image directly customer chat me bhejne ke liye Packing Orbit APK use karein.');
  }, 'image/png');
};

// RENDER APP STATE BASED ON LOGIN STATUS
function renderAppUI(user) {
  const authGateContainer = document.getElementById('authGateContainer');
  const protectedDashboard = document.getElementById('protectedDashboard');
  const authHeaderContainer = document.getElementById('authHeaderContainer');
  const sidebarUserRoleText = document.getElementById('sidebarUserRoleText');
  const labourControlSection = document.getElementById('labourControlSection');
  const firmRunStatus = document.getElementById('firmRunStatus');
  const headerBelowStrip = document.getElementById('headerBelowStrip');
  const mainHeader = document.getElementById('mainHeader');
  const headerTabs = document.getElementById('headerTabs');

  // Any auth state change should return to the Home tab
  ['universalCreatePage', 'pricingPage', 'ledgerPage', 'ledgerEditPage', 'ledgerDeletePage', 'inwardPage', 'outwardPage', 'packingOrdersPage', 'completeStatementPage', 'customerStatementPage', 'downloadPage', 'helpPage', 'contactsPage', 'adminControlPanelPage'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
  if (protectedDashboard) protectedDashboard.classList.remove('panel-open');
  if (firmRunStatus) firmRunStatus.style.display = 'none';
  if (headerBelowStrip) headerBelowStrip.style.display = 'none';
  setActiveTab('home');

  if (user) {
    // Hide Login Gate, Show Protected Content
    authGateContainer.style.display = 'none';
    protectedDashboard.style.display = 'flex';
    if (headerBelowStrip) headerBelowStrip.style.display = '';

    // Show header + tabs only after login
    if (mainHeader) mainHeader.style.display = '';
    if (headerTabs) headerTabs.style.display = '';

    // Restore sidebar after login
    const sidebarEl = document.getElementById('sidebar');
    if (sidebarEl) sidebarEl.style.display = '';

    const roleClass = `role-${user.role}`;
    let roleTitle = 'Admin';
    if (user.role === 'employee') roleTitle = 'Packing Labour';
    if (user.role === 'customer') roleTitle = 'Grey Cloth Party';

    // Header Profile Pill (with Logout)
    authHeaderContainer.innerHTML = `
      <div class="user-header-pill" id="userProfileHeaderPill" title="Active user">
        <span class="user-header-role ${roleClass}">${user.role.toUpperCase()}</span>
        <span class="user-header-name">${user.fullName}</span>
        <button class="btn-logout" id="logoutBtn" title="Logout">Logout</button>
      </div>
    `;

    // Running Firm indicator (green blinking circle)
    if (firmRunStatus && user.firmName) {
      firmRunStatus.style.display = 'flex';
      const firmNameEl = document.getElementById('firmRunName');
      const firmTypeEl = document.getElementById('firmRunType');
      if (firmNameEl) firmNameEl.textContent = user.firmName;
      if (firmTypeEl) {
        const typeLabel = user.licenseType === 'owner'
          ? 'Owner License'
          : user.licenseType === 'testing'
            ? 'Testing License'
            : user.licenseType === 'lifetime'
              ? 'Lifetime License'
              : '';
        firmTypeEl.textContent = typeLabel;
        firmTypeEl.style.display = typeLabel ? 'inline-block' : 'none';
      }
    }
    if (sidebarUserRoleText) sidebarUserRoleText.textContent = `${user.fullName} (${roleTitle})`;

    // Current Login Status — Blinking Filled Circle
    const loginStatusDot = document.getElementById('loginStatusDot');
    const loginStatusLabel = document.getElementById('loginStatusLabel');
    if (loginStatusDot) {
      loginStatusDot.className = 'login-status-dot active';
    }
    if (loginStatusLabel) {
      loginStatusLabel.className = 'login-status-label active';
      loginStatusLabel.textContent = roleTitle;
    }

    // Role-based Dashboard Views
    if (user.role === 'admin') {
      loadAdminLoginLogs();
      loadAdminFirmList();
      loadQuickInward();
      loadQuickPacking();
      loadQuickOutward();
    } else if (user.role === 'employee') {
      loadQuickPacking();
    }
  } else {
    // Show Mandatory Login Gate, Hide Protected Content
    authGateContainer.style.display = 'flex';
    protectedDashboard.style.display = 'none';

    // Reset login tabs to Admin on logout
    const adminTab = document.querySelector('.login-role-tab[data-role-tab="admin"]');
    if (adminTab) adminTab.click();

    // Login screen: header, tabs, sidebar aur backdrop sab hidden
    if (mainHeader) mainHeader.style.display = 'none';
    if (headerTabs) headerTabs.style.display = 'none';

    const sidebarEl = document.getElementById('sidebar');
    const sidebarBackdropEl = document.getElementById('sidebarBackdrop');
    if (sidebarEl) sidebarEl.style.display = 'none';
    if (sidebarBackdropEl) sidebarBackdropEl.style.display = 'none';

    // Reset Header badge to Locked + Live status (for when login completes)
    authHeaderContainer.innerHTML = `
      <div class="user-lock-badge">
        <svg viewBox="0 0 24 24" width="13" height="13" stroke="currentColor" stroke-width="2" fill="none">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
        <span>Protected</span>
      </div>
      <div class="header-status">
        <span class="status-dot"></span>
        <span class="status-label" id="systemStatus">Live</span>
      </div>
    `;

    if (labourControlSection) labourControlSection.style.display = 'none';
    if (sidebarUserRoleText) sidebarUserRoleText.textContent = 'Malegaon Cluster';

    // Current Login Status — No Active Session (Grey Dot)
    const loginStatusDot = document.getElementById('loginStatusDot');
    const loginStatusLabel = document.getElementById('loginStatusLabel');
    if (loginStatusDot) {
      loginStatusDot.className = 'login-status-dot inactive';
    }
    if (loginStatusLabel) {
      loginStatusLabel.className = 'login-status-label inactive';
      loginStatusLabel.textContent = 'No Active Session';
    }
  }

  // Sync sidebar Admin Control Panel item based on current role (admin only)
  syncAdminNavItem();
  syncLedgerNavItem();
  syncOpsNavItems();
  syncReportsNavItem();
  syncSupportNavItem();
}

// Collapsible card toggle
window.toggleCard = function(cardId, event) {
  // If event came from a button inside header, don't toggle
  if (event && event.target && (event.target.tagName === 'BUTTON' || event.target.closest('button'))) {
    event.stopPropagation();
    return;
  }

  const card = document.getElementById(cardId);
  const content = document.getElementById(cardId + 'Content');
  const arrow = document.getElementById(cardId + 'Arrow');

  if (!card || !content) return;

  const isCollapsed = content.classList.contains('collapsed');

  if (isCollapsed) {
    content.classList.remove('collapsed');
    if (arrow) arrow.classList.add('rotated');
  } else {
    content.classList.add('collapsed');
    if (arrow) arrow.classList.remove('rotated');
  }
};

// Quick fill helper on login gate (kept for backward compatibility)
window.autoFillMainLogin = function(identifier, password) {
  document.getElementById('mainLoginIdentifier').value = identifier;
  document.getElementById('mainLoginPassword').value = password;
  document.getElementById('mainLoginPassword').focus();
};

// 5. Admin Exclusive Features
const LICENSE_TYPE_OPTIONS = [
  { value: 'owner', label: 'Owner Firm — Free of Charge (₹0)' },
  { value: 'testing', label: 'Testing Firm — Free of Charge (₹0)' },
  { value: 'lifetime', label: 'Lifetime Purchased — Paid' }
];

function initAdminFeatures() {
  const refreshLogsBtn = document.getElementById('refreshLogsBtn');

  // ===== FIRM & LICENSE MANAGEMENT =====
  const createFirmBtn = document.getElementById('createFirmModalOpenBtn');
  const createFirmModal = document.getElementById('createFirmModal');
  const createFirmCloseBtn = document.getElementById('createFirmModalCloseBtn');
  const createFirmCancelBtn = document.getElementById('createFirmCancelBtn');
  const createFirmForm = document.getElementById('createFirmForm');
  const firmLicenseFee = document.getElementById('firmLicenseFee');
  const firmAmcFee = document.getElementById('firmAmcFee');

  const syncFirmFeeFields = () => {
    const lt = fieldDropdownValue('licenseType');
    const isFree = lt === 'owner' || lt === 'testing';
    if (firmLicenseFee) {
      firmLicenseFee.disabled = isFree;
      if (isFree) firmLicenseFee.value = '0';
    }
    if (firmAmcFee) {
      firmAmcFee.disabled = isFree;
      if (isFree) firmAmcFee.value = '0';
    }
  };

  if (createFirmBtn && createFirmModal) {
    createFirmBtn.addEventListener('click', () => {
      if (createFirmForm) createFirmForm.reset();
      const errBox = document.getElementById('firmErrorMsg');
      if (errBox) errBox.style.display = 'none';
      const cityEl = document.getElementById('firmCity');
      if (cityEl) cityEl.value = 'Malegaon';
      const brandEl = document.getElementById('firmBrandName');
      if (brandEl) brandEl.textContent = firmBrandCache;
      setFieldDropdown('licenseType', LICENSE_TYPE_OPTIONS, 'owner', (chosen) => {
        syncFirmFeeFields();
      });
      syncFirmFeeFields();
      createFirmModal.classList.add('open');
    });
  }

  const closeCreateFirmModal = () => {
    if (createFirmModal) createFirmModal.classList.remove('open');
  };
  if (createFirmCloseBtn) createFirmCloseBtn.addEventListener('click', closeCreateFirmModal);
  if (createFirmCancelBtn) createFirmCancelBtn.addEventListener('click', closeCreateFirmModal);
  if (createFirmModal) {
    createFirmModal.addEventListener('click', (e) => {
      if (e.target === createFirmModal) closeCreateFirmModal();
    });
  }

  if (createFirmForm) {
    createFirmForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const token = sessionStorage.getItem('packing_orbit_session');
      const errBox = document.getElementById('firmErrorMsg');
      const confirmBrand = document.getElementById('firmConfirmBrand');
      if (errBox) errBox.style.display = 'none';

      if (confirmBrand && !confirmBrand.checked) {
        if (errBox) {
          errBox.textContent = 'Brand permanence confirmation tick karein.';
          errBox.style.display = 'block';
        }
        return;
      }

      const payload = {
        firmName: document.getElementById('firmName').value,
        ownerName: document.getElementById('firmOwnerName').value,
        mobile: document.getElementById('firmMobile').value,
        email: document.getElementById('firmEmail').value,
        address: document.getElementById('firmAddress').value,
        city: document.getElementById('firmCity').value,
        gstin: document.getElementById('firmGstin').value,
        licenseType: fieldDropdownValue('licenseType'),
        licenseFee: firmLicenseFee.value,
        amcFee: firmAmcFee.value,
        amcDueDate: document.getElementById('firmAmcDueDate').value,
        notes: document.getElementById('firmNotes').value
      };

      try {
        const res = await fetch('/api/admin/firms', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (data.success) {
          closeCreateFirmModal();
          createFirmForm.reset();
          syncFirmFeeFields();
          loadAdminFirmList();
          alert(data.message || 'Firm license create ho gaya!');
        } else if (errBox) {
          errBox.textContent = data.message || 'Firm license create karne me error.';
          errBox.style.display = 'block';
        }
      } catch (err) {
        if (errBox) {
          errBox.textContent = 'Server error: ' + err.message;
          errBox.style.display = 'block';
        }
      }
    });
  }

  // License certificate modal
  const certModal = document.getElementById('licenseCertificateModal');
  const certCloseBtn = document.getElementById('licenseCertificateCloseBtn');
  const certCloseBtn2 = document.getElementById('licenseCertificateCloseBtn2');
  const certPrintBtn = document.getElementById('licenseCertificatePrintBtn');
  const closeCertModal = () => { if (certModal) certModal.classList.remove('open'); };
  if (certCloseBtn) certCloseBtn.addEventListener('click', closeCertModal);
  if (certCloseBtn2) certCloseBtn2.addEventListener('click', closeCertModal);
  if (certModal) {
    certModal.addEventListener('click', (e) => {
      if (e.target === certModal) closeCertModal();
    });
  }
  if (certPrintBtn) certPrintBtn.addEventListener('click', () => window.print());
}

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function firmTypeLabel(type) {
  if (type === 'owner') return 'Owner (Free)';
  if (type === 'testing') return 'Testing (Free)';
  return 'Lifetime';
}

function formatINR(amount) {
  return '₹' + Number(amount || 0).toLocaleString('en-IN');
}

async function loadAdminFirmList() {
  const token = sessionStorage.getItem('packing_orbit_session');
  const tbody = document.getElementById('firmTableBody');
  if (!token || !tbody) return;

  try {
    const res = await fetch('/api/admin/firms', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const result = await res.json();
    if (!result.success) return;

    firmCache = result.data || [];
    if (result.brand) {
      firmBrandCache = result.brand;
      const brandEl = document.getElementById('firmBrandName');
      if (brandEl) brandEl.textContent = result.brand;
    }

    if (firmCache.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:#9ca3af;">Koi firm license nahi. "+ Create Firm" se apni Owner/Testing firm banayein.</td></tr>';
      return;
    }

    tbody.innerHTML = '';
    firmCache.forEach((firm) => {
      const isActive = firm.status === 'active';
      const isFree = firm.license_type === 'owner' || firm.license_type === 'testing';
      const feeText = isFree
        ? 'FREE (₹0)'
        : `${formatINR(firm.license_fee)} · AMC ${formatINR(firm.amc_fee)}/yr`;

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <strong>${escapeHtml(firm.firm_name)}</strong><br>
          <span style="font-size:0.68rem; color:#9ca3af;">${escapeHtml(firm.owner_name)} · ${escapeHtml(firm.mobile)}</span>
        </td>
        <td><span class="firm-type-badge firm-type-${firm.license_type}">${firmTypeLabel(firm.license_type)}</span></td>
        <td><code class="firm-key-code">${escapeHtml(firm.license_key)}</code></td>
        <td><span class="license-summary">${feeText}</span>${firm.amc_due_date ? `<br><span style="font-size:0.65rem; color:#9ca3af;">AMC due: ${escapeHtml(firm.amc_due_date)}</span>` : ''}</td>
        <td><span class="status-tag ${isActive ? 'status-active' : 'status-inactive'}">${isActive ? 'Active' : 'Suspended'}</span></td>
        <td>
          <button class="btn-action-reinstate" onclick="openFirmCertificate(${firm.id})">License Copy</button>
          <button class="${isActive ? 'btn-action-remove' : 'btn-action-reinstate'}" onclick="toggleFirmStatus(${firm.id}, '${isActive ? 'suspended' : 'active'}')">${isActive ? 'Suspend' : 'Activate'}</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error('Error loading firm licenses:', err);
  }
}

window.openFirmCertificate = function(firmId) {
  const firm = firmCache.find((f) => f.id === firmId);
  const area = document.getElementById('licenseCertificateArea');
  const modal = document.getElementById('licenseCertificateModal');
  if (!firm || !area || !modal) return;

  const isFree = firm.license_type === 'owner' || firm.license_type === 'testing';
  const brand = firm.brand_name || firmBrandCache;
  const feeText = isFree ? 'Free of Charge (₹0)' : formatINR(firm.license_fee);
  const amcText = isFree ? 'Not Applicable (Free)' : `${formatINR(firm.amc_fee)} / year`;
  const issuedOn = firm.created_at ? String(firm.created_at).substring(0, 10) : '—';

  area.innerHTML = `
    <div class="license-cert-brand">
      <div class="license-cert-logo">PO</div>
      <div>
        <h2>${escapeHtml(brand)}</h2>
        <p>Original Software Brand</p>
      </div>
    </div>

    <div class="license-cert-title">Software License Certificate</div>

    <div class="license-cert-grid">
      <div class="license-cert-item"><span class="label">Licensed Firm</span><span class="value">${escapeHtml(firm.firm_name)}</span></div>
      <div class="license-cert-item"><span class="label">Owner / Authorized Person</span><span class="value">${escapeHtml(firm.owner_name)}</span></div>
      <div class="license-cert-item"><span class="label">License Type</span><span class="value">${firmTypeLabel(firm.license_type)}</span></div>
      <div class="license-cert-item"><span class="label">License Key</span><span class="value">${escapeHtml(firm.license_key)}</span></div>
      <div class="license-cert-item"><span class="label">License Fee</span><span class="value">${feeText}</span></div>
      <div class="license-cert-item"><span class="label">Annual AMC</span><span class="value">${amcText}</span></div>
      <div class="license-cert-item"><span class="label">Issued On</span><span class="value">${escapeHtml(issuedOn)}</span></div>
      <div class="license-cert-item"><span class="label">Next AMC Due</span><span class="value">${escapeHtml(firm.amc_due_date || '—')}</span></div>
      <div class="license-cert-item"><span class="label">Mobile</span><span class="value">${escapeHtml(firm.mobile)}</span></div>
      <div class="license-cert-item"><span class="label">City</span><span class="value">${escapeHtml(firm.city || '—')}</span></div>
    </div>

    <div class="license-cert-terms">
      This software copy is licensed to the firm named above for its own packing operations.
      The application may be operated under the licensed firm's own name, however the original brand
      <strong>${escapeHtml(brand)}</strong> shall remain permanently visible on this license copy and within
      the application. The brand name cannot be removed, altered or replaced. This license is
      non-transferable without written permission from ${escapeHtml(brand)}.
    </div>

    <div class="license-cert-sign">
      <div>Issued by: <strong>${escapeHtml(brand)}</strong></div>
      <div class="sign-line">Authorized Signatory</div>
    </div>
  `;

  modal.classList.add('open');
};

window.toggleFirmStatus = async function(firmId, newStatus) {
  const token = sessionStorage.getItem('packing_orbit_session');
  if (!token) return;

  try {
    const res = await fetch('/api/admin/firms/toggle-status', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ firmId, newStatus })
    });
    const result = await res.json();
    if (result.success) {
      loadAdminFirmList();
    } else {
      alert(result.message || 'Operation failed');
    }
  } catch (err) {
    alert('Server error: ' + err.message);
  }
};

async function loadAdminLoginLogs() {
  const token = sessionStorage.getItem('packing_orbit_session');
  if (!token) return;

  try {
    const res = await fetch('/api/admin/login-logs', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const result = await res.json();
    if (result.success) {
      const tbody = document.getElementById('loginLogsTableBody');
      if (tbody) {
        tbody.innerHTML = '';
        if (result.data.length === 0) {
          tbody.innerHTML = '<tr><td colspan="3" style="text-align:center; color:#9ca3af;">Abhi koi login logs nahi hain.</td></tr>';
          return;
        }

        result.data.forEach(log => {
          const tr = document.createElement('tr');
          let roleTagClass = 'admin';
          if (log.role === 'employee') roleTagClass = 'employee';
          if (log.role === 'customer') roleTagClass = 'customer';

          tr.innerHTML = `
            <td><strong>${log.full_name}</strong> <small style="color:#9ca3af;">(${log.identifier})</small></td>
            <td><span class="role-tag ${roleTagClass}">${log.role.toUpperCase()}</span></td>
            <td><code style="color:#38bdf8;">${log.login_time_ist}</code></td>
          `;
          tbody.appendChild(tr);
        });
      }
    }
  } catch (err) {
    console.error('Error loading login logs:', err);
  }
}
