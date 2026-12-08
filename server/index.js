const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const db = require('../database/db');

const PORT = process.env.PORT || 3000;
const CLIENT_DIR = path.join(__dirname, '..', 'client');

// Inward delivery status — outward saved records ke bale numbers se calculate
function syncInwardDeliveryStatus() {
  try {
    const outwardRows = db.prepare(`
      SELECT o.customer_id, b.bale_number
      FROM outward_bales b JOIN outward_entries o ON o.id = b.outward_id
    `).all();
    const delivered = new Set(outwardRows.map((r) => `${r.customer_id}:${String(r.bale_number || '').trim()}`));
    const inwardRows = db.prepare(`
      SELECT i.id, i.customer_id,
             (SELECT GROUP_CONCAT(b.bale_number, ', ') FROM inward_bales b WHERE b.inward_id = i.id) AS bale_numbers
      FROM inward_entries i
    `).all();
    const update = db.prepare('UPDATE inward_entries SET status = ? WHERE id = ?');
    inwardRows.forEach((r) => {
      const bales = String(r.bale_numbers || '').split(',').map((s) => s.trim()).filter(Boolean);
      const done = bales.filter((b) => delivered.has(`${r.customer_id}:${b}`)).length;
      const status = bales.length && done >= bales.length ? 'Delivered to Transport'
        : (done > 0 ? 'Partially Delivered' : 'In Stock');
      update.run(status, r.id);
    });
  } catch (err) {
    console.error('Inward status sync failed:', err);
  }
}
syncInwardDeliveryStatus();
renumberRecordsToFinancialYear();

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon'
};

// Strong PIN — 12 characters: upper + lower + digit + special, cryptographically random
function generateStrongPin() {
  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const lower = 'abcdefghijkmnopqrstuvwxyz';
  const digits = '23456789';
  const special = '!@#$%&*';
  const all = upper + lower + digits + special;
  const pick = (set) => set[crypto.randomInt(0, set.length)];

  const chars = [pick(upper), pick(lower), pick(digits), pick(special)];
  while (chars.length < 12) chars.push(pick(all));

  // Fisher-Yates shuffle with crypto randomness
  for (let i = chars.length - 1; i > 0; i--) {
    const j = crypto.randomInt(0, i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join('');
}

function getISTTimestamp() {
  const now = new Date();
  const istOffset = 5.5 * 60 * 60 * 1000;
  const istTime = new Date(now.getTime() + istOffset);
  return istTime.toISOString().replace('T', ' ').substring(0, 19) + ' IST';
}

// Inward display format: DDMMYYYY hh:mm:ss AM/PM (12-hour, IST)
function getISTInwardDateTime() {
  const now = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
  const dd = String(now.getUTCDate()).padStart(2, '0');
  const mm = String(now.getUTCMonth() + 1).padStart(2, '0');
  const yyyy = now.getUTCFullYear();
  let h = now.getUTCHours();
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  const mi = String(now.getUTCMinutes()).padStart(2, '0');
  const ss = String(now.getUTCSeconds()).padStart(2, '0');
  return `${dd}-${mm}-${yyyy} ${String(h).padStart(2, '0')}:${mi}:${ss} ${ampm}`;
}

// License keys are generated ONLY on the server (never trusted from the client)
function generateLicenseKey() {
  const part = () => crypto.randomBytes(2).toString('hex').toUpperCase();
  let key;
  do {
    key = `PO-${part()}-${part()}-${part()}`;
  } while (db.prepare('SELECT 1 FROM firms WHERE license_key = ?').get(key));
  return key;
}

const OWNER_IDENTIFIERS = ['admin'];

function isOwnerUser(user) {
  return !!(user && OWNER_IDENTIFIERS.includes(String(user.identifier || '').toLowerCase()));
}

function getLicenseStatus(user) {
  const isOwner = isOwnerUser(user);
  const paidRow = db.prepare(`
    SELECT id, firm_name, license_type, license_fee, amc_fee, payment_status, brand_name
    FROM firms WHERE payment_status = 'paid' ORDER BY id DESC LIMIT 1
  `).get();
  const paid = !!paidRow;
  return {
    isOwner,
    paid,
    allowed: isOwner || paid,
    firm: paidRow || null,
    message: isOwner
      ? 'Owner access — aap firm/license free me create kar sakte hain.'
      : paid
        ? 'Lifetime license paid — ab aap firm/license create kar sakte hain.'
        : 'Firm / License tab tak locked hai jab tak Lifetime License Amount paid karke application nahi kharidi jati.'
  };
}

function getOriginalBrandName() {
  const info = db.prepare('SELECT app_name FROM system_info ORDER BY id DESC LIMIT 1').get();
  return (info && info.app_name) ? info.app_name : 'Packing Orbit';
}

// Inward numbers are generated ONLY on the server (unique per inward entry)
// Format: IN-DDMMYYYY-0001 (serial restarts at 0001 each day)
// Indian Financial Year (April - March) label e.g. 2026-27
function financialYearLabel(dateStr) {
  let y, m;
  if (dateStr) {
    const parts = String(dateStr).match(/^(\d{2})-(\d{2})-(\d{4})/);
    if (parts) { y = parseInt(parts[3], 10); m = parseInt(parts[2], 10); }
  }
  if (!y || !m) {
    const now = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
    y = now.getUTCFullYear();
    m = now.getUTCMonth() + 1;
  }
  const start = m >= 4 ? y : y - 1;
  return String(start) + '-' + String((start + 1) % 100).padStart(2, '0');
}

function nextFySerial(table, column, prefix) {
  const rows = db.prepare('SELECT ' + column + ' AS no FROM ' + table + ' WHERE ' + column + ' LIKE ?').all(prefix + '%');
  let maxSerial = 0;
  rows.forEach((row) => {
    const tail = String(row.no || '').split('-').pop();
    if (!/^\d+$/.test(tail)) return;
    const n = parseInt(tail, 10);
    if (n > maxSerial) maxSerial = n;
  });
  return String(maxSerial + 1).padStart(4, '0');
}

function generateInwardNo() {
  const prefix = 'IN-' + financialYearLabel() + '-';
  return prefix + nextFySerial('inward_entries', 'inward_no', prefix);
}

function generateOutwardNo() {
  const prefix = 'OUT-' + financialYearLabel() + '-';
  return prefix + nextFySerial('outward_entries', 'outward_no', prefix);
}

// One-time migration: purane date-based numbers ko FY-based sequence me badlo
function renumberRecordsToFinancialYear() {
  const fix = (table, column, dateColumn, prefix) => {
    const rows = db.prepare('SELECT id, ' + dateColumn + ' AS dt FROM ' + table + ' ORDER BY id').all();
    const counters = {};
    const plans = [];
    rows.forEach((r) => {
      const fy = financialYearLabel(r.dt);
      counters[fy] = (counters[fy] || 0) + 1;
      plans.push({ id: r.id, no: prefix + fy + '-' + String(counters[fy]).padStart(4, '0') });
    });
    // phase 1: temporary values (unique index safe)
    plans.forEach((p, i) => db.prepare('UPDATE ' + table + ' SET ' + column + ' = ? WHERE id = ?').run('TMP-' + prefix + i, p.id));
    // phase 2: final FY numbers
    plans.forEach((p) => db.prepare('UPDATE ' + table + ' SET ' + column + ' = ? WHERE id = ?').run(p.no, p.id));
  };
  fix('inward_entries', 'inward_no', 'inward_at', 'IN-');
  fix('outward_entries', 'outward_no', 'outward_at', 'OUT-');
}

// Financial context — Indian FY (April-March) + Monday-Saturday week
function getFinancialContext() {
  const now = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
  const y = now.getUTCFullYear();
  const m = now.getUTCMonth() + 1;
  const startYear = m >= 4 ? y : y - 1;
  const fmt = (d) => `${String(d.getUTCDate()).padStart(2, '0')}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${d.getUTCFullYear()}`;

  const day = now.getUTCDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;
  const start = new Date(now);
  start.setUTCDate(now.getUTCDate() + mondayOffset);
  const end = new Date(start);
  end.setUTCDate(start.getUTCDate() + 5);

  // 3-4 special weeks per year can extend the Saturday end by 3-5 days
  const extensions = []; // e.g. [{ date: '28-11-2026', extraDays: 3 }]
  const ext = extensions.find((item) => item.date === fmt(end));
  if (ext) end.setUTCDate(end.getUTCDate() + ext.extraDays);

  const years = [];
  for (let i = -2; i <= 2; i++) {
    years.push(`${startYear + i}-${startYear + i + 1}`);
  }

  return {
    financialYear: `${startYear}-${startYear + 1}`,
    financialYears: years,
    fyStart: `01-04-${startYear}`,
    fyEnd: `31-03-${startYear + 1}`,
    weekStart: fmt(start),
    weekEnd: fmt(end),
    extensionDays: ext ? ext.extraDays : 0
  };
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function getAuthUser(req) {
  const authHeader = req.headers['authorization'];
  const token = authHeader ? authHeader.replace('Bearer ', '').trim() : null;
  if (!token) return null;

  return db.prepare(`
    SELECT u.id, u.identifier, u.full_name, u.role, u.party_name, u.is_active, u.firm_id, s.token
    FROM auth_sessions s 
    JOIN users u ON s.user_id = u.id 
    WHERE s.token = ? AND datetime(s.expires_at) > datetime('now')
  `).get(token);
}

// Router & Server
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // --- API: Admin — Edit / Alter group ---
  if (pathname === '/api/admin/groups/update' && req.method === 'POST') {
    try {
      const authUser = getAuthUser(req);
      if (!authUser || authUser.role !== 'admin') {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Sirf Admin group edit kar sakta hai.' }));
        return;
      }

      const body = await parseJsonBody(req);
      const id = parseInt(body.id, 10);
      const name = String(body.groupName || '').trim().replace(/\s+/g, ' ');
      const defaultMaster = String(body.defaultMaster || '').trim();

      const group = db.prepare('SELECT id, group_name, default_master FROM groups WHERE id = ?').get(id);
      if (!group) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Group nahi mila.' }));
        return;
      }
      if (!name) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Group Name zaroori hai.' }));
        return;
      }
      if (!['Inward Group', 'Outward Group'].includes(defaultMaster)) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Kripya valid Default Master select karein.' }));
        return;
      }
      const dup = db.prepare('SELECT id FROM groups WHERE group_name = ? AND id <> ?').get(name, id);
      if (dup) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Ye Group pehle se maujood hai.' }));
        return;
      }

      db.prepare('UPDATE groups SET group_name = ?, default_master = ? WHERE id = ?').run(name, defaultMaster, id);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: `Group "${name}" update ho gaya.`,
        data: { id, group_name: name, default_master: defaultMaster }
      }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: err.message }));
    }
    return;
  }

  // --- API: Default Groups (admin-only; sirf Group Name field) ---
  if (pathname === '/api/admin/groups' && (req.method === 'GET' || req.method === 'POST')) {
    const authUser = getAuthUser(req);
    if (!authUser || authUser.role !== 'admin') {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Sirf Admin group create kar sakta hai.' }));
      return;
    }

    if (req.method === 'GET') {
      const groups = db.prepare('SELECT id, group_name, default_master, created_at FROM groups ORDER BY id ASC').all();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: groups }));
      return;
    }

    try {
      const body = await parseJsonBody(req);
      const name = String(body.groupName || '').trim().replace(/\s+/g, ' ');
      const defaultMaster = String(body.defaultMaster || '').trim();
      const masters = ['Inward Group', 'Outward Group'];
      if (!name) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Group Name zaroori hai.' }));
        return;
      }
      if (!masters.includes(defaultMaster)) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Kripya valid Default Master select karein.' }));
        return;
      }
      if (name.length > 60) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Group Name 60 characters se chhota hona chahiye.' }));
        return;
      }
      const createdAt = typeof getISTTimestamp === 'function' ? getISTTimestamp() : new Date().toISOString();
      const result = db.prepare('INSERT INTO groups (group_name, default_master, created_at) VALUES (?, ?, ?)').run(name, defaultMaster, createdAt);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: `Group "${name}" create ho gaya — Master: ${defaultMaster}.`,
        data: { id: Number(result.lastInsertRowid), group_name: name, default_master: defaultMaster }
      }));
    } catch (err) {
      const isDup = String(err.message || '').includes('UNIQUE constraint failed');
      res.writeHead(isDup ? 400 : 500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: false,
        message: isDup ? 'Ye Group pehle se maujood hai.' : err.message
      }));
    }
    return;
  }

  // --- API: Admin registration (admin-only) ---
  if (pathname === '/api/admin/admins' && (req.method === 'GET' || req.method === 'POST')) {
    const authUser = getAuthUser(req);
    if (!authUser || authUser.role !== 'admin') {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Sirf Admin admin register kar sakta hai.' }));
      return;
    }

    if (req.method === 'GET') {
      const rows = db.prepare(`
        SELECT id, identifier, full_name, pin, is_active, created_at
        FROM users WHERE role = 'admin' ORDER BY id ASC
      `).all();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: rows }));
      return;
    }

    try {
      const body = await parseJsonBody(req);
      const adminName = String(body.adminName || '').trim();
      const mobile = String(body.mobileNumber || '').trim();
      const password = String(body.password || '').trim();

      if (!adminName || !/^\d{10}$/.test(mobile) || !password) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Admin Name, 10-digit Mobile Number aur Password zaroori hain.' }));
        return;
      }
      const pin = generateStrongPin();
      const result = db.prepare(`
        INSERT INTO users (identifier, full_name, role, password_hash, pin, is_active)
        VALUES (?, ?, 'admin', ?, ?, 1)
      `).run(mobile, adminName, password, pin);

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: `Admin "${adminName}" registered — PIN: ${pin}`,
        pin,
        data: { id: Number(result.lastInsertRowid), identifier: mobile, full_name: adminName, pin }
      }));
    } catch (err) {
      const isDup = String(err.message || '').includes('UNIQUE constraint failed');
      res.writeHead(isDup ? 400 : 500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: false,
        message: isDup ? 'Ye mobile number pehle se registered hai.' : err.message
      }));
    }
    return;
  }

  // --- API: Admin — delete a Default Group (only by Admin, with record check) ---
  if (pathname === '/api/admin/groups/delete' && req.method === 'POST') {
    try {
      const authUser = getAuthUser(req);
      if (!authUser || authUser.role !== 'admin') {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Sirf Admin group delete kar sakta hai.' }));
        return;
      }

      const { groupId } = await parseJsonBody(req);
      const id = parseInt(groupId, 10);
      const group = db.prepare('SELECT id, group_name FROM groups WHERE id = ?').get(id);
      if (!group) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Group nahi mila.' }));
        return;
      }

      // Poore database me check — is group ke under koi record toh nahi
      const checks = [
        ['ledgers', 'Ledger'],
        ['customers', 'Customer'],
        ['employees', 'Employee']
      ];
      let blockedBy = [];
      for (const [table, label] of checks) {
        const exists = db.prepare(`SELECT 1 FROM ${table} WHERE under_group_id = ? LIMIT 1`).get(id);
        if (exists) blockedBy.push(label);
      }

      if (blockedBy.length) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: false,
          message: `Cannot delete "${group.group_name}" because it's assign severals records.`,
          blockedBy
        }));
        return;
      }

      db.prepare('DELETE FROM groups WHERE id = ?').run(id);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, message: `Group "${group.group_name}" delete ho gaya.` }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: err.message }));
    }
    return;
  }

  // --- API: Admin customers (banking-style; Under group + generated PIN) ---
  if (pathname === '/api/admin/customers' && (req.method === 'GET' || req.method === 'POST')) {
    const authUser = getAuthUser(req);
    if (!authUser || authUser.role !== 'admin') {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Sirf Admin customer register kar sakta hai.' }));
      return;
    }

    if (req.method === 'GET') {
      const rows = db.prepare(`
        SELECT c.id, c.customer_name, c.mobile_number, c.pin, c.is_active, c.created_at, c.address,
               g.id AS group_id, g.group_name AS under_group, g.default_master AS under_master
        FROM customers c
        LEFT JOIN groups g ON g.id = c.under_group_id
        ORDER BY c.id DESC LIMIT 200
      `).all();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: rows }));
      return;
    }

    try {
      const body = await parseJsonBody(req);
      const customerName = String(body.customerName || '').trim();
      const mobile = String(body.mobileNumber || '').trim();
      const password = String(body.password || '').trim();
      const address = String(body.address || '').trim();
      const underGroupId = parseInt(body.underGroupId, 10);

      if (!customerName) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Customer Name zaroori hai.' }));
        return;
      }
      if (!/^\d{10}$/.test(mobile)) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Valid 10-digit Customer Mobile Number (username) zaroori hai.' }));
        return;
      }
      if (!password) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Password zaroori hai.' }));
        return;
      }
      const group = db.prepare('SELECT id, group_name FROM groups WHERE id = ?').get(underGroupId);
      if (!group) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Kripya valid Under Group select karein.' }));
        return;
      }

      const pin = generateStrongPin();
      const createdAt = typeof getISTTimestamp === 'function' ? getISTTimestamp() : new Date().toISOString();

      // Login account — customer mobile + generated PIN se login kar sakta hai
      const existingUser = db.prepare('SELECT id FROM users WHERE identifier = ?').get(mobile);
      if (existingUser) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Ye mobile number pehle se registered hai.' }));
        return;
      }
      db.prepare(`
        INSERT INTO users (identifier, full_name, role, password_hash, pin, is_active, firm_id)
        VALUES (?, ?, 'customer', ?, ?, 1, 1)
      `).run(mobile, customerName, pin, pin);

      const result = db.prepare(`
        INSERT INTO customers (customer_name, mobile_number, under_group_id, password_hash, pin, address, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(customerName, mobile, underGroupId, password, pin, address || null, createdAt);

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: `Customer ${customerName} (${mobile}) registered — Under: ${group.group_name}. PIN: ${pin}`,
        pin,
        data: { id: Number(result.lastInsertRowid), customer_name: customerName, mobile_number: mobile, under_group: group.group_name, pin }
      }));
    } catch (err) {
      const isDup = String(err.message || '').includes('UNIQUE constraint failed');
      res.writeHead(isDup ? 400 : 500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: false,
        message: isDup ? 'Ye mobile number pehle se registered hai.' : err.message
      }));
    }
    return;
  }

  // --- API: PUBLIC bootstrap — ek hi call me saara login data (slow tunnel ke liye) ---
  if (pathname === '/api/bootstrap' && req.method === 'GET') {
    const safeAll = (sql) => { try { return db.prepare(sql).all(); } catch (err) { return []; } };
    const safeGet = (sql) => { try { return db.prepare(sql).get() || null; } catch (err) { return null; } };
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: true,
      data: {
        info: safeGet('SELECT * FROM system_info ORDER BY id DESC LIMIT 1'),
        firms: safeAll("SELECT id, firm_name, license_type FROM firms WHERE status='active' ORDER BY firm_name ASC"),
        admins: safeAll("SELECT identifier, full_name FROM users WHERE role='admin' AND is_active=1 ORDER BY id ASC"),
        employees: safeAll("SELECT u.identifier, u.full_name, g.group_name AS under_group FROM users u LEFT JOIN employees e ON e.mobile_number=u.identifier LEFT JOIN groups g ON g.id=e.under_group_id WHERE u.role='employee' AND u.is_active=1 ORDER BY u.id ASC"),
        customers: safeAll("SELECT u.identifier, u.full_name, g.group_name AS under_group FROM users u LEFT JOIN customers c ON c.mobile_number=u.identifier LEFT JOIN groups g ON g.id=c.under_group_id WHERE u.role='customer' AND u.is_active=1 ORDER BY u.id ASC"),
        license: (function () { try { return getLicenseStatus(getAuthUser(req)); } catch (err) { return null; } })(),
        financial: (function () { try { return getFinancialContext(); } catch (err) { return null; } })(),
        menus: safeAll('SELECT * FROM nav_menus WHERE is_active = 1 ORDER BY sort_order ASC')
      }
    }));
    return;
  }

  // --- API: Public customer list for Login quick-account (no PIN exposed) ---
  if (pathname === '/api/public/customers' && req.method === 'GET') {
    const rows = db.prepare(`
      SELECT u.identifier, u.full_name, g.group_name AS under_group
      FROM users u
      LEFT JOIN customers c ON c.mobile_number = u.identifier
      LEFT JOIN groups g ON g.id = c.under_group_id
      WHERE u.role = 'customer' AND u.is_active = 1 ORDER BY u.id ASC
    `).all();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: rows }));
    return;
  }

  // --- API: Public employee list for Login quick-account (no PIN exposed) ---
  if (pathname === '/api/public/employees' && req.method === 'GET') {
    const rows = db.prepare(`
      SELECT u.identifier, u.full_name, g.group_name AS under_group
      FROM users u
      LEFT JOIN employees e ON e.mobile_number = u.identifier
      LEFT JOIN groups g ON g.id = e.under_group_id
      WHERE u.role = 'employee' AND u.is_active = 1 ORDER BY u.id ASC
    `).all();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: rows }));
    return;
  }

  // --- API: Public admin list for Login quick-account (no password exposed) ---
  if (pathname === '/api/public/admins' && req.method === 'GET') {
    const rows = db.prepare(`
      SELECT identifier, full_name FROM users
      WHERE role = 'admin' AND is_active = 1 ORDER BY id ASC
    `).all();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: rows }));
    return;
  }

  // --- API: License status (owner exempt, others need lifetime payment) ---
  if (pathname === '/api/license/status' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: getLicenseStatus(getAuthUser(req)) }));
    return;
  }

  // --- API: Financial context (FY + Week) ---
  if (pathname === '/api/financial/context' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: getFinancialContext() }));
    return;
  }

  // --- API: System Info ---
  if (pathname === '/api/info' && req.method === 'GET') {
    try {
      const info = db.prepare('SELECT * FROM system_info ORDER BY id DESC LIMIT 1').get();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: info }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
    return;
  }

  // --- API: Navigation Menus ---
  if (pathname === '/api/menus' && req.method === 'GET') {
    try {
      const menus = db.prepare('SELECT * FROM nav_menus WHERE is_active = 1 ORDER BY sort_order ASC').all();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: menus }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
    return;
  }

  // --- API: PUBLIC - Active Firms (for Login Firm Selection) ---
  if (pathname === '/api/firms/active' && req.method === 'GET') {
    try {
      const firms = db.prepare(`
        SELECT id, firm_name, license_type
        FROM firms
        WHERE status = 'active'
        ORDER BY firm_name ASC
      `).all();

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: firms }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: err.message }));
    }
    return;
  }

  // --- API: Unified Login (Option A) ---
  if (pathname === '/api/auth/login' && req.method === 'POST') {
    try {
      const { identifier, password, firmId, financialYear, weekStart, weekEnd } = await parseJsonBody(req);

      if (!identifier || !password) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Mobile Number ya Username aur Password enter kijiye.' }));
        return;
      }

      const user = db.prepare('SELECT * FROM users WHERE identifier = ?').get(identifier.trim());

      if (!user) {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Yeh user register nahi hai.' }));
        return;
      }

      if (user.is_active !== 1) {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Yeh account Admin ne deactivate / remove kar diya hai.' }));
        return;
      }

      const supplied = password.trim();
      if (user.password_hash !== supplied && user.pin !== supplied) {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Galat Password ya PIN! Kripya check karein.' }));
        return;
      }

      // --- Paid-testing firm selection (required whenever active firms exist) ---
      const activeFirmCount = db.prepare("SELECT COUNT(*) as count FROM firms WHERE status = 'active'").get().count;
      let selectedFirm = null;

      if (activeFirmCount > 0) {
        const firmIdNum = parseInt(firmId, 10);
        if (!firmIdNum) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Kripya pehle firm select karein.' }));
          return;
        }

        selectedFirm = db.prepare(`
          SELECT id, firm_name, license_type
          FROM firms
          WHERE id = ? AND status = 'active'
        `).get(firmIdNum);

        if (!selectedFirm) {
          res.writeHead(403, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Selected firm active nahi hai ya uski license suspend/expired hai.' }));
          return;
        }
      }

      // Customers are firm-bound — a customer cannot log in under another firm
      if (user.role === 'customer' && user.firm_id && selectedFirm && user.firm_id !== selectedFirm.id) {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Yeh customer doosri firm se linked hai. Apni firm select karein.' }));
        return;
      }

      const istTime = getISTTimestamp();
      const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
      const userAgent = req.headers['user-agent'] || 'Browser';

      db.prepare(`
        INSERT INTO login_logs
          (user_id, identifier, full_name, role, login_time_ist, ip_address, user_agent, firm_id, firm_name,
           financial_year, week_start, week_end)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        user.id, user.identifier, user.full_name, user.role, istTime, ip, userAgent,
        selectedFirm ? selectedFirm.id : null,
        selectedFirm ? selectedFirm.firm_name : null,
        financialYear || null, weekStart || null, weekEnd || null
      );

      const token = crypto.randomBytes(24).toString('hex');
      const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

      db.prepare('INSERT INTO auth_sessions (user_id, token, expires_at) VALUES (?, ?, ?)')
        .run(user.id, token, expiresAt);

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: 'Login kamyab!',
        token,
        loginTimeIST: istTime,
        user: {
          id: user.id,
          identifier: user.identifier,
          fullName: user.full_name,
          role: user.role,
          partyName: user.party_name,
          loginTimeIST: istTime,
          firmId: selectedFirm ? selectedFirm.id : null,
          firmName: selectedFirm ? selectedFirm.firm_name : null,
          licenseType: selectedFirm ? selectedFirm.license_type : null
        }
      }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: err.message }));
    }
    return;
  }

  // --- API: Get Authenticated User Profile ---
  if (pathname === '/api/auth/me' && req.method === 'GET') {
    try {
      const authUser = getAuthUser(req);
      if (!authUser) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ authenticated: false }));
        return;
      }

      const lastLog = db.prepare(`
        SELECT login_time_ist, firm_id, firm_name FROM login_logs 
        WHERE user_id = ? 
        ORDER BY id DESC LIMIT 1
      `).get(authUser.id);

      let firmName = null;
      let licenseType = null;
      if (lastLog && lastLog.firm_id) {
        const firm = db.prepare(`
          SELECT firm_name, license_type FROM firms 
          WHERE id = ? AND status = 'active'
        `).get(lastLog.firm_id);
        if (firm) {
          firmName = firm.firm_name;
          licenseType = firm.license_type;
        }
      }

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        authenticated: true,
        user: {
          id: authUser.id,
          identifier: authUser.identifier,
          fullName: authUser.full_name,
          role: authUser.role,
          partyName: authUser.party_name,
          loginTimeIST: lastLog ? lastLog.login_time_ist : 'Recently logged in',
          firmId: lastLog ? lastLog.firm_id : null,
          firmName: firmName,
          licenseType: licenseType
        }
      }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ authenticated: false, error: err.message }));
    }
    return;
  }

  // --- API: Logout ---
  if (pathname === '/api/auth/logout' && req.method === 'POST') {
    try {
      const authHeader = req.headers['authorization'];
      const token = authHeader ? authHeader.replace('Bearer ', '').trim() : null;
      if (token) {
        db.prepare('DELETE FROM auth_sessions WHERE token = ?').run(token);
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, message: 'Logged out successfully' }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
    return;
  }

  // --- API: ADMIN ONLY - View Login Audit Logs ---
  if (pathname === '/api/admin/login-logs' && req.method === 'GET') {
    try {
      const authUser = getAuthUser(req);
      if (!authUser || authUser.role !== 'admin') {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Only Admins can view login audit logs.' }));
        return;
      }

      const logs = db.prepare('SELECT * FROM login_logs ORDER BY id DESC LIMIT 50').all();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: logs }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
    return;
  }

  // --- API: Admin employees (Under group + generated PIN) ---
  if (pathname === '/api/admin/employees' && (req.method === 'GET' || req.method === 'POST')) {
    const authUser = getAuthUser(req);
    if (!authUser || authUser.role !== 'admin') {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Sirf Admin employee register kar sakta hai.' }));
      return;
    }

    if (req.method === 'GET') {
      const rows = db.prepare(`
        SELECT e.id, e.mobile_number, e.pin, e.is_active, e.created_at,
               g.id AS group_id, g.group_name AS under_group
        FROM employees e
        LEFT JOIN groups g ON g.id = e.under_group_id
        ORDER BY e.id DESC LIMIT 200
      `).all();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: rows }));
      return;
    }

    try {
      const body = await parseJsonBody(req);
      const mobile = String(body.mobileNumber || '').trim();
      const underGroupId = parseInt(body.underGroupId, 10);

      if (!/^\d{10}$/.test(mobile)) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Valid 10-digit Mobile Number (username) zaroori hai.' }));
        return;
      }
      const group = db.prepare('SELECT id, group_name FROM groups WHERE id = ?').get(underGroupId);
      if (!group) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Kripya valid Under Group select karein.' }));
        return;
      }

      const pin = generateStrongPin();
      const createdAt = typeof getISTTimestamp === 'function' ? getISTTimestamp() : new Date().toISOString();

      // Login account bhi banayein — employee mobile + generated PIN se login kar sakta hai
      const existingUser = db.prepare('SELECT id FROM users WHERE identifier = ?').get(mobile);
      if (existingUser) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Ye mobile number pehle se registered hai.' }));
        return;
      }
      db.prepare(`
        INSERT INTO users (identifier, full_name, role, password_hash, pin, is_active)
        VALUES (?, ?, 'employee', ?, ?, 1)
      `).run(mobile, 'Employee ' + mobile, pin, pin);

      const result = db.prepare(`
        INSERT INTO employees (mobile_number, under_group_id, pin, created_at)
        VALUES (?, ?, ?, ?)
      `).run(mobile, underGroupId, pin, createdAt);

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: `Employee ${mobile} registered — Under: ${group.group_name}. Login PIN: ${pin}`,
        pin,
        data: { id: Number(result.lastInsertRowid), mobile_number: mobile, under_group: group.group_name, pin }
      }));
    } catch (err) {
      const isDup = String(err.message || '').includes('UNIQUE constraint failed');
      res.writeHead(isDup ? 400 : 500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: false,
        message: isDup ? 'Ye mobile number pehle se registered hai.' : err.message
      }));
    }
    return;
  }

  // --- API: ADMIN ONLY - Permanently delete a firm customer (firm-scoped) ---
  if (pathname === '/api/admin/customers/delete' && req.method === 'POST') {
    try {
      const authUser = getAuthUser(req);
      if (!authUser || authUser.role !== 'admin') {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Only Admins can delete customers.' }));
        return;
      }

      const { customerId, firmId } = await parseJsonBody(req);
      const id = parseInt(customerId, 10);
      const fid = parseInt(firmId, 10);
      if (!id || !fid) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Customer aur Firm ID zaroori hain.' }));
        return;
      }

      const target = db.prepare("SELECT id, identifier FROM users WHERE id = ? AND role = 'customer' AND firm_id = ?").get(id, fid);
      if (!target) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Is firm ka customer nahi mila.' }));
        return;
      }

      db.prepare('DELETE FROM auth_sessions WHERE user_id = ?').run(id);
      db.prepare("DELETE FROM users WHERE id = ? AND role = 'customer'").run(id);

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: `Customer ${target.identifier} delete ho gaya. Ab Create hub → New Customer se naya register karein.`
      }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: err.message }));
    }
    return;
  }

  // --- API: ADMIN ONLY - Register Firm Customer (banking-style, PIN auto-generated) ---
  if (pathname === '/api/admin/customers/register' && req.method === 'POST') {
    try {
      const authUser = getAuthUser(req);
      if (!authUser || authUser.role !== 'admin') {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Only Admins can register customers.' }));
        return;
      }

      const { mobileNumber, partyName, firmId } = await parseJsonBody(req);
      const mobile = String(mobileNumber || '').trim();
      if (!/^\d{10}$/.test(mobile)) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Valid 10-digit customer mobile number zaroori hai.' }));
        return;
      }

      const firm = db.prepare("SELECT id, firm_name FROM firms WHERE id = ? AND status = 'active'").get(parseInt(firmId, 10));
      if (!firm) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Active licensed firm nahi mila.' }));
        return;
      }

      // PIN is generated by the system and saved in DB; admin can view/share it later
      const pin = generateStrongPin();
      const label = String(partyName || '').trim() || mobile;

      db.prepare(`
        INSERT INTO users (identifier, full_name, role, password_hash, party_name, is_active, firm_id)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(mobile, label, 'customer', pin, label, 1, firm.id);

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: `Customer ${mobile} registered for ${firm.firm_name}. PIN: ${pin}`,
        pin,
        firmName: firm.firm_name
      }));
    } catch (err) {
      const isDuplicate = err.message.includes('UNIQUE');
      res.writeHead(isDuplicate ? 400 : 500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: false,
        message: isDuplicate ? 'Yeh mobile number already registered hai.' : err.message
      }));
    }
    return;
  }

  // --- API: Admin ledgers (Ledger → Create: New Ledger) ---
  if (pathname === '/api/admin/ledgers' && (req.method === 'GET' || req.method === 'POST')) {
    const authUser = getAuthUser(req);
    if (!authUser || authUser.role !== 'admin') {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Sirf Admin ledger bana sakta hai.' }));
      return;
    }

    if (req.method === 'GET') {
      const rows = db.prepare(`
        SELECT l.id, l.ledger_name, l.created_at,
               g.id AS group_id, g.group_name AS under_group, g.default_master AS under_master,
               c.id AS customer_id, c.customer_name, c.mobile_number,
               l.customer_code, l.customer_token, l.quality, l.per_bales_takha
        FROM ledgers l
        LEFT JOIN groups g ON g.id = l.under_group_id
        LEFT JOIN customers c ON c.id = l.customer_id
        ORDER BY l.id DESC LIMIT 200
      `).all();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: rows }));
      return;
    }

    try {
      const body = await parseJsonBody(req);
      const name = String(body.ledgerName || '').trim().replace(/\s+/g, ' ');
      const underGroupId = parseInt(body.underGroupId, 10);
      const customerId = parseInt(body.customerId, 10);
      const customerCode = String(body.customerCode || '').trim();
      const customerToken = String(body.customerToken || '').trim();
      const quality = String(body.quality || '').trim();

      if (!customerId) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Kripya Register Customer select karein.' }));
        return;
      }
      const customer = db.prepare('SELECT id, mobile_number FROM customers WHERE id = ?').get(customerId);
      if (!customer) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Customer nahi mila.' }));
        return;
      }
      if (!name) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Ledger Name zaroori hai.' }));
        return;
      }
      const group = db.prepare('SELECT id, group_name FROM groups WHERE id = ?').get(underGroupId);
      if (!group) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Kripya valid Under Group select karein.' }));
        return;
      }

      const perBalesTakha = parseInt(body.perBalesTakha, 10);

      if (String(group.group_name || '').toLowerCase().includes('quality') &&
          (!Number.isFinite(perBalesTakha) || perBalesTakha < 0)) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Quality group ke liye Per Bales Takha zaroori hai.' }));
        return;
      }

      const createdAt = typeof getISTTimestamp === 'function' ? getISTTimestamp() : new Date().toISOString();
      const result = db.prepare(`
        INSERT INTO ledgers (ledger_name, under_group_id, customer_id, per_bales_takha, created_at)
        VALUES (?, ?, ?, ?, ?)
      `).run(name, underGroupId, customerId,
        Number.isFinite(perBalesTakha) ? perBalesTakha : null, createdAt);

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: `Ledger "${name}" create ho gaya — Customer: ${customer.mobile_number}, Under: ${group.group_name}.`,
        data: { id: Number(result.lastInsertRowid), ledger_name: name, customer_mobile: customer.mobile_number, under_group: group.group_name }
      }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: err.message }));
    }
    return;
  }


  // --- API: Admin — Edit / Alter ledger ---
  if (pathname === '/api/admin/ledgers/update' && req.method === 'POST') {
    try {
      const authUser = getAuthUser(req);
      if (!authUser || authUser.role !== 'admin') {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Sirf Admin ledger edit kar sakta hai.' }));
        return;
      }
      const body = await parseJsonBody(req);
      const id = parseInt(body.id, 10);
      const customerId = parseInt(body.customerId, 10);
      const ledgerName = String(body.ledgerName || '').trim();
      const underGroupId = parseInt(body.underGroupId, 10);
      const perBalesTakha = parseInt(body.perBalesTakha, 10);

      const ledger = db.prepare('SELECT id, ledger_name FROM ledgers WHERE id = ?').get(id);
      if (!ledger) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Ledger nahi mila.' }));
        return;
      }
      const customer = db.prepare('SELECT id, customer_name FROM customers WHERE id = ?').get(customerId);
      if (!customer || !ledgerName) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Customer aur Ledger Name zaroori hain.' }));
        return;
      }
      const group = db.prepare('SELECT id, group_name FROM groups WHERE id = ?').get(underGroupId);
      if (!group) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Kripya valid Under Group select karein.' }));
        return;
      }
      if (String(group.group_name || '').toLowerCase().includes('quality') &&
          (!Number.isFinite(perBalesTakha) || perBalesTakha < 0)) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Quality group ke liye Per Bales Takha zaroori hai.' }));
        return;
      }

      db.prepare(`
        UPDATE ledgers SET ledger_name=?, customer_id=?, under_group_id=?, per_bales_takha=? WHERE id=?
      `).run(ledgerName, customerId, underGroupId, Number.isFinite(perBalesTakha) ? perBalesTakha : null, id);

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, message: `Ledger "${ledgerName}" update ho gaya.` }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: err.message }));
    }
    return;
  }

  // --- API: Admin — delete a Ledger (only by Admin, with record check) ---
  if (pathname === '/api/admin/ledgers/delete' && req.method === 'POST') {
    try {
      const authUser = getAuthUser(req);
      if (!authUser || authUser.role !== 'admin') {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Sirf Admin ledger delete kar sakta hai.' }));
        return;
      }

      const { ledgerId } = await parseJsonBody(req);
      const id = parseInt(ledgerId, 10);
      const ledger = db.prepare('SELECT id, ledger_name, customer_id FROM ledgers WHERE id = ?').get(id);
      if (!ledger) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Ledger nahi mila.' }));
        return;
      }

      // Poore database me check — is ledger ke under koi record toh nahi
      const blockedBy = [];
      if (db.prepare('SELECT 1 FROM ledger_records WHERE ledger_id = ? LIMIT 1').get(id)) {
        blockedBy.push('Ledger Record');
      }

      // Inward entries is ledger name ko customer_code / customer_token / quality me use karti hain
      const inwardUsed = db.prepare(`
        SELECT 1 FROM inward_entries
        WHERE customer_id = ? AND (customer_code = ? OR customer_token = ? OR quality = ?)
        LIMIT 1
      `).get(ledger.customer_id, ledger.ledger_name, ledger.ledger_name, ledger.ledger_name);
      if (inwardUsed) blockedBy.push('Inward Record');

      if (blockedBy.length) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: false,
          message: `Cannot delete "${ledger.ledger_name}" because it's assign severals records.`,
          blockedBy
        }));
        return;
      }

      db.prepare('DELETE FROM ledgers WHERE id = ?').run(id);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, message: `Ledger "${ledger.ledger_name}" delete ho gaya.` }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: err.message }));
    }
    return;
  }

  // --- API: INWARD meta (date/time + next inward no + customers) ---
  if (pathname === '/api/inward/meta' && req.method === 'GET') {
    const authUser = getAuthUser(req);
    if (!authUser || authUser.role !== 'admin') {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Access denied.' }));
      return;
    }

    const customers = db.prepare(`
      SELECT c.id, c.mobile_number, c.customer_name, g.group_name AS under_group
      FROM customers c
      JOIN groups g ON g.id = c.under_group_id
      WHERE g.default_master = 'Inward Group'
      ORDER BY c.mobile_number ASC
    `).all();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: true,
      data: { nowIST: getISTInwardDateTime(), nextInwardNo: generateInwardNo(), customers }
    }));
    return;
  }

  // --- API: INWARD ledger options for selected customer (Code/Token/Quality) ---
  if (pathname === '/api/inward/ledger-options' && req.method === 'GET') {
    const authUser = getAuthUser(req);
    if (!authUser || authUser.role !== 'admin') {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Access denied.' }));
      return;
    }
    const customerId = parseInt(url.searchParams.get('customerId'), 10);
    if (!customerId) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Customer ID zaroori hai.' }));
      return;
    }
    const rows = db.prepare(`
      SELECT l.ledger_name, g.group_name, l.per_bales_takha
      FROM ledgers l
      LEFT JOIN groups g ON g.id = l.under_group_id
      WHERE l.customer_id = ? AND g.default_master = 'Inward Group' ORDER BY l.id DESC LIMIT 200
    `).all(customerId);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: rows }));
    return;
  }

  // --- API: INWARD add (date/time + inward no + bales) ---
  if (pathname === '/api/inward/add' && req.method === 'POST') {
    try {
      const authUser = getAuthUser(req);
      if (!authUser || authUser.role !== 'admin') {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Access denied.' }));
        return;
      }

      const body = await parseJsonBody(req);
      const customerId = parseInt(body.customerId, 10);
      const customerCode = String(body.customerCode || '').trim();
      const customerToken = String(body.customerToken || '').trim();
      const quality = String(body.quality || '').trim();
      const totalTakha = parseInt(body.totalTakha, 10);
      const baleList = Array.isArray(body.baleNumbers)
        ? body.baleNumbers.map((v) => String(v).trim()).filter(Boolean)
        : [];

      if (!customerId || !customerCode || !customerToken || !quality) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Customer, Code, Token aur Quality zaroori hain.' }));
        return;
      }
      if (baleList.length < 1 || baleList.length > 30) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Bale Numbers 1 se 30 ke beech honi chahiye.' }));
        return;
      }
      const customer = db.prepare('SELECT id, customer_name FROM customers WHERE id = ?').get(customerId);
      if (!customer) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Customer nahi mila.' }));
        return;
      }

      const inwardNo = generateInwardNo();
      const nowIST = getISTInwardDateTime();
      const result = db.prepare(`
        INSERT INTO inward_entries
          (inward_no, inward_at, customer_id, customer_name, customer_code, customer_token, quality, total_takha, total_bales)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(inwardNo, nowIST, customerId, customer.customer_name || '', customerCode, customerToken, quality,
        Number.isFinite(totalTakha) ? totalTakha : 0, baleList.length);

      const insertBale = db.prepare('INSERT INTO inward_bales (inward_id, bale_number) VALUES (?, ?)');
      baleList.forEach((bale) => insertBale.run(Number(result.lastInsertRowid), bale));

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: `Inward ${inwardNo} save ho gaya — ${baleList.length} bale(s).`,
        data: { inwardNo, inwardAt: nowIST, totalBales: baleList.length, bales: baleList }
      }));
    } catch (err) {
      const isUnique = String(err.message || '').includes('UNIQUE constraint failed');
      res.writeHead(isUnique ? 400 : 500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: false,
        message: isUnique ? 'Duplicate inward number ya bale number.' : err.message
      }));
    }
    return;
  }

  // --- API: INWARD update (Edit / Alter) ---
  if (pathname === '/api/inward/update' && req.method === 'POST') {
    try {
      const authUser = getAuthUser(req);
      if (!authUser || authUser.role !== 'admin') {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Access denied.' }));
        return;
      }

      const body = await parseJsonBody(req);
      const id = parseInt(body.id, 10);
      const customerId = parseInt(body.customerId, 10);
      const customerCode = String(body.customerCode || '').trim();
      const customerToken = String(body.customerToken || '').trim();
      const quality = String(body.quality || '').trim();
      const totalTakha = parseInt(body.totalTakha, 10);
      const baleList = Array.isArray(body.baleNumbers)
        ? body.baleNumbers.map((v) => String(v).trim()).filter(Boolean)
        : [];

      const entry = db.prepare('SELECT * FROM inward_entries WHERE id = ?').get(id);
      if (!entry) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Inward entry nahi mila.' }));
        return;
      }
      if (baleList.length < 1 || baleList.length > 30) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Bale Numbers 1 se 30 ke beech honi chahiye.' }));
        return;
      }
      const customer = db.prepare('SELECT id, customer_name FROM customers WHERE id = ?').get(customerId);
      if (!customer) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Customer nahi mila.' }));
        return;
      }

      db.prepare(`
        UPDATE inward_entries
        SET customer_id = ?, customer_name = ?, customer_code = ?, customer_token = ?,
            quality = ?, total_takha = ?, total_bales = ?
        WHERE id = ?
      `).run(customerId, customer.customer_name || '', customerCode, customerToken,
        quality, Number.isFinite(totalTakha) ? totalTakha : 0, baleList.length, id);

      db.prepare('DELETE FROM inward_bales WHERE inward_id = ?').run(id);
      const insertBale = db.prepare('INSERT INTO inward_bales (inward_id, bale_number) VALUES (?, ?)');
      baleList.forEach((bale) => insertBale.run(id, bale));

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: `Inward ${entry.inward_no} update ho gaya — ${baleList.length} bale(s).`
      }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: err.message }));
    }
    return;
  }

  // --- API: ADMIN — Godown arrival confirm (Admin confirm karega) ---
  if (pathname === '/api/inward/confirm-godown' && req.method === 'POST') {
    const authUser = getAuthUser(req);
    if (!authUser || authUser.role !== 'admin') {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Sirf Admin godown confirm kar sakta hai.' }));
      return;
    }
    const body = await parseJsonBody(req);
    const id = parseInt(body.id, 10);
    const entry = db.prepare('SELECT id, inward_no FROM inward_entries WHERE id = ?').get(id);
    if (!entry) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Inward entry nahi mila.' }));
      return;
    }
    const by = authUser.full_name || authUser.identifier || 'Admin';
    db.prepare(`
      UPDATE inward_entries SET godown_confirmed = 1, godown_confirmed_at = ?, godown_confirmed_by = ?
      WHERE id = ?
    `).run(getISTInwardDateTime(), by, id);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, message: `Inward ${entry.inward_no} godown arrival confirm ho gaya — ab Packing Order ready hai.` }));
    return;
  }

  // --- API: ADMIN/EMPLOYEE — Packing Orders (confirmed inward bales to pack) ---
  if (pathname === '/api/packing-orders' && req.method === 'GET') {
    const authUser = getAuthUser(req);
    if (!authUser || !['admin', 'employee'].includes(authUser.role)) {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Access denied.' }));
      return;
    }
    const rows = db.prepare(`
      SELECT i.*, c.mobile_number
      FROM inward_entries i LEFT JOIN customers c ON c.id = i.customer_id
      WHERE i.godown_confirmed = 1 AND i.status <> 'Delivered to Transport'
      ORDER BY i.id DESC LIMIT 200
    `).all();
    const baleStmt = db.prepare(`
      SELECT b.id, b.bale_number, b.packed, b.packed_at, b.packed_by
      FROM inward_bales b
      WHERE b.inward_id = ?
        AND NOT EXISTS (SELECT 1 FROM outward_bales ob JOIN outward_entries o ON o.id = ob.outward_id
                        WHERE ob.bale_number = b.bale_number AND o.customer_id = ?)
      ORDER BY b.id
    `);
    const data = rows.map((r) => {
      const bales = baleStmt.all(r.id, r.customer_id).map((b) => ({
        id: b.id, number: String(b.bale_number || ''), packed: !!b.packed,
        packed_at: b.packed_at || null, packed_by: b.packed_by || null
      }));
      const pending = bales.filter((b) => !b.packed);
      return {
        ...r,
        bales,
        pending_bales: pending.map((b) => b.number).join(', '),
        pending_count: pending.length,
        total_count: bales.length,
        all_packed: bales.length > 0 && pending.length === 0
      };
    }).filter((r) => r.pending_count > 0);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data }));
    return;
  }

  // --- API: ADMIN/EMPLOYEE — mark one bale packed (red + lock) ---
  if (pathname === '/api/packing-orders/pack' && req.method === 'POST') {
    const authUser = getAuthUser(req);
    if (!authUser || !['admin', 'employee'].includes(authUser.role)) {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Access denied.' }));
      return;
    }
    const body = await parseJsonBody(req);
    const id = parseInt(body.id, 10);
    const bale = db.prepare(`
      SELECT b.id, b.inward_id, b.bale_number, b.packed, i.godown_confirmed
      FROM inward_bales b JOIN inward_entries i ON i.id = b.inward_id
      WHERE b.id = ?
    `).get(id);
    if (!bale || !bale.godown_confirmed) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Bale nahi mila ya godown confirm nahi hua.' }));
      return;
    }
    if (bale.packed) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, already: true, message: 'Bale pehle se packed hai.' }));
      return;
    }
    const by = authUser.full_name || authUser.identifier || 'Employee';
    db.prepare('UPDATE inward_bales SET packed = 1, packed_at = ?, packed_by = ? WHERE id = ?')
      .run(getISTInwardDateTime(), by, id);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, message: `Bale ${bale.bale_number} packed aur lock ho gaya.` }));
    return;
  }

  // --- API: INWARD delete ---
  if (pathname === '/api/inward/delete' && req.method === 'POST') {
    try {
      const authUser = getAuthUser(req);
      if (!authUser || authUser.role !== 'admin') {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Access denied.' }));
        return;
      }
      const { id } = await parseJsonBody(req);
      const inwardId = parseInt(id, 10);
      const entry = db.prepare('SELECT id, inward_no FROM inward_entries WHERE id = ?').get(inwardId);
      if (!entry) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Inward entry nahi mila.' }));
        return;
      }
      db.prepare('DELETE FROM inward_bales WHERE inward_id = ?').run(inwardId);
      db.prepare('DELETE FROM inward_entries WHERE id = ?').run(inwardId);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, message: `Inward ${entry.inward_no} delete ho gaya.` }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: err.message }));
    }
    return;
  }

  // --- API: OUTWARD options (Inwarded-only fields + Ledger-created transport fields) ---
  if (pathname === '/api/outward/options' && req.method === 'GET') {
    const authUser = getAuthUser(req);
    if (!authUser || !['admin', 'employee'].includes(authUser.role)) {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Access denied.' }));
      return;
    }

    const customerId = parseInt(url.searchParams.get('customerId'), 10);
    const code = String(url.searchParams.get('code') || '').trim();
    const token = String(url.searchParams.get('token') || '').trim();
    const quality = String(url.searchParams.get('quality') || '').trim();
    // Customer Name → Code / Token / Quality: sirf Inward-master groups ki LEDGERS
    const inwardLedgerRows = db.prepare(`
      SELECT l.ledger_name, g.group_name, l.per_bales_takha, l.customer_id
      FROM ledgers l
      JOIN groups g ON g.id = l.under_group_id
      WHERE g.default_master = 'Inward Group'
      ORDER BY l.id DESC
    `).all();
    const scopedLedgers = customerId
      ? inwardLedgerRows.filter((r) => String(r.customer_id) === String(customerId))
      : [];
    const baleWhere = [];
    const baleParams = [];
    if (customerId) { baleWhere.push('i.customer_id = ?'); baleParams.push(customerId); }
    if (code) { baleWhere.push('i.customer_code = ?'); baleParams.push(code); }
    if (token) { baleWhere.push('i.customer_token = ?'); baleParams.push(token); }
    if (quality) { baleWhere.push('i.quality = ?'); baleParams.push(quality); }
    // Sirf woh bales jo abhi tak kisi outward me delivered nahi hue (usse customer ke liye)
    const notDelivered = `NOT EXISTS (
      SELECT 1 FROM outward_bales ob
      JOIN outward_entries o ON o.id = ob.outward_id
      WHERE ob.bale_number = b.bale_number AND o.customer_id = i.customer_id
    )`;
    baleWhere.push(notDelivered);
    const baleWhereSql = baleWhere.length ? 'WHERE ' + baleWhere.join(' AND ') : '';
    const baleRows = customerId ? db.prepare(`
      SELECT DISTINCT b.bale_number
      FROM inward_bales b
      JOIN inward_entries i ON i.id = b.inward_id
      ${baleWhereSql}
      ORDER BY b.bale_number
    `).all(...baleParams) : [];
    const allBaleRows = baleRows;
    const ledgerRows = db.prepare(`
      SELECT l.ledger_name, g.group_name
      FROM ledgers l LEFT JOIN groups g ON g.id = l.under_group_id
      WHERE g.default_master = 'Outward Group'
        AND g.group_name IN ('Transport', 'Tempo Numbers', 'Transport Hammal')
      ORDER BY g.group_name, l.id
    `).all();

    const unique = (arr) => [...new Set(arr.map((v) => String(v || '').trim()).filter(Boolean))];
    const ledgerNames = (groupCheck) => unique(scopedLedgers.filter(groupCheck).map((r) => r.ledger_name));
    const qualityTakha = {};
    scopedLedgers.forEach((r) => {
      if (!String(r.group_name || '').toLowerCase().includes('quality')) return;
      if (r.ledger_name && qualityTakha[r.ledger_name] == null) {
        qualityTakha[r.ledger_name] = Number(r.per_bales_takha || 0);
      }
    });

    const byGroup = (name) => unique(ledgerRows.filter((r) => r.group_name === name).map((r) => r.ledger_name));

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: true,
      data: {
        codes: ledgerNames((r) => String(r.group_name || '') === 'Customer Code'),
        tokens: ledgerNames((r) => String(r.group_name || '') === 'Customer Token'),
        qualities: ledgerNames((r) => String(r.group_name || '').toLowerCase().includes('quality')),
        qualityTakha,
        bales: unique(baleRows.map((r) => r.bale_number)),
        allBales: unique(allBaleRows.map((r) => r.bale_number)),
        transports: byGroup('Transport'),
        tempos: byGroup('Tempo Numbers'),
        hammals: byGroup('Transport Hammal')
      }
    }));
    return;
  }

  // --- API: ADMIN — Badge share count (kitni baar share kiya) ---
  if (pathname === '/api/outward/badge-share' && req.method === 'POST') {
    const authUser = getAuthUser(req);
    if (!authUser || authUser.role !== 'admin') {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Sirf Admin badge share kar sakta hai.' }));
      return;
    }
    const body = await parseJsonBody(req);
    const id = parseInt(body.sourceInwardId || body.id, 10);
    const entry = db.prepare('SELECT id, inward_no FROM inward_entries WHERE id = ?').get(id);
    if (!entry) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Record nahi mila.' }));
      return;
    }
    const by = authUser.full_name || authUser.identifier || 'Admin';
    db.prepare(`
      UPDATE inward_entries
      SET badge_share_count = COALESCE(badge_share_count, 0) + 1,
          badge_last_shared_at = ?, badge_last_shared_by = ?
      WHERE id = ?
    `).run(getISTInwardDateTime(), by, id);
    const count = db.prepare('SELECT badge_share_count AS c FROM inward_entries WHERE id = ?').get(id).c;
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, message: `Badge share count: ${count}`, share_count: count }));
    return;
  }

  // --- API: OUTWARD — Packed records (Packing Orders se outward banane ke liye) ---
  if (pathname === '/api/outward/packed-orders' && req.method === 'GET') {
    const authUser = getAuthUser(req);
    if (!authUser || !['admin', 'employee'].includes(authUser.role)) {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Access denied.' }));
      return;
    }
    const rows = db.prepare(`
      SELECT i.*, c.mobile_number
      FROM inward_entries i LEFT JOIN customers c ON c.id = i.customer_id
      WHERE i.godown_confirmed = 1
      ORDER BY i.id DESC LIMIT 200
    `).all();
    const baleStmt = db.prepare(`
      SELECT b.id, b.bale_number, b.packed_by,
        EXISTS (SELECT 1 FROM outward_bales ob JOIN outward_entries o ON o.id = ob.outward_id
                WHERE ob.bale_number = b.bale_number AND o.customer_id = ?) AS locked
      FROM inward_bales b
      WHERE b.inward_id = ? AND b.packed = 1
      ORDER BY b.id
    `);
    const allStmt = db.prepare('SELECT bale_number FROM inward_bales WHERE inward_id = ? ORDER BY id');
    const tripStmt = db.prepare(`
      SELECT o.outward_no, o.outward_at, o.transport, o.tempo_number, o.transport_hammal,
             (SELECT GROUP_CONCAT(b.bale_number, ', ') FROM outward_bales b WHERE b.outward_id = o.id) AS bale_numbers
      FROM outward_entries o WHERE o.source_inward_id = ? AND o.customer_id = ? ORDER BY o.id
    `);
    const data = rows.map((r) => {
      const packedBales = baleStmt.all(r.customer_id, r.id).map((b) => ({
        id: b.id, number: String(b.bale_number || ''), packed_by: b.packed_by || null, locked: !!b.locked
      }));
      const available = packedBales.filter((b) => !b.locked);
      const total = allStmt.all(r.id).length;
      return {
        id: r.id, inward_no: r.inward_no, inward_at: r.inward_at,
        customer_id: r.customer_id, customer_name: r.customer_name || null, mobile_number: r.mobile_number || null,
        customer_code: r.customer_code || null, customer_token: r.customer_token || null,
        quality: r.quality || null, total_takha: r.total_takha, total_bales: r.total_bales,
        bales: packedBales, packed_count: available.length, locked_count: packedBales.length - available.length,
        total_count: total, all_packed: total > 0 && packedBales.length >= total,
        share_count: r.badge_share_count || 0,
        last_shared_at: r.badge_last_shared_at || null,
        last_shared_by: r.badge_last_shared_by || null,
        trips: (function () {
          const seen = new Set();
          return tripStmt.all(r.id, r.customer_id).map((t) => {
            const bales = String(t.bale_numbers || '').split(',').map((s) => s.trim()).filter(Boolean)
              .filter((n) => !seen.has(n));
            bales.forEach((n) => seen.add(n));
            return { ...t, bale_numbers: bales.join(', ') };
          }).filter((t) => t.bale_numbers);
        })()
      };
    }).filter((r) => r.packed_count > 0 || (r.trips || []).length > 0);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data }));
    return;
  }

  // --- API: OUTWARD meta (date/time + next outward no + customers) ---
  if (pathname === '/api/outward/meta' && req.method === 'GET') {
    const authUser = getAuthUser(req);
    if (!authUser || !['admin', 'employee'].includes(authUser.role)) {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Access denied.' }));
      return;
    }
    // Outward card ka Customer Name bhi Inward-master ledgers se (rule 15.51)
    const customers = db.prepare(`
      SELECT c.id, c.mobile_number, c.customer_name, MIN(g.group_name) AS under_group
      FROM ledgers l
      JOIN groups g ON g.id = l.under_group_id AND g.default_master = 'Inward Group'
      JOIN customers c ON c.id = l.customer_id
      GROUP BY c.id, c.mobile_number, c.customer_name
      ORDER BY c.mobile_number ASC
    `).all();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: true,
      data: { nowIST: getISTInwardDateTime(), nextOutwardNo: generateOutwardNo(), customers }
    }));
    return;
  }

  // --- API: OUTWARD ledger options for selected customer (Code/Token/Quality + Takha) ---
  if (pathname === '/api/outward/ledger-options' && req.method === 'GET') {
    const authUser = getAuthUser(req);
    if (!authUser || !['admin', 'employee'].includes(authUser.role)) {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Access denied.' }));
      return;
    }
    const customerId = parseInt(url.searchParams.get('customerId'), 10);
    if (!customerId) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Customer ID zaroori hai.' }));
      return;
    }
    const rows = db.prepare(`
      SELECT l.ledger_name, g.group_name, l.per_bales_takha
      FROM ledgers l LEFT JOIN groups g ON g.id = l.under_group_id
      WHERE l.customer_id = ? AND g.default_master = 'Outward Group' ORDER BY l.id DESC LIMIT 200
    `).all(customerId);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: rows }));
    return;
  }

  // --- API: OUTWARD add ---
  if (pathname === '/api/outward/add' && req.method === 'POST') {
    try {
      const authUser = getAuthUser(req);
      if (!authUser || !['admin', 'employee'].includes(authUser.role)) {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Access denied.' }));
        return;
      }
      const body = await parseJsonBody(req);
      const sourceInwardId = parseInt(body.sourceInwardId, 10);
      let customerId = parseInt(body.customerId, 10);
      let customerCode = String(body.customerCode || '').trim();
      let customerToken = String(body.customerToken || '').trim();
      let quality = String(body.quality || '').trim();
      let totalTakha = parseInt(body.totalTakha, 10);
      const baleList = Array.isArray(body.baleNumbers)
        ? [...new Set(body.baleNumbers.map((v) => String(v).trim()).filter(Boolean))] : [];

      // Naya flow: Packing Order (packed inward record) se sab top fields auto
      if (sourceInwardId) {
        const src = db.prepare('SELECT * FROM inward_entries WHERE id = ?').get(sourceInwardId);
        if (!src || !src.godown_confirmed) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Packed record nahi mila ya godown confirm nahi hua.' }));
          return;
        }
        customerId = src.customer_id;
        customerCode = String(src.customer_code || '');
        customerToken = String(src.customer_token || '');
        quality = String(src.quality || '');
        totalTakha = parseInt(src.total_takha, 10);
        const validBales = db.prepare(`
          SELECT b.bale_number FROM inward_bales b
          WHERE b.inward_id = ? AND b.packed = 1
            AND NOT EXISTS (SELECT 1 FROM outward_bales ob JOIN outward_entries o ON o.id = ob.outward_id
                            WHERE ob.bale_number = b.bale_number AND o.customer_id = ?)
        `).all(sourceInwardId, customerId).map((b) => String(b.bale_number).trim());
        if (!baleList.length || baleList.some((b) => !validBales.includes(b))) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Sirf packed bales hi outward me bheji ja sakti hain.' }));
          return;
        }
      }

      if (!customerId || !customerCode || !customerToken || !quality) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Customer, Code, Token aur Quality zaroori hain.' }));
        return;
      }
      if (baleList.length < 1 || baleList.length > 30) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Bale Numbers 1 se 30 ke beech honi chahiye.' }));
        return;
      }
      const customer = db.prepare('SELECT id, customer_name FROM customers WHERE id = ?').get(customerId);
      if (!customer) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Customer nahi mila.' }));
        return;
      }

      const transport = String(body.transport || '').trim();
      const tempoNumber = String(body.tempoNumber || '').trim();
      const transportHammal = String(body.transportHammal || '').trim();
      const outwardNo = generateOutwardNo();
      const nowIST = getISTInwardDateTime();
      const result = db.prepare(`
        INSERT INTO outward_entries
          (outward_no, outward_at, customer_id, customer_name, customer_code, customer_token, quality,
           total_takha, total_bales, transport, tempo_number, transport_hammal, source_inward_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(outwardNo, nowIST, customerId, customer.customer_name || '', customerCode, customerToken,
        quality, Number.isFinite(totalTakha) ? totalTakha : 0, baleList.length,
        transport || null, tempoNumber || null, transportHammal || null, sourceInwardId || null);

      const insertBale = db.prepare('INSERT INTO outward_bales (outward_id, bale_number) VALUES (?, ?)');
      baleList.forEach((bale) => insertBale.run(Number(result.lastInsertRowid), bale));
      syncInwardDeliveryStatus();

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: `Outward ${outwardNo} save ho gaya — ${baleList.length} bale(s).`,
        data: { outwardNo, outwardAt: nowIST, totalBales: baleList.length, bales: baleList }
      }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: err.message }));
    }
    return;
  }

  // --- API: OUTWARD update ---
  if (pathname === '/api/outward/update' && req.method === 'POST') {
    try {
      const authUser = getAuthUser(req);
      if (!authUser || !['admin', 'employee'].includes(authUser.role)) {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Access denied.' }));
        return;
      }
      const body = await parseJsonBody(req);
      const id = parseInt(body.id, 10);
      const customerId = parseInt(body.customerId, 10);
      const customerCode = String(body.customerCode || '').trim();
      const customerToken = String(body.customerToken || '').trim();
      const quality = String(body.quality || '').trim();
      const totalTakha = parseInt(body.totalTakha, 10);
      const baleList = Array.isArray(body.baleNumbers)
        ? body.baleNumbers.map((v) => String(v).trim()).filter(Boolean) : [];
      const entry = db.prepare('SELECT * FROM outward_entries WHERE id = ?').get(id);
      if (!entry) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Outward entry nahi mila.' }));
        return;
      }
      if (baleList.length < 1 || baleList.length > 30) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Bale Numbers 1 se 30 ke beech honi chahiye.' }));
        return;
      }
      const customer = db.prepare('SELECT id, customer_name FROM customers WHERE id = ?').get(customerId);
      if (!customer) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Customer nahi mila.' }));
        return;
      }
      const transport = String(body.transport || '').trim();
      const tempoNumber = String(body.tempoNumber || '').trim();
      const transportHammal = String(body.transportHammal || '').trim();
      db.prepare(`
        UPDATE outward_entries SET customer_id=?, customer_name=?, customer_code=?, customer_token=?,
          quality=?, total_takha=?, total_bales=?, transport=?, tempo_number=?, transport_hammal=? WHERE id=?
      `).run(customerId, customer.customer_name || '', customerCode, customerToken, quality,
        Number.isFinite(totalTakha) ? totalTakha : 0, baleList.length,
        transport || null, tempoNumber || null, transportHammal || null, id);
      db.prepare('DELETE FROM outward_bales WHERE outward_id = ?').run(id);
      const insertBale = db.prepare('INSERT INTO outward_bales (outward_id, bale_number) VALUES (?, ?)');
      baleList.forEach((bale) => insertBale.run(id, bale));
      syncInwardDeliveryStatus();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, message: `Outward ${entry.outward_no} update ho gaya.` }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: err.message }));
    }
    return;
  }

  // --- API: OUTWARD delete ---
  if (pathname === '/api/outward/delete' && req.method === 'POST') {
    try {
      const authUser = getAuthUser(req);
      if (!authUser || !['admin', 'employee'].includes(authUser.role)) {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Access denied.' }));
        return;
      }
      const { id } = await parseJsonBody(req);
      const outwardId = parseInt(id, 10);
      const entry = db.prepare('SELECT id, outward_no FROM outward_entries WHERE id = ?').get(outwardId);
      if (!entry) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Outward entry nahi mila.' }));
        return;
      }
      db.prepare('DELETE FROM outward_bales WHERE outward_id = ?').run(outwardId);
      db.prepare('DELETE FROM outward_entries WHERE id = ?').run(outwardId);
      syncInwardDeliveryStatus();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, message: `Outward ${entry.outward_no} delete ho gaya. Inward record aur bales safe hain — bales wapas Packing Orders me aa gayi.` }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: err.message }));
    }
    return;
  }

  // --- API: OUTWARD list ---
  if (pathname === '/api/outward/list' && req.method === 'GET') {
    const authUser = getAuthUser(req);
    if (!authUser || !['admin', 'employee'].includes(authUser.role)) {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Access denied.' }));
      return;
    }
    const rows = db.prepare(`
      SELECT o.*, c.mobile_number, i.inward_no AS source_inward_no,
        (SELECT GROUP_CONCAT(b.bale_number, ', ') FROM outward_bales b WHERE b.outward_id = o.id) AS bale_numbers
      FROM outward_entries o LEFT JOIN customers c ON c.id = o.customer_id
      LEFT JOIN inward_entries i ON i.id = o.source_inward_id
      ORDER BY o.id DESC LIMIT 200
    `).all();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: rows }));
    return;
  }

  // --- API: INWARD list ---
  if (pathname === '/api/inward/list' && req.method === 'GET') {
    const authUser = getAuthUser(req);
    if (!authUser || authUser.role !== 'admin') {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Access denied.' }));
      return;
    }
    syncInwardDeliveryStatus();
    const rows = db.prepare(`
      SELECT i.*, c.mobile_number,
             (SELECT GROUP_CONCAT(b.bale_number, ', ') FROM inward_bales b WHERE b.inward_id = i.id) AS bale_numbers
      FROM inward_entries i LEFT JOIN customers c ON c.id = i.customer_id
      ORDER BY i.id DESC LIMIT 200
    `).all();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: rows }));
    return;
  }

  // --- API: CUSTOMER — apna hi E-Statement (bank-style) ---
  if (pathname === '/api/customer/statement' && req.method === 'GET') {
    const authUser = getAuthUser(req);
    if (!authUser || authUser.role !== 'customer') {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Sirf Registered Customer apna statement dekh sakta hai.' }));
      return;
    }
    const customer = db.prepare('SELECT * FROM customers WHERE mobile_number = ?').get(authUser.identifier);
    if (!customer) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Customer record nahi mila.' }));
      return;
    }
    const inward = db.prepare(`
      SELECT i.*, (SELECT GROUP_CONCAT(b.bale_number, ', ') FROM inward_bales b WHERE b.inward_id = i.id) AS bale_numbers
      FROM inward_entries i WHERE i.customer_id = ? ORDER BY i.id
    `).all(customer.id);
    const outward = db.prepare(`
      SELECT o.*, (SELECT GROUP_CONCAT(b.bale_number, ', ') FROM outward_bales b WHERE b.outward_id = o.id) AS bale_numbers
      FROM outward_entries o WHERE o.customer_id = ? ORDER BY o.id
    `).all(customer.id);
    const trips = db.prepare(`
      SELECT o.outward_no, o.outward_at,
             (SELECT GROUP_CONCAT(b.bale_number, ', ') FROM outward_bales b WHERE b.outward_id = o.id) AS bale_numbers
      FROM outward_entries o WHERE o.customer_id = ? ORDER BY o.id
    `).all(customer.id);
    const firm = db.prepare('SELECT * FROM firms WHERE id = ?').get(authUser.firm_id || 1) || db.prepare('SELECT * FROM firms ORDER BY id LIMIT 1').get() || {};
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: { customer, firm, inward, outward, trips } }));
    return;
  }

  // --- API: ADMIN ONLY - Clear Test Customer Data (Post-Project Reset) ---
  if (pathname === '/api/admin/clear-test-customers' && req.method === 'POST') {
    try {
      const authUser = getAuthUser(req);
      if (!authUser || authUser.role !== 'admin') {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Only Admins can clear testing customer data.' }));
        return;
      }

      db.exec(`
        DELETE FROM auth_sessions WHERE user_id IN (SELECT id FROM users WHERE role = 'customer');
        DELETE FROM users WHERE role = 'customer';
      `);

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, message: 'Tamam testing customer login records clear ho gaye!' }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
    return;
  }

  // --- API: Admin — Edit / Alter customer (customers table) ---
  if (pathname === '/api/admin/customers/update' && req.method === 'POST') {
    try {
      const authUser = getAuthUser(req);
      if (!authUser || authUser.role !== 'admin') {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Sirf Admin customer edit kar sakta hai.' }));
        return;
      }

      const body = await parseJsonBody(req);
      const id = parseInt(body.customerId, 10);
      const customerName = String(body.customerName || '').trim();
      const mobile = String(body.mobileNumber || '').trim();
      const underGroupId = parseInt(body.underGroupId, 10);
      const password = String(body.password || '').trim();
      const address = String(body.address || '').trim();

      if (!id || !customerName || !/^\d{10}$/.test(mobile)) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Customer ID, Name aur 10-digit mobile zaroori hain.' }));
        return;
      }
      const customer = db.prepare('SELECT id FROM customers WHERE id = ?').get(id);
      if (!customer) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Customer nahi mila.' }));
        return;
      }
      const duplicate = db.prepare('SELECT id FROM customers WHERE mobile_number = ? AND id <> ?').get(mobile, id);
      if (duplicate) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Yeh mobile number doosre customer se already registered hai.' }));
        return;
      }
      const group = db.prepare('SELECT id, group_name FROM groups WHERE id = ?').get(underGroupId);
      if (!group) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Kripya valid Under Group select karein.' }));
        return;
      }

      if (password) {
        db.prepare(`
          UPDATE customers
          SET customer_name = ?, mobile_number = ?, under_group_id = ?, password_hash = ?, address = ?
          WHERE id = ?
        `).run(customerName, mobile, underGroupId, password, address || null, id);
      } else {
        db.prepare(`
          UPDATE customers
          SET customer_name = ?, mobile_number = ?, under_group_id = ?, address = ?
          WHERE id = ?
        `).run(customerName, mobile, underGroupId, address || null, id);
      }

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: `Customer "${customerName}" update ho gaya!`,
        data: { id, customer_name: customerName, mobile_number: mobile, under_group: group.group_name }
      }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: err.message }));
    }
    return;
  }

  // --- API: ADMIN ONLY - List Firms / Licenses ---
  if (pathname === '/api/admin/firms' && req.method === 'GET') {
    try {
      const authUser = getAuthUser(req);
      if (!authUser || authUser.role !== 'admin') {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Only Admins can view firm licenses.' }));
        return;
      }

      const firms = db.prepare('SELECT * FROM firms ORDER BY id DESC').all();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        data: firms,
        brand: getOriginalBrandName(),
        maxLifetime: null
      }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: err.message }));
    }
    return;
  }

  // --- API: ADMIN ONLY - Create Firm / License ---
  if (pathname === '/api/admin/firms' && req.method === 'POST') {
    try {
      const authUser = getAuthUser(req);
      if (!authUser || authUser.role !== 'admin') {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Only Admins can create firm licenses.' }));
        return;
      }

      // Fir/license creation is locked until the lifetime license is paid — owner is exempt
      const licenseStatus = getLicenseStatus(authUser);
      if (!licenseStatus.allowed) {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: false,
          message: 'Firm / License create karne ke liye pehle Lifetime License Amount pay karke application kharidein. (Owner ko ye band nahi hai.)'
        }));
        return;
      }

      const body = await parseJsonBody(req);
      const firmName = String(body.firmName || '').trim();
      const ownerName = String(body.ownerName || '').trim();
      const mobile = String(body.mobile || '').replace(/[\s-]/g, '');
      const email = String(body.email || '').trim();
      const address = String(body.address || '').trim();
      const city = String(body.city || 'Malegaon').trim() || 'Malegaon';
      const gstin = String(body.gstin || '').trim().toUpperCase();
      const licenseType = String(body.licenseType || '').trim();
      const notes = String(body.notes || '').trim();
      const amcDueDate = String(body.amcDueDate || '').trim();

      // --- Protective server-side validation (never trust the browser) ---
      if (firmName.length < 2 || ownerName.length < 2) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Firm ka naam aur owner ka naam zaroori hai (minimum 2 characters).' }));
        return;
      }
      if (!/^[0-9]{10}$/.test(mobile)) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Mobile number 10 digit ka hona chahiye.' }));
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Email format sahi nahi hai.' }));
        return;
      }
      if (!['owner', 'testing', 'lifetime'].includes(licenseType)) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'License type valid nahi hai.' }));
        return;
      }
      if (amcDueDate && !/^\d{4}-\d{2}-\d{2}$/.test(amcDueDate)) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'AMC due date YYYY-MM-DD format mein honi chahiye.' }));
        return;
      }

      const duplicate = db.prepare('SELECT id FROM firms WHERE mobile = ? AND status != ?').get(mobile, 'expired');
      if (duplicate) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Is mobile number par pehle se ek active firm license hai.' }));
        return;
      }

      // Owner & Testing firms are ALWAYS free. Only Lifetime can carry fees.
      const isFreeType = licenseType === 'owner' || licenseType === 'testing';
      const licenseFee = isFreeType ? 0 : Math.max(0, parseInt(body.licenseFee, 10) || 0);
      const amcFee = isFreeType ? 0 : Math.max(0, parseInt(body.amcFee, 10) || 0);

      // Brand name is permanently locked to the original system brand.
      const brandName = getOriginalBrandName();
      const licenseKey = generateLicenseKey();

      const insert = db.prepare(`
        INSERT INTO firms
          (firm_name, owner_name, mobile, email, address, city, gstin, license_type,
           license_key, brand_name, brand_locked, license_fee, amc_fee, amc_due_date,
           status, notes, created_by)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, 'active', ?, ?)
      `);
      insert.run(
        firmName, ownerName, mobile, email || null, address || null, city, gstin || null,
        licenseType, licenseKey, brandName, licenseFee, amcFee, amcDueDate || null,
        notes || null, authUser.id
      );

      const created = db.prepare('SELECT * FROM firms WHERE license_key = ?').get(licenseKey);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: isFreeType
          ? `${licenseType === 'owner' ? 'Owner' : 'Testing'} firm license free of charge create ho gaya!`
          : 'Lifetime firm license create ho gaya!',
        data: created
      }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: err.message.includes('UNIQUE') ? 'License key duplicate ho gayi, dobara try karein.' : err.message }));
    }
    return;
  }

  // --- API: ADMIN ONLY - Toggle Firm License Status ---
  if (pathname === '/api/admin/firms/toggle-status' && req.method === 'POST') {
    try {
      const authUser = getAuthUser(req);
      if (!authUser || authUser.role !== 'admin') {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Only Admins can change license status.' }));
        return;
      }

      const { firmId, newStatus } = await parseJsonBody(req);
      if (!['active', 'suspended'].includes(newStatus)) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Invalid license status.' }));
        return;
      }

      const firm = db.prepare('SELECT id, license_type FROM firms WHERE id = ?').get(firmId);
      if (!firm) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Firm license nahi mila.' }));
        return;
      }

      db.prepare('UPDATE firms SET status = ? WHERE id = ?').run(newStatus, firmId);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: newStatus === 'active' ? 'Firm license activate ho gaya.' : 'Firm license suspend ho gaya.'
      }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: err.message }));
    }
    return;
  }

  // --- STATIC FILES (client/) ---
  let filePath = path.join(CLIENT_DIR, pathname === '/' ? 'index.html' : pathname);

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      filePath = path.join(CLIENT_DIR, 'index.html');
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (readErr, content) => {
      if (readErr) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('500 - Server Internal Error');
        return;
      }
      // Always revalidate so UI fixes show up without stale browser cache
      const isHtml = ext === '.html' || path.extname(filePath) === '';
      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': isHtml
          ? 'no-store, no-cache, must-revalidate, max-age=0'
          : 'no-cache, must-revalidate, max-age=0',
        'Pragma': 'no-cache',
        'Expires': '0'
      });
      res.end(content);
    });
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`\n==================================================`);
  console.log(`🚀 Packing Orbit Server running smoothly!`);
  console.log(`📡 Local Access (Phone): http://localhost:${PORT}`);
  console.log(`🌐 Network Access (PC / Wi-Fi): http://<YOUR_PHONE_IP>:3000`);
  console.log(`💾 Database: SQLite (database/packing_orbit.db)`);
  console.log(`==================================================\n`);
});
