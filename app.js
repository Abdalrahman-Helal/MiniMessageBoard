const express = require('express');
const path = require('node:path');
const indexRouter = require('./routes/indexRoute');

const app = express();

app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public')));
app.use('/', indexRouter);

app.listen(5000, (error) => {
  if (error) {
    throw error;
  }
  console.log('Server running on port 5000');
});
