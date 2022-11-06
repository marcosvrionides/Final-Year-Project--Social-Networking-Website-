var express = require('express');
const { ref } = require('../firebase');
const database = require('../firebase');
var router = express.Router();


/* GET home page. */
router.get('/', function (req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Handle login */
router.post('/login', async function (req, res) {
  const ref = database.ref('/users');
  ref.on('value', (snapshot) => {
    snapshot.forEach(function (childSnapshot) {
      if (childSnapshot.val().email === req.body.email) {
        if (childSnapshot.val().password === req.body.password) {
          res.send({ login: true });
        } else {
          res.send({ login: false });
        }
      }
    });
  });
});

/* handle register */
router.post('/register', function (req, res) {
  const ref = database.ref('/users');
  ref.on('value', (snapshot) => {
    let alreadyRegistered = false
    snapshot.forEach(function (childSnapshot) {
      if (childSnapshot.val().email === req.body.email) {
        alreadyRegistered = true
        res.end();
      }
    });
    if (!alreadyRegistered) {
      ref.push({
        email: req.body.email,
        full_name: req.body.full_name,
        password: req.body.password
      })
      res.end();
    }
  });
});

/* Handle new posts */
router.post('/newPost', async function (req, res) {
  database.ref("/posts").push(
    {
      content: req.body.content,
      title: req.body.title,
      email: req.body.email,
      community: req.body.community
    }
  );
});

/* Handle new messages */
router.post('/sendMessage', async function (req, res) {
  database.ref("/messages").push(
    {
      from: req.body.from,
      to: req.body.to,
      message: req.body.message
    }
  );
});

/* Get a chat's messages */
router.get('/getMessages', (req, res) => {
  const ref = database.ref('/messages');
  var messages = [];
  ref.on('value', (snapshot) => {
    snapshot.forEach((childSnapshot) => {
      if (((childSnapshot.val().from === req.query.from) && (childSnapshot.val().to === req.query.to)) || ((childSnapshot.val().from === req.query.to) && (childSnapshot.val().to === req.query.from))) {
        messages.push(childSnapshot.val());
      }
    });
  });
  res.send(messages);
});

router.get("/reactLike", (req, res) => {
  database.ref("reaction").set("0");
});

module.exports = router;