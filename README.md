# ═══════════════════════════════════════════════════════════════
#  SalesDB Dashboard — MySQL + React + Node.js
#  Complete Setup Guide — Read Every Line Before Starting
# ═══════════════════════════════════════════════════════════════

---

## WHAT THIS PROJECT IS

SalesDB is a full-stack web dashboard that works like this:

  Browser (React) ──→ Node.js Server (Express) ──→ MySQL Database

- You open the app in a browser at http://localhost:3000
- The browser talks to a Node.js backend running at http://localhost:5000
- The backend talks to your MySQL database
- Every action in the browser instantly updates MySQL
- Every change in MySQL instantly reflects in the browser (auto-refresh every 5 seconds)

---

## WHAT YOU CAN DO IN THIS APP

  1. REGISTER    — Create your own account with username + email + password
  2. LOGIN       — Log in with your registered credentials
  3. DASHBOARD   — See live stats: total users, products, inventory value
  4. SQL MANAGER — INSERT, UPDATE, DELETE products — reflects in MySQL instantly
  5. USERS PAGE  — See all registered users, change roles, delete users (admin only)
  6. PROFILE     — Edit your name, email, upload/remove profile picture, change password
  7. ACTIVITY    — See a log of every action (login, insert, update, delete)

---

## ═══════════════════════════════════════════════════════════════
## PART 0 — REQUIREMENTS (Install These Before Anything Else)
## ═══════════════════════════════════════════════════════════════

You need 2 things installed on your Windows computer:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
REQUIREMENT 1 — Node.js
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Download from:  https://nodejs.org
Click the big "LTS" button → download → install → keep clicking Next → Finish

To check it installed correctly, open Command Prompt and type:
  node --version
  npm --version

You should see something like:
  v18.17.0
  9.6.7

If you see "not recognized" → Node.js did not install. Try again.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
REQUIREMENT 2 — MySQL Server
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Download from:  https://dev.mysql.com/downloads/mysql/
Select version 8.0 → Windows → download the installer → run it

IMPORTANT during installation:
- Choose "Developer Default" setup type
- It will ask you to set a ROOT PASSWORD — remember this password!
- You will need this password in every step that says "your MySQL password"

To check MySQL is running, open Command Prompt and type:
  mysql -u root -p

Type your password (it will not show on screen — that is normal).
If you see "mysql>" prompt → MySQL is working. Type "exit" to quit.

If you see "mysql is not recognized" → MySQL is not in your PATH.
Fix: Search "Environment Variables" in Windows → System Variables →
     Path → Edit → New → add:  C:\Program Files\MySQL\MySQL Server 8.0\bin

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OPTIONAL — MySQL Workbench (visual tool)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Download from:  https://dev.mysql.com/downloads/workbench/
This gives you a GUI to see your tables. Good for showing the teacher.
Not required — the Command Prompt works fine.

---

## ═══════════════════════════════════════════════════════════════
## PART 1 — EXTRACT THE PROJECT
## ═══════════════════════════════════════════════════════════════

Step 1 — Right-click the downloaded ZIP file → Extract All
Step 2 — Extract to a simple path like:  C:\projects\appdb-mysql\
Step 3 — After extracting you should see two folders inside:
           C:\projects\appdb-mysql\backend\
           C:\projects\appdb-mysql\frontend\

Do NOT put the project inside a folder with spaces in the name.
  WRONG:  C:\My Projects\appdb mysql\
  RIGHT:  C:\projects\appdb-mysql\

---

## ═══════════════════════════════════════════════════════════════
## PART 2 — SET UP MYSQL DATABASE
## ═══════════════════════════════════════════════════════════════

Open Command Prompt (Windows key + R → type cmd → Enter).

Log into MySQL:
  mysql -u root -p

Enter your MySQL root password when asked.
You will see the  mysql>  prompt.

Now run these commands EXACTLY as written, one by one.
After each command press Enter and wait for the confirmation message.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 2A — Create the database
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  CREATE DATABASE IF NOT EXISTS appdb;

Expected result:  Query OK, 1 row affected

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 2B — Switch to that database
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  USE appdb;

Expected result:  Database changed

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 2C — Create the USERS table
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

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

Expected result:  Query OK, 0 rows affected

What each column stores:
  id         → auto-generated number, unique for each user
  username   → the login name, must be unique
  email      → email address, must be unique
  password   → bcrypt-hashed password (never plain text)
  full_name  → display name (optional)
  avatar_url → path to profile picture file
  role       → either 'admin' or 'user'
  created_at → when the account was created
  updated_at → last time the account was modified

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 2D — Create the PRODUCTS table
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  CREATE TABLE products (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    category   VARCHAR(50)  DEFAULT NULL,
    price      DECIMAL(10,2) DEFAULT 0.00,
    stock      INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );

Expected result:  Query OK, 0 rows affected

What each column stores:
  id         → auto-generated number
  name       → product name
  category   → product category (Electronics, Furniture, etc.)
  price      → price with 2 decimal places
  stock      → how many units in stock
  created_at → when this product was added

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 2E — Create the ACTIVITY_LOG table
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  CREATE TABLE activity_log (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    user_id    INT DEFAULT NULL,
    action     VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
  );

Expected result:  Query OK, 0 rows affected

What each column stores:
  id         → auto-generated number
  user_id    → which user did this action (links to users table)
  action     → description like "Logged in" or "INSERT — added product: Laptop"
  created_at → when the action happened

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 2F — Confirm all 3 tables exist
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  SHOW TABLES;

Expected result:
  +--------------------+
  | Tables_in_appdb  |
  +--------------------+
  | activity_log       |
  | products           |
  | users              |
  +--------------------+

If you see all 3 tables → database setup is complete. ✅

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 2G — Insert sample product data
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  INSERT INTO products (name, category, price, stock) VALUES
    ('Laptop Pro',     'Electronics', 999.99,  15),
    ('Wireless Mouse', 'Electronics',  29.99,  80),
    ('Desk Chair',     'Furniture',   249.00,  12),
    ('Coffee Mug',     'Kitchen',       9.99, 200),
    ('Notebook A5',    'Stationery',    4.49, 500);

Expected result:  Query OK, 5 rows affected

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 2H — Verify products are there
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  SELECT id, name, category, price, stock FROM products;

You should see 5 rows. Type "exit;" to close MySQL for now.

---

## ═══════════════════════════════════════════════════════════════
## PART 3 — CONFIGURE THE BACKEND
## ═══════════════════════════════════════════════════════════════

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 3A — Open Command Prompt in the backend folder
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  cd C:\projects\appdb-mysql\backend

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 3B — Create the .env configuration file
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  copy .env.example .env

This creates a file named ".env" from the template.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 3C — Edit the .env file with your MySQL password
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  notepad .env

The file looks like this:

  PORT=5000
  DB_HOST=localhost
  DB_PORT=3306
  DB_USER=root
  DB_PASSWORD=YOUR_MYSQL_PASSWORD_HERE     ← CHANGE THIS LINE
  DB_NAME=appdb
  JWT_SECRET=appdb_super_secret_key_2024
  JWT_EXPIRES_IN=7d

Change only this line:
  DB_PASSWORD=YOUR_MYSQL_PASSWORD_HERE

Replace  YOUR_MYSQL_PASSWORD_HERE  with your actual MySQL root password.

Example — if your MySQL password is  mypass123  then it should say:
  DB_PASSWORD=mypass123

DO NOT add quotes around the password. Just type it directly.

Save the file:  Ctrl + S  then close Notepad.

WHAT EACH LINE IN .env MEANS:
  PORT          → the port number the Node.js server will run on (5000)
  DB_HOST       → where MySQL is running (localhost = your own computer)
  DB_PORT       → MySQL default port (3306, do not change)
  DB_USER       → your MySQL username (root by default)
  DB_PASSWORD   → your MySQL password
  DB_NAME       → the database name we created (appdb)
  JWT_SECRET    → a secret key used to sign login tokens (can be anything)
  JWT_EXPIRES_IN→ how long a login session lasts (7 days)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 3D — Install backend packages
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Make sure you are in the backend folder, then run:

  npm install

This downloads all the packages the backend needs:
  express     → the web server framework
  mysql2      → connects Node.js to MySQL
  bcryptjs    → hashes passwords so they are never stored as plain text
  jsonwebtoken→ creates login tokens (JWT)
  cors        → allows the React frontend to talk to the backend
  dotenv      → reads the .env config file
  multer      → handles profile picture uploads
  nodemon     → automatically restarts server when you edit a file

This takes 1-3 minutes. A lot of text will scroll by — that is normal.
Wait until you see the  C:\...>  prompt come back.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 3E — Start the backend server
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  npm run dev

You should see:
  ╔══════════════════════════════════════╗
  ║  🚀  Server running on port 5000     ║
  ╚══════════════════════════════════════╝
  ✅  MySQL connected successfully

If you see "MySQL connected successfully" → everything is working. ✅
If you see "MySQL connection failed"     → your .env password is wrong.

⚠️  IMPORTANT: Keep this Command Prompt window OPEN.
    If you close it, the backend stops and the app will not work.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 3F — Verify the backend is working (do this in browser)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Open your browser and go to:
  http://localhost:5000/api/health

You should see:
  {"status":"ok","time":"2024-..."}

This confirms the server is running correctly.

---

## ═══════════════════════════════════════════════════════════════
## PART 4 — START THE FRONTEND (React App)
## ═══════════════════════════════════════════════════════════════

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 4A — Open a NEW Command Prompt window
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Do not close the backend terminal.
Open a completely new Command Prompt window.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 4B — Go to the frontend folder
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  cd C:\projects\appdb-mysql\frontend

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 4C — Install frontend packages
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  npm install

This downloads all the React packages needed. Takes 2-5 minutes.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 4D — Start the React app
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  npm start

After about 30 seconds your browser will automatically open:
  http://localhost:3000

You will see the SalesDB Login/Register page. ✅

⚠️  Keep this terminal OPEN too. Closing it stops the frontend.

---

## ═══════════════════════════════════════════════════════════════
## PART 5 — CREATE YOUR FIRST ADMIN USER
## ═══════════════════════════════════════════════════════════════

There is no default hardcoded user because hardcoded passwords
cause login errors. You must register your own admin account.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
METHOD A — Register through the browser (Easiest)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Go to http://localhost:3000
2. Click the REGISTER tab
3. Fill in the form:
     Username  : admin
     Full Name : Admin User
     Email     : admin@example.com
     Password  : Admin@123
     Confirm   : Admin@123
4. Click "Create Account"
5. You will be switched to the Login tab automatically

Now make this user an admin. Open a new Command Prompt and run:

  mysql -u root -p
  USE appdb;
  UPDATE users SET role = 'admin' WHERE username = 'admin';

Expected result:  Query OK, 1 row affected

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
METHOD B — Register via command line (Alternative)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Make sure backend is running, then open a new Command Prompt and run:

  curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d "{\"username\":\"admin\",\"email\":\"admin@example.com\",\"password\":\"Admin@123\",\"full_name\":\"Admin User\"}"

You should see:  {"message":"Registered successfully","userId":1}

Then make them admin:

  mysql -u root -p
  USE appdb;
  UPDATE users SET role = 'admin' WHERE username = 'admin';

Now log in at http://localhost:3000 with:
  Username : admin
  Password : Admin@123

---

## ═══════════════════════════════════════════════════════════════
## PART 6 — HOW MULTIPLE USERS WORK
## ═══════════════════════════════════════════════════════════════

Any person can register their own account:
1. Go to http://localhost:3000
2. Click the REGISTER tab
3. Fill in unique username + email + password
4. Click Create Account
5. Log in with those credentials

Each user gets their own profile, their own password, their own
profile picture. All users share the same products table.

Only admin users can:
- Delete other users
- Change a user's role between admin and user

Regular users can:
- View and edit their own profile
- View all products
- INSERT, UPDATE, DELETE products
- View the activity log

To verify multiple users in MySQL:

  SELECT id, username, email, role, created_at FROM users;

---

## ═══════════════════════════════════════════════════════════════
## PART 7 — ALL MySQL QUERIES FOR THE PROJECT
## ═══════════════════════════════════════════════════════════════

Open MySQL anytime with:
  mysql -u root -p
  USE appdb;

Then run any of the queries below.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## USERS TABLE — QUERIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

-- See all registered users:
  SELECT id, username, email, role, created_at FROM users;

-- See full details of one user:
  SELECT * FROM users WHERE username = 'admin';

-- Count how many users exist:
  SELECT COUNT(*) AS total_users FROM users;

-- See only admin users:
  SELECT username, email FROM users WHERE role = 'admin';

-- See only regular users:
  SELECT username, email FROM users WHERE role = 'user';

-- Make a user an admin:
  UPDATE users SET role = 'admin' WHERE username = 'yourname';

-- Change a user back to regular:
  UPDATE users SET role = 'user' WHERE username = 'yourname';

-- See when a user last updated their profile:
  SELECT username, updated_at FROM users WHERE username = 'admin';

-- Delete a user manually:
  DELETE FROM users WHERE username = 'someuser';

-- Search for a user by email:
  SELECT * FROM users WHERE email LIKE '%gmail.com%';

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## PRODUCTS TABLE — QUERIES (SQL MANAGER DEMO)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

-- See all products:
  SELECT id, name, category, price, stock FROM products;

-- See products ordered by price (highest first):
  SELECT name, price, stock FROM products ORDER BY price DESC;

-- See only category wise products:
  SELECT * FROM products WHERE category = 'shoes';

-- See low stock items (stock below 20):
  SELECT name, stock FROM products WHERE stock < 20;

-- Count products per category:
  SELECT category, COUNT(*) AS count FROM products GROUP BY category;

-- Calculate total inventory value:
  SELECT SUM(price * stock) AS total_inventory_value FROM products;

-- Find the most expensive product:
  SELECT name, price FROM products ORDER BY price DESC LIMIT 1;

-- Find the cheapest product:
  SELECT name, price FROM products ORDER BY price ASC LIMIT 1;

-- INSERT a new product manually in MySQL:
  INSERT INTO products (name, category, price, stock)
  VALUES ('Gaming Keyboard', 'electronics', 79.99, 50);

-- UPDATE a product price manually in MySQL:
  UPDATE products SET price = 4000 WHERE name = 'adidas';

-- UPDATE stock for a product:
  UPDATE products SET stock = 100 WHERE id = 1;

-- DELETE a product manually:
  DELETE FROM products WHERE id = 3;

-- Verify a product was inserted (check latest):
  SELECT * FROM products ORDER BY id DESC LIMIT 1;

-- Verify a product was deleted (count changed):
  SELECT COUNT(*) AS total_products FROM products;

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## ACTIVITY LOG TABLE — QUERIES (FOR SHOWING LIVE DEMO)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

-- See all activity (latest first):
  SELECT al.id, u.username, al.action, al.created_at
  FROM activity_log al
  JOIN users u ON al.user_id = u.id
  ORDER BY al.created_at DESC;

-- See only login events:
  SELECT u.username, al.created_at
  FROM activity_log al
  JOIN users u ON al.user_id = u.id
  WHERE al.action = 'Logged in'
  ORDER BY al.created_at DESC;

-- See only INSERT actions:
  SELECT u.username, al.action, al.created_at
  FROM activity_log al
  JOIN users u ON al.user_id = u.id
  WHERE al.action LIKE 'INSERT%'
  ORDER BY al.created_at DESC;

-- See only UPDATE actions:
  SELECT u.username, al.action, al.created_at
  FROM activity_log al
  JOIN users u ON al.user_id = u.id
  WHERE al.action LIKE 'UPDATE%'
  ORDER BY al.created_at DESC;

-- See only DELETE actions:
  SELECT u.username, al.action, al.created_at
  FROM activity_log al
  JOIN users u ON al.user_id = u.id
  WHERE al.action LIKE 'DELETE%'
  ORDER BY al.created_at DESC;

-- Count how many actions each user has done:
  SELECT u.username, COUNT(*) AS total_actions
  FROM activity_log al
  JOIN users u ON al.user_id = u.id
  GROUP BY u.username
  ORDER BY total_actions DESC;

-- See last 10 activities:
  SELECT al.action, al.created_at
  FROM activity_log al
  ORDER BY al.created_at DESC
  LIMIT 10;

-- Count total actions today:
  SELECT COUNT(*) AS actions_today
  FROM activity_log
  WHERE DATE(created_at) = CURDATE();

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## CROSS-TABLE / JOINED QUERIES (IMPRESSIVE FOR DEMO)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

-- Show all stats in one query:
  SELECT
    (SELECT COUNT(*) FROM users)    AS total_users,
    (SELECT COUNT(*) FROM products) AS total_products,
    (SELECT COUNT(*) FROM products WHERE stock < 20) AS low_stock_items,
    (SELECT SUM(price * stock) FROM products) AS inventory_value;

-- Show which user inserted which products (from log):
  SELECT u.username, al.action, al.created_at
  FROM activity_log al
  JOIN users u ON al.user_id = u.id
  WHERE al.action LIKE 'INSERT%'
  ORDER BY al.created_at DESC;

-- Show everything a specific user has done:
  SELECT al.action, al.created_at
  FROM activity_log al
  JOIN users u ON al.user_id = u.id
  WHERE u.username = 'admin'
  ORDER BY al.created_at DESC;

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## DATABASE STRUCTURE — VERIFY ANYTIME
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

-- Show all tables:
  SHOW TABLES;

-- Describe users table (see columns):
  DESCRIBE users;

-- Describe products table:
  DESCRIBE products;

-- Describe activity_log table:
  DESCRIBE activity_log;

-- See the database you are in:
  SELECT DATABASE();

## ═══════════════════════════════════════════════════════════════
## PART 8 — HOW THE APP WORKS TECHNICALLY
## ═══════════════════════════════════════════════════════════════

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
HOW LOGIN WORKS (step by step)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. User types username + password in the browser
2. React sends:  POST /api/auth/login  with the credentials
3. Node.js receives the request
4. Node.js runs MySQL query:
     SELECT * FROM users WHERE username = ? OR email = ?
5. If no user found → returns "No account found"
6. If user found → bcrypt.compare(enteredPassword, hashedPassword)
7. If password wrong → returns "Incorrect password"
8. If password correct → creates a JWT token
9. JWT token is signed with JWT_SECRET from your .env file
10. Token is sent back to the browser
11. Browser stores the token in localStorage
12. Every future request from the browser includes:
      Authorization: Bearer <token>
13. The backend verifies the token before allowing access to any data

If you restart the backend, existing tokens still work until they expire
(7 days by default, set in JWT_EXPIRES_IN in .env).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
HOW PASSWORDS ARE STORED (security)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Passwords are NEVER stored as plain text in MySQL.
When you register, the backend does this:

  Plain password: Admin@123
  After bcrypt:   $2a$10$someRandomLookingString...

When you log in, bcrypt.compare() is used to check if the
plain password matches the stored hash. This is one-way —
you cannot reverse the hash back to the original password.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
HOW AUTO-REFRESH WORKS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Overview, SQL Manager, Users, and Activity pages all
automatically call the backend API every 4-5 seconds.

This means:
- You make a change in the app → MySQL updates → UI updates in 5 seconds
- You make a change DIRECTLY in MySQL → UI updates in 5 seconds
- Both are always in sync

This is why the live demo works: you can show MySQL and the browser
side by side and both will reflect changes immediately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
HOW FILE UPLOADS WORK (profile pictures)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When you upload a profile picture:
1. The image file is saved to:  backend/uploads/avatar_1_1234567890.jpg
2. The file path is saved to MySQL:  UPDATE users SET avatar_url = '/uploads/...'
3. The backend serves the file at:  http://localhost:5000/uploads/filename.jpg
4. The frontend shows the image from that URL

If you delete your profile picture:
1. The file is deleted from the uploads folder
2. avatar_url is set to NULL in MySQL

---

## ═══════════════════════════════════════════════════════════════
## PART 9 — ALL API ENDPOINTS (backend routes)
## ═══════════════════════════════════════════════════════════════

The backend runs at http://localhost:5000

AUTH (no login required — public):
  POST  /api/auth/register        Create a new account
  POST  /api/auth/login           Log in, returns JWT token
  GET   /api/auth/me              Get current logged-in user info

PROFILE (JWT token required):
  GET   /api/profile              Get your profile details
  PUT   /api/profile              Update your name and email
  POST  /api/profile/avatar       Upload a profile picture
  DELETE /api/profile/avatar      Remove your profile picture
  PUT   /api/profile/password     Change your password

PRODUCTS — SQL Manager (JWT token required):
  GET    /api/products            SELECT — get all products
  GET    /api/products/:id        SELECT — get one product by id
  POST   /api/products            INSERT — add a new product
  PUT    /api/products/:id        UPDATE — edit a product
  DELETE /api/products/:id        DELETE — remove a product

USERS (JWT token required):
  GET    /api/users               Get all registered users
  PUT    /api/users/:id/role      Change a user's role (admin only)
  DELETE /api/users/:id           Delete a user (admin only)

DASHBOARD (JWT token required):
  GET   /api/dashboard/stats      Stats: user count, product count, etc.
  GET   /api/dashboard/activity   Last 30 activity log entries

HEALTH CHECK (no login required):
  GET   /api/health               Check if server is up

---

## ═══════════════════════════════════════════════════════════════
## PART 10 — FOLDER STRUCTURE (what every file does)
## ═══════════════════════════════════════════════════════════════

appdb-mysql/
│
├── backend/
│   ├── config/
│   │   ├── db.js              Connects to MySQL using credentials from .env
│   │   └── schema.sql         SQL commands to create all tables (run once)
│   ├── middleware/
│   │   └── auth.js            Checks JWT token on every protected request
│   ├── routes/
│   │   ├── auth.js            Handles register and login
│   │   ├── profile.js         Handles profile update, avatar, password change
│   │   ├── products.js        Handles all product CRUD operations
│   │   ├── users.js           Handles listing users, role change, delete user
│   │   └── dashboard.js       Handles stats and activity log
│   ├── uploads/               Profile picture files saved here (auto-created)
│   ├── server.js              Main file — starts the Express server
│   ├── .env.example           Template for configuration (copy to .env)
│   ├── .env                   Your actual config with passwords (create this)
│   └── package.json           List of npm packages the backend needs
│
└── frontend/
    ├── public/
    │   └── index.html         The single HTML file React renders into
    ├── src/
    │   ├── context/
    │   │   └── AuthContext.jsx  Stores login state for the whole app
    │   ├── utils/
    │   │   └── api.js           Axios setup — auto-attaches JWT to requests
    │   ├── components/
    │   │   ├── Sidebar.jsx      Left navigation bar
    │   │   └── ProtectedRoute.jsx  Redirects to login if not logged in
    │   ├── pages/
    │   │   ├── Login.jsx        Login + Register on same page (two tabs)
    │   │   ├── Login.css        Styles for login/register page
    │   │   ├── DashboardLayout.jsx  Wrapper with sidebar + main content area
    │   │   ├── Overview.jsx     Stats cards + activity feed (auto-refreshes)
    │   │   ├── Overview.css     Styles for overview page
    │   │   ├── Products.jsx     SQL Manager — INSERT/UPDATE/DELETE products
    │   │   ├── Products.css     Styles for products page
    │   │   ├── Users.jsx        Shows all users, admin can manage them
    │   │   ├── Profile.jsx      Edit name, email, picture, password
    │   │   ├── Profile.css      Styles for profile page
    │   │   └── Activity.jsx     Full activity log table (auto-refreshes)
    │   ├── App.jsx              Defines all page routes
    │   ├── index.js             React entry point
    │   └── index.css            Global styles and CSS variables
    └── package.json             List of npm packages the frontend needs

---

## ═══════════════════════════════════════════════════════════════
## PART 11 — DEMO SCRIPT (for showing teacher/interviewer)
## ═══════════════════════════════════════════════════════════════

Open TWO windows side by side:
  LEFT  → Browser at http://localhost:3000
  RIGHT → MySQL Command Prompt (mysql -u root -p → USE appdb;)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DEMO STEP 1 — Show multiple users can register
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Action in browser:
  Go to http://localhost:3000
  Click Register tab
  Register a second user: username=john, email=john@test.com, password=Test@123
  Click Create Account

Verify in MySQL:
  SELECT id, username, email, role, created_at FROM users;

Show the teacher: two rows now exist in the users table.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DEMO STEP 2 — Show login stores a session in the browser
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Action in browser:
  Log in as admin
  After login go to Dashboard

Verify in MySQL:
  SELECT al.action, al.created_at, u.username
  FROM activity_log al
  JOIN users u ON al.user_id = u.id
  ORDER BY al.created_at DESC LIMIT 5;

Show the teacher: "Logged in" row appears with the admin username and timestamp.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DEMO STEP 3 — INSERT a product (show UI → MySQL)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Action in browser:
  Go to SQL Manager in the sidebar
  Click the + Insert button
  Fill in: Name=Gaming Keyboard, Category=Electronics, Price=79.99, Stock=50
  Click "Insert into MySQL"

Verify in MySQL immediately:
  SELECT * FROM products ORDER BY id DESC LIMIT 1;

Show the teacher: the new product appears in MySQL instantly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DEMO STEP 4 — UPDATE a product (show UI → MySQL)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Action in browser:
  In SQL Manager, click Edit on "Laptop Pro"
  Change the price to 1299.99
  Click "Update in MySQL"

Verify in MySQL:
  SELECT name, price FROM products WHERE name = 'Laptop Pro';

Show the teacher: the new price reflects immediately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DEMO STEP 5 — DELETE a product (show UI → MySQL)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Action in browser:
  In SQL Manager, click Delete on "Coffee Mug"
  Confirm the deletion

Verify in MySQL:
  SELECT COUNT(*) AS total FROM products;
  SELECT id, name FROM products;

Show the teacher: the count dropped and Coffee Mug is gone.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DEMO STEP 6 — INSERT in MySQL, show it appears in UI
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In MySQL directly:
  INSERT INTO products (name, category, price, stock)
  VALUES ('Smart Watch', 'Electronics', 199.99, 30);

Then look at the browser (SQL Manager page).
Within 5 seconds the new product will appear in the UI.

Show the teacher: MySQL → UI sync works both ways.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DEMO STEP 7 — Show activity log
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In the browser, click Activity Log in the sidebar.
Show all the recorded actions.

In MySQL:
  SELECT u.username, al.action, al.created_at
  FROM activity_log al
  JOIN users u ON al.user_id = u.id
  ORDER BY al.created_at DESC;

Show the teacher: every INSERT, UPDATE, DELETE, and login is tracked.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DEMO STEP 8 — Show Users page with multiple accounts
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In the browser, click Users in the sidebar.
Show all registered user accounts.

In MySQL:
  SELECT id, username, email, role, created_at FROM users;

Show the teacher: both tables match — real user management with MySQL.

---

## ═══════════════════════════════════════════════════════════════
## PART 12 — COMMON ERRORS AND FIXES
## ═══════════════════════════════════════════════════════════════

ERROR: "MySQL connection failed" in the backend terminal
FIX:   Open .env and make sure DB_PASSWORD is your actual MySQL password
       Also make sure MySQL service is running:
       Windows search → "Services" → find "MySQL80" → Start

ERROR: "Server error" when trying to log in from browser
FIX 1: Make sure backend server is running (npm run dev in backend folder)
FIX 2: Open http://localhost:5000/api/health — should show {"status":"ok"}
FIX 3: Check the backend terminal for error messages

ERROR: "No account found" when logging in
FIX:   You need to register first. Click the Register tab.
       Or check in MySQL: SELECT username FROM users;

ERROR: "Incorrect password" when logging in
FIX:   The password you are typing is wrong.
       To reset: register a new account with a different username
       OR in MySQL delete the user and re-register:
         DELETE FROM users WHERE username = 'admin';
         Then register again through the browser.

ERROR: "Username or email already taken" when registering
FIX:   That username or email is already in the database.
       Check with: SELECT username, email FROM users;
       Use a different username or email.

ERROR: npm is not recognized
FIX:   Node.js is not installed. Download from nodejs.org

ERROR: Port 3000 already in use
FIX:   React will ask "Would you like to run on another port?" → type Y
       Or close whatever is using port 3000 first.

ERROR: Port 5000 already in use
FIX:   Change PORT=5001 in backend/.env
       Then also change in frontend/package.json:
         "proxy": "http://localhost:5001"
       Restart both servers.

ERROR: Login works but dashboard shows no data
FIX:   Backend might have stopped. Check the backend terminal.
       Restart with npm run dev in the backend folder.

ERROR: Profile picture not showing after upload
FIX:   The backend uploads folder might not exist. It is auto-created
       when backend starts. Restart backend and try again.

---

## ═══════════════════════════════════════════════════════════════
## PART 13 — TECH STACK SUMMARY
## ═══════════════════════════════════════════════════════════════

Layer          Technology          Purpose
─────────────────────────────────────────────────────────────────
Frontend       React 18            UI components and pages
               React Router v6     Page navigation (URLs)
               Axios               HTTP requests to backend
               react-hot-toast     Success/error notifications
               CSS Variables       Theming and dark design
               Google Fonts        Syne + DM Sans fonts

Backend        Node.js 18+         Server runtime
               Express 4           Web framework
               mysql2              MySQL database driver
               bcryptjs            Password hashing
               jsonwebtoken        JWT session tokens
               multer              File upload handling
               cors                Allow cross-origin requests
               dotenv              Read .env config file
               nodemon             Auto-restart on file changes

Database       MySQL 8.x           Relational database
               3 tables:           users, products, activity_log

No paid APIs. No Firebase. No cloud services.
Everything runs 100% on your local computer.

---

## ═══════════════════════════════════════════════════════════════
## PART 14 — TERMINALS REQUIRED TO RUN THIS PROJECT
## ═══════════════════════════════════════════════════════════════

This project needs 3 separate terminal windows open at the same time.
Each terminal does a different job. Do not mix them up.

Here is exactly how to open a terminal on Windows:
  Method 1: Press  Windows key + R  → type  cmd  → press Enter
  Method 2: Click Start Menu → search "Command Prompt" → click it
  Method 3: Right-click on Desktop → "Open in Terminal" (Windows 11)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TERMINAL 1 — MySQL Database
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Purpose  : Connect to MySQL to run queries, verify data, and show
           the database live to your teacher during the demo.

How to open:
  Open Command Prompt → type the command below → press Enter

Command to start:
  mysql -u root -p

You will be asked for your MySQL password. Type it and press Enter.
(The password will NOT show on screen — that is normal.)

You will see:
  Welcome to the MySQL monitor.
  mysql>

Now switch to the project database:
  USE appdb;

You will see:  Database changed

This terminal is now ready. You can run any SQL query here.

Keep this terminal open the entire time.
If you close it, MySQL disconnects but the database data is not lost.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TERMINAL 2 — Node.js Backend Server
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Purpose  : Runs the Express server that connects React to MySQL.
           This is the "middle layer" of the app.
           Without this running, the browser cannot talk to MySQL.

How to open:
  Open a NEW Command Prompt window (do not reuse Terminal 1)

Commands to run (in order):
  cd C:\projects\appdb-mysql\backend

FIRST TIME ONLY — install packages (run this once, never again):
  npm install

Every time — start the server:
  npm run dev

You will see:
  ╔══════════════════════════════════════╗
  ║  🚀  Server running on port 5000     ║
  ╚══════════════════════════════════════╝
  ✅  MySQL connected successfully

This terminal must stay open the entire time the app is running.
If you close it, the backend stops and the browser will show errors.

If you see "MySQL connection failed" instead:
  → Open backend/.env file
  → Make sure DB_PASSWORD matches your actual MySQL password
  → Save the file and run npm run dev again

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TERMINAL 3 — React Frontend
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Purpose  : Runs the React app that you see in the browser.
           This serves the website at http://localhost:3000

How to open:
  Open another NEW Command Prompt window (third separate window)

Commands to run (in order):
  cd C:\projects\appdb-mysql\frontend

FIRST TIME ONLY — install packages (run this once, never again):
  npm install

Every time — start the React app:
  npm start

You will see a lot of text, then:
  Compiled successfully!
  You can now view appdb-frontend in the browser.
  Local: http://localhost:3000

Your browser will also open automatically.

This terminal must stay open the entire time.
If you close it, the website stops loading.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SUMMARY — All 3 Terminals at a Glance
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ┌─────────────┬──────────────────────────────────┬────────────────────────┐
  │  Terminal   │  Command                         │  What It Does          │
  ├─────────────┼──────────────────────────────────┼────────────────────────┤
  │ Terminal 1  │  mysql -u root -p                │  MySQL database        │
  │             │  USE appdb;                      │  Run queries here      │
  ├─────────────┼──────────────────────────────────┼────────────────────────┤
  │ Terminal 2  │  cd backend                      │  Node.js backend       │
  │             │  npm run dev                     │  Runs on port 5000     │
  ├─────────────┼──────────────────────────────────┼────────────────────────┤
  │ Terminal 3  │  cd frontend                     │  React frontend        │
  │             │  npm start                       │  Runs on port 3000     │
  └─────────────┴──────────────────────────────────┴────────────────────────┘

  Browser → http://localhost:3000 (the app you interact with)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ORDER TO OPEN TERMINALS (always follow this order)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Always start in this exact order:

  STEP 1 → Start MySQL first (Terminal 1)
            mysql -u root -p → USE appdb;

  STEP 2 → Start backend second (Terminal 2)
            cd backend → npm run dev
            Wait until you see "MySQL connected successfully"

  STEP 3 → Start frontend last (Terminal 3)
            cd frontend → npm start
            Wait until browser opens at http://localhost:3000

Reason: The backend needs MySQL to be running before it starts.
        The frontend needs the backend to be running to work properly.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
HOW TO STOP THE PROJECT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To stop Terminal 2 (backend)  → click on it → press  Ctrl + C
To stop Terminal 3 (frontend) → click on it → press  Ctrl + C
To stop Terminal 1 (MySQL)    → type  exit;  → press Enter

Your database data is NOT deleted when you stop.
Next time you start, all your data will still be there.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
WHAT EACH PORT NUMBER MEANS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  Port 3000  → React frontend (the website in your browser)
  Port 5000  → Node.js backend (the API server)
  Port 3306  → MySQL database (used internally by backend)

You only open port 3000 in your browser.
Port 5000 is used automatically by the React app.
Port 3306 is used automatically by the backend.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
QUICK REFERENCE — COMMANDS SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

FIRST TIME SETUP (run these once):
  Terminal 1: mysql -u root -p → USE appdb; → (run all CREATE TABLE commands)
  Terminal 2: cd backend → copy .env.example .env → notepad .env → npm install → npm run dev
  Terminal 3: cd frontend → npm install → npm start
  Browser:    http://localhost:3000 → Register tab → create admin account
  Terminal 1: UPDATE users SET role = 'admin' WHERE username = 'admin';

EVERY TIME AFTER THAT (daily use):
  Terminal 1: mysql -u root -p → USE appdb;
  Terminal 2: cd backend → npm run dev
  Terminal 3: cd frontend → npm start
  Browser:    http://localhost:3000 → Login

Good luck! 🎯
