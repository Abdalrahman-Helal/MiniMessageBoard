const express = require('express');
const path = require('node:path');
const indexRouter = require('./routes/indexRoute');

const app = express();

app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public')));
app.use('/', indexRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', (error) => {
  if (error) {
    throw error;
  }
  console.log(`Server running on port ${PORT}`);
});