-- ══════════════════════════════════════════════════════════════
--  NexusDB  –  MySQL Schema
--  Run this file ONCE to set up your database.
--
--  How to run:
--  Option A (command line):
--    mysql -u root -p < schema.sql
--
--  Option B (MySQL Workbench):
--    Open Workbench → File → Run SQL Script → select this file
--
--  Option C (paste into MySQL CLI):
--    mysql -u root -p
--    then paste everything below
-- ══════════════════════════════════════════════════════════════

-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS appdb;

-- Switch to that database
USE appdb;

-- ── Drop tables in reverse dependency order (safe re-run) ──────
DROP TABLE IF EXISTS activity_log;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS users;

-- ── USERS table ────────────────────────────────────────────────
CREATE TABLE users (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  username   VARCHAR(50)  NOT NULL UNIQUE,
  email      VARCHAR(100) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,
  full_name  VARCHAR(100) DEFAULT '',
  avatar_url VARCHAR(255) DEFAULT NULL,
  role       ENUM('admin','user') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ── PRODUCTS table (used in SQL Manager) ───────────────────────
CREATE TABLE products (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  category   VARCHAR(50)  DEFAULT NULL,
  price      DECIMAL(10,2) DEFAULT 0.00,
  stock      INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── ACTIVITY LOG table ─────────────────────────────────────────
CREATE TABLE activity_log (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_id    INT DEFAULT NULL,
  action     VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- ── SEED: No hardcoded user ─────────────────────────────────────────────
-- Register via the Register tab in the app at http://localhost:3000
-- Then in MySQL: UPDATE users SET role = 'admin' WHERE username = 'admin';

-- ── SEED: Sample products ──────────────────────────────────────
INSERT INTO products (name, category, price, stock) VALUES
  ('Laptop Pro',     'Electronics', 999.99,  15),
  ('Wireless Mouse', 'Electronics',  29.99,  80),
  ('Desk Chair',     'Furniture',   249.00,  12),
  ('Coffee Mug',     'Kitchen',       9.99, 200),
  ('Notebook A5',    'Stationery',    4.49, 500);

-- ── Verify everything was created ─────────────────────────────
SELECT 'Setup complete!' AS status;
SELECT CONCAT('Users: ', COUNT(*))    AS info FROM users;
SELECT CONCAT('Products: ', COUNT(*)) AS info FROM products;
