'use strict';
const Users = require('../model/users');

exports.findAll = function (req, res) {

    Users.findAll(req.query, function (err, state) {
        if (err) {
            res.send(err);
        } else {
            res.send(state);
        }
    });
};
