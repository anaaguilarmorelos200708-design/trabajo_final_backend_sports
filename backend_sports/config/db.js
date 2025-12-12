const mysql = require('mysql2');

const db = mysql.createPool({
  host: '*',
  user: '*',
  password: '*',
  database: 'inder_esports',
  port: 3306
}).promise();

module.exports = db;