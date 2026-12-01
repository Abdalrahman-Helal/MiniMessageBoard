const { Router } = require('express');

const indexRouter = Router();

const messages = [
  {
    text: 'Hi there!',
    user: 'Amando',
    added: new Date(),
  },
  {
    text: 'Hello World!',
    user: 'Charles',
    added: new Date(),
  },
];

indexRouter.get('/', (req, res) => {
  res.render('index', {
    messages,
  });
});

indexRouter.get('/new', (req, res) => {
  res.render('form');
});

indexRouter.post('/new', (req, res) => {
  const { messageText, messageUser } = req.body;
  messages.push({
    text: messageText,
    user: messageUser,
    added: new Date(),
  });

  res.redirect('/');
});

indexRouter.get('/messages/:messageId', (req, res) => {
  const { messageId } = req.params;
  const message = messages[messageId];
  res.render('message', {
    message,
  });
});

module.exports = indexRouter;
