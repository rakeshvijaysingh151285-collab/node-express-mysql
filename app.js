const express = require('express');
var dbConn = require('./database');
var usersRouter = require('./routes/users');

const app = express();
app.use(express.json());


dbConn.connect((err) => {
    if (err) {
        console.error('Database connection failed:', err.stack);
        return;
    }
    console.log('Connected to the database.');
});


app.use('/users', usersRouter);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});