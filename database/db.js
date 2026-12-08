const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

// Database file path in database/ folder
const dbPath = path.join(__dirname, 'packing_orbit.db');
const db = new DatabaseSync(dbPath);

// Enable WAL mode
db.exec('PRAGMA journal_mode = WAL;');

// LOGIN + SUBSCRIPTION ONLY — sab baaki feature tables/fields remove kar diye gaye hain.
// Is app me ab sirf Login page, Subscription page aur inke database develop hue hain;
// login ke baad ka area sirf placeholder hai.
db.exec(`
  -- System info (brand + version) — Subscription / license branding ke liye
  CREATE TABLE IF NOT EXISTS system_info (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    app_name TEXT NOT NULL,
    tagline TEXT NOT NULL,
    version TEXT NOT NULL,
    industry TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Users (admin login) — Role fields locked (Section 15.17)
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    identifier TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    role TEXT CHECK(role IN ('admin', 'employee', 'customer')) NOT NULL,
    password_hash TEXT NOT NULL,
    party_name TEXT DEFAULT NULL,
    is_active INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Auth sessions
  CREATE TABLE IF NOT EXISTS auth_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    token TEXT UNIQUE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    expires_at DATETIME NOT NULL,
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  -- Login logs (FY + Week real data fields)
  CREATE TABLE IF NOT EXISTS login_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    identifier TEXT NOT NULL,
    full_name TEXT NOT NULL,
    role TEXT NOT NULL,
    login_time_ist TEXT NOT NULL,
    ip_address TEXT DEFAULT '127.0.0.1',
    user_agent TEXT,
    firm_id INTEGER DEFAULT NULL,
    firm_name TEXT DEFAULT NULL,
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  -- Firms / licensing (Subscription page ke liye)
  CREATE TABLE IF NOT EXISTS firms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    firm_name TEXT NOT NULL,
    owner_name TEXT NOT NULL,
    mobile TEXT NOT NULL,
    email TEXT DEFAULT NULL,
    address TEXT DEFAULT NULL,
    city TEXT DEFAULT 'Malegaon',
    gstin TEXT DEFAULT NULL,
    license_type TEXT CHECK(license_type IN ('owner', 'testing', 'lifetime')) NOT NULL,
    license_key TEXT UNIQUE NOT NULL,
    brand_name TEXT NOT NULL,
    brand_locked INTEGER NOT NULL DEFAULT 1,
    license_fee INTEGER NOT NULL DEFAULT 0,
    amc_fee INTEGER NOT NULL DEFAULT 0,
    amc_due_date TEXT DEFAULT NULL,
    status TEXT CHECK(status IN ('active', 'suspended', 'expired')) NOT NULL DEFAULT 'active',
    notes TEXT DEFAULT NULL,
    created_by INTEGER DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(created_by) REFERENCES users(id) ON DELETE SET NULL
  );
  -- Default Groups of the application (admin-created; sirf Group Name field)
  CREATE TABLE IF NOT EXISTS groups (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    group_name TEXT UNIQUE NOT NULL,
    default_master TEXT DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Firm customers (banking-style admin registration; PIN auto-generated)
  -- "Under" groups se linked — users table ke locked fields ko touch nahi karta.
  CREATE TABLE IF NOT EXISTS customers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT DEFAULT NULL,
    mobile_number TEXT UNIQUE NOT NULL,
    under_group_id INTEGER NOT NULL,
    password_hash TEXT NOT NULL,
    pin TEXT NOT NULL,
    is_active INTEGER NOT NULL DEFAULT 1,
    address TEXT DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(under_group_id) REFERENCES groups(id)
  );

  -- Employees (Under = default Group; PIN auto-generated)
  CREATE TABLE IF NOT EXISTS employees (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    mobile_number TEXT UNIQUE NOT NULL,
    under_group_id INTEGER NOT NULL,
    pin TEXT NOT NULL,
    is_active INTEGER NOT NULL DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(under_group_id) REFERENCES groups(id)
  );

  -- New Ledger (Ledger → Create; Under = default Group)
  CREATE TABLE IF NOT EXISTS ledgers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ledger_name TEXT NOT NULL,
    under_group_id INTEGER NOT NULL,
    customer_id INTEGER DEFAULT NULL,
    customer_code TEXT DEFAULT NULL,
    customer_token TEXT DEFAULT NULL,
    quality TEXT DEFAULT NULL,
    per_bales_takha INTEGER DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(under_group_id) REFERENCES groups(id),
    FOREIGN KEY(customer_id) REFERENCES customers(id)
  );

  -- Records attached to a ledger (delete protection checks this table)
  CREATE TABLE IF NOT EXISTS ledger_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ledger_id INTEGER NOT NULL,
    note TEXT DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(ledger_id) REFERENCES ledgers(id) ON DELETE CASCADE
  );

  -- Inward entries (Transactions → Inward)
  CREATE TABLE IF NOT EXISTS inward_entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    inward_no TEXT UNIQUE NOT NULL,
    inward_at TEXT NOT NULL,
    customer_id INTEGER NOT NULL,
    customer_name TEXT DEFAULT NULL,
    customer_code TEXT DEFAULT NULL,
    customer_token TEXT DEFAULT NULL,
    quality TEXT DEFAULT NULL,
    total_takha INTEGER DEFAULT NULL,
    total_bales INTEGER NOT NULL DEFAULT 0,
    status TEXT DEFAULT 'In Stock',
    godown_confirmed INTEGER DEFAULT 0,
    godown_confirmed_at TEXT DEFAULT NULL,
    godown_confirmed_by TEXT DEFAULT NULL,
    badge_share_count INTEGER DEFAULT 0,
    badge_last_shared_at TEXT DEFAULT NULL,
    badge_last_shared_by TEXT DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(customer_id) REFERENCES customers(id)
  );

  -- Bale numbers of an inward entry (multi entry, 1 to 30)
  CREATE TABLE IF NOT EXISTS inward_bales (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    inward_id INTEGER NOT NULL,
    bale_number TEXT NOT NULL,
    packed INTEGER DEFAULT 0,
    packed_at TEXT DEFAULT NULL,
    packed_by TEXT DEFAULT NULL,
    FOREIGN KEY(inward_id) REFERENCES inward_entries(id) ON DELETE CASCADE
  );

  -- Outward entries (Transactions → Outward), same blueprint as Inward
  CREATE TABLE IF NOT EXISTS outward_entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    outward_no TEXT UNIQUE NOT NULL,
    outward_at TEXT NOT NULL,
    customer_id INTEGER NOT NULL,
    customer_name TEXT DEFAULT NULL,
    customer_code TEXT DEFAULT NULL,
    customer_token TEXT DEFAULT NULL,
    quality TEXT DEFAULT NULL,
    total_takha INTEGER DEFAULT NULL,
    total_bales INTEGER NOT NULL DEFAULT 0,
    transport TEXT DEFAULT NULL,
    tempo_number TEXT DEFAULT NULL,
    transport_hammal TEXT DEFAULT NULL,
    source_inward_id INTEGER DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(customer_id) REFERENCES customers(id)
  );

  CREATE TABLE IF NOT EXISTS outward_bales (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    outward_id INTEGER NOT NULL,
    bale_number TEXT NOT NULL,
    FOREIGN KEY(outward_id) REFERENCES outward_entries(id) ON DELETE CASCADE
  );
`);

// Lightweight migrations for older databases
function ensureColumn(table, column, definition) {
  const cols = db.prepare(`PRAGMA table_info(${table})`).all();
  if (!cols.some((c) => c.name === column)) {
    db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  }
}

ensureColumn('login_logs', 'firm_id', 'INTEGER DEFAULT NULL');
ensureColumn('login_logs', 'firm_name', 'TEXT DEFAULT NULL');
ensureColumn('users', 'firm_id', 'INTEGER DEFAULT NULL');
ensureColumn('users', 'pin', 'TEXT DEFAULT NULL');
ensureColumn('login_logs', 'financial_year', 'TEXT DEFAULT NULL');
ensureColumn('login_logs', 'week_start', 'TEXT DEFAULT NULL');
ensureColumn('login_logs', 'week_end', 'TEXT DEFAULT NULL');
ensureColumn('firms', 'payment_status', "TEXT DEFAULT 'unpaid'");
ensureColumn('ledgers', 'customer_id', 'INTEGER DEFAULT NULL');
ensureColumn('customers', 'customer_name', 'TEXT DEFAULT NULL');
ensureColumn('customers', 'address', 'TEXT DEFAULT NULL');
ensureColumn('inward_entries', 'customer_name', 'TEXT DEFAULT NULL');
ensureColumn('outward_entries', 'transport', 'TEXT DEFAULT NULL');
ensureColumn('outward_entries', 'tempo_number', 'TEXT DEFAULT NULL');
ensureColumn('outward_entries', 'transport_hammal', 'TEXT DEFAULT NULL');
ensureColumn('ledgers', 'per_bales_takha', 'INTEGER DEFAULT NULL');
ensureColumn('groups', 'default_master', 'TEXT DEFAULT NULL');
ensureColumn('inward_entries', 'status', "TEXT DEFAULT 'In Stock'");
ensureColumn('inward_entries', 'godown_confirmed', 'INTEGER DEFAULT 0');
ensureColumn('inward_entries', 'godown_confirmed_at', 'TEXT DEFAULT NULL');
ensureColumn('inward_entries', 'godown_confirmed_by', 'TEXT DEFAULT NULL');
ensureColumn('inward_bales', 'packed', 'INTEGER DEFAULT 0');
ensureColumn('inward_bales', 'packed_at', 'TEXT DEFAULT NULL');
ensureColumn('inward_bales', 'packed_by', 'TEXT DEFAULT NULL');
ensureColumn('outward_entries', 'source_inward_id', 'INTEGER DEFAULT NULL');
ensureColumn('inward_entries', 'badge_share_count', 'INTEGER DEFAULT 0');
ensureColumn('inward_entries', 'badge_last_shared_at', 'TEXT DEFAULT NULL');
ensureColumn('inward_entries', 'badge_last_shared_by', 'TEXT DEFAULT NULL');

// Existing inward dates: DDMMYYYY → DD-MM-YYYY (idempotent migration)
db.exec(`
  UPDATE inward_entries
  SET inward_at = substr(inward_at, 1, 2) || '-' || substr(inward_at, 3, 2) || '-' || substr(inward_at, 5, 4) || substr(inward_at, 9)
  WHERE inward_at GLOB '[0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9] *';
`);
ensureColumn('ledgers', 'customer_code', 'TEXT DEFAULT NULL');
ensureColumn('ledgers', 'customer_token', 'TEXT DEFAULT NULL');
ensureColumn('ledgers', 'quality', 'TEXT DEFAULT NULL');

// Seed system info if empty
const checkInfo = db.prepare('SELECT COUNT(*) as count FROM system_info').get();
if (checkInfo.count === 0) {
  db.prepare(`
    INSERT INTO system_info (app_name, tagline, version, industry)
    VALUES (?, ?, ?, ?)
  `).run(
    'Packing Orbit',
    'a packing automation',
    'v0.68.0',
    'Malegaon Powerloom Textile Industry'
  );
}

// Default Masters — system ke two fixed groups (Inward / Outward)
['Inward Group', 'Outward Group'].forEach((name) => {
  const exists = db.prepare('SELECT 1 FROM groups WHERE group_name = ?').get(name);
  if (!exists) {
    const now = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
    const stamp = now.toISOString().replace('T', ' ').substring(0, 19) + ' IST';
    db.prepare('INSERT INTO groups (group_name, created_at) VALUES (?, ?)').run(name, stamp);
  }
});

module.exports = db;
