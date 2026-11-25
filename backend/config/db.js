import mysql from 'mysql2/promise';

const connectionOptions = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'mydbname',

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

const connectionPool = mysql.createPool(connectionOptions);

export default connectionPool;