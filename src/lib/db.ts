import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || 'localhost',
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '',
  database: process.env.MYSQL_DATABASE || 'pedidos_nia',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export async function createTables() {
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      role ENUM('admin', 'vendedor') NOT NULL,
      password VARCHAR(255) NOT NULL
    );
  `);

  await pool.execute(`
    CREATE TABLE IF NOT EXISTS products (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      price DECIMAL(10,2) NOT NULL,
      stock INT NOT NULL
    );
  `);

  await pool.execute(`
    CREATE TABLE IF NOT EXISTS clients (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      contact VARCHAR(255)
    );
  `);

  await pool.execute(`
    CREATE TABLE IF NOT EXISTS orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      vendor_id INT,
      client_id INT,
      products JSON NOT NULL,
      total DECIMAL(10,2) NOT NULL,
      status ENUM('pending', 'approved', 'delivered') NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (vendor_id) REFERENCES users(id),
      FOREIGN KEY (client_id) REFERENCES clients(id)
    );
  `);

  // Insertar usuario admin de prueba
  const hashedPassword = await bcrypt.hash('admin123', 10);
  await pool.execute(`
    INSERT INTO users (name, email, role, password)
    VALUES ('Admin', 'admin@nia.com', 'admin', ?)
    ON DUPLICATE KEY UPDATE email=email
  `, [hashedPassword]);

  // Insertar productos de prueba
  await pool.execute(`
    INSERT INTO products (name, price, stock)
    VALUES
      ('Producto A', 10.00, 100),
      ('Producto B', 20.00, 50)
    ON DUPLICATE KEY UPDATE name=name
  `);
}

export { pool };