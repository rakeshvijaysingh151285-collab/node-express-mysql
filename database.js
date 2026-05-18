'use strict';
const mysql = require('mysql2');

var dbConn      =    mysql.createConnection({
  host   : "localhost",
  port : 3306,
  user         : 'root',
  password     : '',
  database     : 'users_db',
  connectionLimit: 10,
  timezone: 'Z',
});   

module.exports = dbConn;