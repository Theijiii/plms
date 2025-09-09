import mysql from 'mysql2/promise';

// Pool for Business Permit database
export const businessPool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'your_password',
  database: 'business_permit_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Pool for Franchise Permit database
export const franchisePool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'your_password',
  database: 'franchise_permit_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export const barangayPool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'your_password',
  database: 'barangay_permit_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export const buildingPool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "building_permit_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

