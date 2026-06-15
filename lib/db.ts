import Database from "better-sqlite3";

declare global {
  // eslint-disable-next-line no-var
  var __lumintu_db__: any;
}

const db =
  global.__lumintu_db__ ??
  new Database(
    "database/database.db"
  );

global.__lumintu_db__ = db;

db.pragma("journal_mode = WAL");
db.pragma("synchronous = NORMAL");
db.pragma("busy_timeout = 30000");
db.pragma("foreign_keys = ON");
/*
|--------------------------------------------------------------------------
| PRODUCTS MIGRATION V2
|--------------------------------------------------------------------------
*/

try {
  db.exec(`
    ALTER TABLE products
    ADD COLUMN featured INTEGER DEFAULT 0
  `);
} catch {}

try {
  db.exec(`
    ALTER TABLE products
    ADD COLUMN status TEXT DEFAULT 'published'
  `);
} catch {}

try {
  db.exec(`
    ALTER TABLE products
    ADD COLUMN stock INTEGER DEFAULT 999
  `);
} catch {}

try {
  db.exec(`
    ALTER TABLE products
    ADD COLUMN productType TEXT DEFAULT 'digital'
  `);
} catch {}

try {
  db.exec(`
    ALTER TABLE products
    ADD COLUMN categoryId INTEGER
  `);
} catch {}

try {
  db.exec(`
    ALTER TABLE products
    ADD COLUMN thumbnail TEXT
  `);
} catch {}

try {
  db.exec(`
    ALTER TABLE products
    ADD COLUMN vendorId INTEGER
  `);
} catch {}

try {
  db.exec(`
    ALTER TABLE products
    ADD COLUMN seoTitle TEXT
  `);
} catch {}

try {
  db.exec(`
    ALTER TABLE products
    ADD COLUMN seoDescription TEXT
  `);
} catch {}

try {
  db.exec(`
    ALTER TABLE products
    ADD COLUMN downloadLimit INTEGER DEFAULT 0
  `);
} catch {}

try {
  db.exec(`
    ALTER TABLE products
    ADD COLUMN sku TEXT
  `);
} catch {}

try {
  db.exec(`
    ALTER TABLE products
    ADD COLUMN slug TEXT
  `);
} catch {}

try {
  db.exec(`
    ALTER TABLE products
    ADD COLUMN gallery TEXT
  `);
} catch {}

try {
  db.exec(`
    ALTER TABLE products
    ADD COLUMN updatedAt DATETIME
  `);
} catch {}

/*
|--------------------------------------------------------------------------
| ORDERS
|--------------------------------------------------------------------------
*/

db.exec(`
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  customerName TEXT NOT NULL,
  customerEmail TEXT NOT NULL,

  total REAL NOT NULL,

  status TEXT DEFAULT 'pending',

  midtransOrderId TEXT,
  midtransTransactionId TEXT,
  paymentType TEXT,

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);

db.exec(`
CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  orderId INTEGER NOT NULL,
  productId INTEGER NOT NULL,

  productTitle TEXT NOT NULL,

  price REAL NOT NULL,

  FOREIGN KEY(orderId)
    REFERENCES orders(id)
    ON DELETE CASCADE
)
`);

/*
|--------------------------------------------------------------------------
| MEMBERS
|--------------------------------------------------------------------------
*/

db.exec(`
CREATE TABLE IF NOT EXISTS members (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  name TEXT NOT NULL,

  email TEXT NOT NULL UNIQUE,

  password TEXT NOT NULL,

  role TEXT DEFAULT 'customer',

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);

db.exec(`
CREATE TABLE IF NOT EXISTS member_products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  memberId INTEGER NOT NULL,
  productId INTEGER NOT NULL,

  orderId INTEGER,

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY(memberId)
    REFERENCES members(id)
    ON DELETE CASCADE,

  FOREIGN KEY(productId)
    REFERENCES products(id)
    ON DELETE CASCADE,

  FOREIGN KEY(orderId)
    REFERENCES orders(id)
    ON DELETE SET NULL
)
`);

/*
|--------------------------------------------------------------------------
| LICENSES
|--------------------------------------------------------------------------
*/

db.exec(`
CREATE TABLE IF NOT EXISTS license_keys (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  productId INTEGER NOT NULL,

  memberId INTEGER,

  orderId INTEGER,

  licenseKey TEXT NOT NULL,

  status TEXT DEFAULT 'active',

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY(productId)
    REFERENCES products(id)
    ON DELETE CASCADE,

  FOREIGN KEY(memberId)
    REFERENCES members(id)
    ON DELETE SET NULL,

  FOREIGN KEY(orderId)
    REFERENCES orders(id)
    ON DELETE SET NULL
)
`);

/*
|--------------------------------------------------------------------------
| DOWNLOADS
|--------------------------------------------------------------------------
*/

db.exec(`
CREATE TABLE IF NOT EXISTS downloads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  memberId INTEGER NOT NULL,

  productId INTEGER NOT NULL,

  downloadCount INTEGER DEFAULT 0,

  lastDownloadAt DATETIME,

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY(memberId)
    REFERENCES members(id)
    ON DELETE CASCADE,

  FOREIGN KEY(productId)
    REFERENCES products(id)
    ON DELETE CASCADE
)
`);

/*
|--------------------------------------------------------------------------
| AFFILIATES
|--------------------------------------------------------------------------
*/

db.exec(`
CREATE TABLE IF NOT EXISTS affiliates (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  memberId INTEGER NOT NULL,

  code TEXT NOT NULL UNIQUE,

  commissionRate REAL DEFAULT 30,

  totalClicks INTEGER DEFAULT 0,
  totalSales INTEGER DEFAULT 0,

  totalEarnings REAL DEFAULT 0,

  status TEXT DEFAULT 'active',

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY(memberId)
    REFERENCES members(id)
    ON DELETE CASCADE
)
`);

db.exec(`
CREATE TABLE IF NOT EXISTS affiliate_clicks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  affiliateId INTEGER NOT NULL,

  productId INTEGER,

  refCode TEXT,

  ipAddress TEXT,
  userAgent TEXT,

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY(affiliateId)
    REFERENCES affiliates(id)
    ON DELETE CASCADE
)
`);

db.exec(`
CREATE TABLE IF NOT EXISTS affiliate_sales (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  affiliateId INTEGER NOT NULL,

  memberId INTEGER,

  orderId INTEGER,

  productId INTEGER,

  saleAmount REAL NOT NULL,

  commissionAmount REAL NOT NULL,

  status TEXT DEFAULT 'pending',

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY(affiliateId)
    REFERENCES affiliates(id)
    ON DELETE CASCADE
)
`);

/*
|--------------------------------------------------------------------------
| SETTINGS
|--------------------------------------------------------------------------
*/

db.exec(`
CREATE TABLE IF NOT EXISTS settings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  settingKey TEXT NOT NULL UNIQUE,

  settingValue TEXT,

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,

  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);

/*
|--------------------------------------------------------------------------
| MIGRATIONS
|--------------------------------------------------------------------------
*/

try {
  db.exec(`
    ALTER TABLE products
    ADD COLUMN downloadFile TEXT
  `);
} catch {}

try {
  db.exec(`
    ALTER TABLE products
    ADD COLUMN createdAt DATETIME
    DEFAULT CURRENT_TIMESTAMP
  `);
} catch {}

/*
|--------------------------------------------------------------------------
| DEFAULT SETTINGS
|--------------------------------------------------------------------------
*/

const defaultSettings = [
  ["site_name", "LUMINTU Suite"],
  ["site_description", "Marketplace SaaS & Automation"],
  ["support_email", "support@lumintu.com"],
  ["support_whatsapp", ""],

  ["logo_url", ""],
  ["favicon_url", ""],

  ["primary_color", "#7c3aed"],

  ["midtrans_server_key", ""],
  ["midtrans_client_key", ""],
  ["midtrans_production", "false"],

  ["affiliate_enabled", "true"],
  ["affiliate_commission", "30"],
  ["affiliate_cookie_days", "30"],

  ["smtp_host", ""],
  ["smtp_port", "587"],
  ["smtp_user", ""],
  ["smtp_password", ""],

  ["maintenance_mode", "false"],

  ["storage_driver", "local"],
  ["storage_path", "/uploads"],
  ["max_upload_size", "500"]
];

for (const [key, value] of defaultSettings) {
  db.prepare(`
    INSERT OR IGNORE INTO settings (
      settingKey,
      settingValue
    )
    VALUES (?, ?)
  `).run(key, value);
}

/*
|--------------------------------------------------------------------------
| CATEGORIES
|--------------------------------------------------------------------------
*/

db.exec(`
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  name TEXT NOT NULL,

  slug TEXT NOT NULL UNIQUE,

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);

/*
|--------------------------------------------------------------------------
| MODULES
|--------------------------------------------------------------------------
*/

db.exec(`
CREATE TABLE IF NOT EXISTS modules (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  name TEXT NOT NULL,

  slug TEXT NOT NULL UNIQUE,

  enabled INTEGER DEFAULT 1,

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);

/*
|--------------------------------------------------------------------------
| CONTENT PAGES
|--------------------------------------------------------------------------
*/

db.exec(`
CREATE TABLE IF NOT EXISTS content_pages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  title TEXT NOT NULL,

  slug TEXT NOT NULL UNIQUE,

  content TEXT,

  seoTitle TEXT,

  seoDescription TEXT,

  status TEXT DEFAULT 'draft',

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);

/*
|--------------------------------------------------------------------------
| WEBSITE SECTIONS
|--------------------------------------------------------------------------
*/

db.exec(`
CREATE TABLE IF NOT EXISTS website_sections (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  sectionKey TEXT NOT NULL UNIQUE,

  sectionValue TEXT,

  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);

/*
|--------------------------------------------------------------------------
| BANNERS
|--------------------------------------------------------------------------
*/

db.exec(`
CREATE TABLE IF NOT EXISTS banners (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  title TEXT,

  image TEXT,

  buttonText TEXT,

  buttonUrl TEXT,

  active INTEGER DEFAULT 1,

  sortOrder INTEGER DEFAULT 0,

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);

/*
|--------------------------------------------------------------------------
| ROLES
|--------------------------------------------------------------------------
*/

db.exec(`
CREATE TABLE IF NOT EXISTS roles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  name TEXT NOT NULL UNIQUE,

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);

db.exec(`
CREATE TABLE IF NOT EXISTS member_roles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  memberId INTEGER NOT NULL,

  roleId INTEGER NOT NULL,

  FOREIGN KEY(memberId)
    REFERENCES members(id)
    ON DELETE CASCADE,

  FOREIGN KEY(roleId)
    REFERENCES roles(id)
    ON DELETE CASCADE
)
`);

/*
|--------------------------------------------------------------------------
| ACTIVITY LOGS
|--------------------------------------------------------------------------
*/

db.exec(`
CREATE TABLE IF NOT EXISTS activity_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  memberId INTEGER,

  action TEXT NOT NULL,

  details TEXT,

  level TEXT DEFAULT 'info',

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);

const defaultModules = [
  ["Blog", "blog"],
  ["Ecommerce", "ecommerce"],
  ["Affiliate", "affiliate"],
  ["Membership", "membership"],
  ["Courses", "courses"],
  ["Marketplace", "marketplace"],
  ["SaaS", "saas"],
  ["AI", "ai"],
];

for (const [name, slug] of defaultModules) {
  db.prepare(`
    INSERT OR IGNORE INTO modules (
      name,
      slug
    )
    VALUES (?, ?)
  `).run(name, slug);
}

const defaultRoles = [
  "admin",
  "staff",
  "customer",
  "affiliate",
  "vendor"
];

for (const role of defaultRoles) {
  db.prepare(`
    INSERT OR IGNORE INTO roles (
      name
    )
    VALUES (?)
  `).run(role);
}

const defaultSections = [
  "homepage",
  "hero",
  "footer",
  "seo"
];

for (const section of defaultSections) {
  db.prepare(`
    INSERT OR IGNORE INTO website_sections (
      sectionKey,
      sectionValue
    )
    VALUES (?, '')
  `).run(section);
}

/*
|--------------------------------------------------------------------------
| MEDIA MANAGER
|--------------------------------------------------------------------------
*/

db.exec(`
CREATE TABLE IF NOT EXISTS media (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  filename TEXT NOT NULL,

  originalName TEXT NOT NULL,

  mimeType TEXT,

  extension TEXT,

  size INTEGER DEFAULT 0,

  category TEXT DEFAULT 'file',

  url TEXT NOT NULL,

  uploadedBy INTEGER,

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY(uploadedBy)
    REFERENCES members(id)
    ON DELETE SET NULL
)
`);

/*
|--------------------------------------------------------------------------
| PRODUCT FILES
|--------------------------------------------------------------------------
*/

db.exec(`
CREATE TABLE IF NOT EXISTS product_files (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  productId INTEGER NOT NULL,

  mediaId INTEGER NOT NULL,

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY(productId)
    REFERENCES products(id)
    ON DELETE CASCADE,

  FOREIGN KEY(mediaId)
    REFERENCES media(id)
    ON DELETE CASCADE
)
`);

/*
|--------------------------------------------------------------------------
| DOWNLOAD LOGS
|--------------------------------------------------------------------------
*/

db.exec(`
CREATE TABLE IF NOT EXISTS download_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  memberId INTEGER NOT NULL,

  productId INTEGER NOT NULL,

  mediaId INTEGER NOT NULL,

  ipAddress TEXT,

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY(memberId)
    REFERENCES members(id)
    ON DELETE CASCADE,

  FOREIGN KEY(productId)
    REFERENCES products(id)
    ON DELETE CASCADE,

  FOREIGN KEY(mediaId)
    REFERENCES media(id)
    ON DELETE CASCADE
)
`);

/*
|--------------------------------------------------------------------------
| SESSIONS
|--------------------------------------------------------------------------
*/

db.exec(`
CREATE TABLE IF NOT EXISTS sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  memberId INTEGER NOT NULL,

  token TEXT NOT NULL UNIQUE,

  expiresAt DATETIME,

  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY(memberId)
    REFERENCES members(id)
    ON DELETE CASCADE
)
`);

export default db;