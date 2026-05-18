'use strict';
var dbConn = require('../database');

var User = function (data) {
    this.id = data.id;
    this.name = data.name;
    this.age = data.age;
};

User.findAll = function async(req, result) {
    var sql = 'Select * from users';
    
    dbConn.query(sql + " order by id desc limit  5 OFFSET 0", async function (err, res) {
        if (err) {
            result(null, err);
        } else {
            result(null, { 'error': false, 'data': res});
        }
    });
};
module.exports = User;