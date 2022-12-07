var express = require('express');
const { ref } = require('../firebase');
const database = require('../firebase');
var router = express.Router();
var nodemailer = require('nodemailer');
var app = express();

var transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'studentsthoughtsver@gmail.com',
    pass: 'npoiqdpujxcmivnk'
  }
});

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
          res.send({ login: true, userID: childSnapshot.ref.key });
        } else {
          res.send({ login: false });
        }
      }
    });
  });
});

/* handle register */
router.post('/register', function (req, res) {
  let alreadyRegistered;
  const ref = database.ref('/users');
  var mailOptions = {
    from: 'studentsthoughtsver@gmail.com',
    to: req.body.email,
    subject: 'Email verification',
    text: 'Please click the link bellow to verify your email.\n localhost:3000/verify/'.concat(req.body.email)
  };
  ref.on('value', (snapshot) => {
    snapshot.forEach(function (childSnapshot) {
      if (childSnapshot.val().email === req.body.email) {
        alreadyRegistered = true
      }
    });
    if (!alreadyRegistered) {
      alreadyRegistered = false
      ref.push({
        email: req.body.email,
        full_name: req.body.full_name,
        password: req.body.password,
        verified: false
      });
      transporter.sendMail(mailOptions, function(error, info){
        if (error) {
          console.log(error);
        } else {
          console.log('Email sent: ' + info.response);
        }
      })
    }
  });
  res.send({already_registered: alreadyRegistered});
});

/* Handle new posts */
router.post('/newPost', async function (req, res) {
  database.ref("/posts").push(
    {
      content: req.body.content,
      likes: 0,
      email: req.body.email,
      community: req.body.community
    }
  );
  res.sendStatus(200);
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
  res.sendStatus(200);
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

/* Set like */
router.post('/setLike', (req, res) => {
  const likesRef = database.ref('/likes/'.concat(req.body.postID).concat("/").concat(req.body.userID));
  likesRef.set({
    like: req.body.like
  });

  const postRef = database.ref('/posts/'.concat(req.body.postID).concat("/likes"));
  postRef.transaction((currentLikes) => {
    if (req.body.like) {
      return currentLikes + 1;
    } else {
      return currentLikes - 1;
    }
  })
  res.sendStatus(200);
})

/* Set comment */
router.post('/sendComment', (req, res) => {
  const commetnsRef = database.ref('/comments/'.concat(req.body.postID).concat("/").concat(req.body.userID));
  commetnsRef.push({
    comment: req.body.comment,
    date: req.body.date
  });
  res.sendStatus(200);
})

/* Verify email */
router.post('/verify', (req, res) => {
  const usersRef = database.ref('/users/');
  usersRef.on('value', snapshot => {
    snapshot.forEach((childSnapshot) => {
      if (childSnapshot.val().email === req.body.email) {
        const userRef = database.ref('/users/'.concat(childSnapshot.ref.key))
        userRef.set({
          email: childSnapshot.val().email,
          full_name: childSnapshot.val().full_name,
          password: childSnapshot.val().password,
          verified: true
        })
      };
    })
  })
  res.sendStatus(200);
});

/* Handle new community */
router.post('/createCommuntiy', async function (req, res) {
  database.ref("/communities").push(
    {
      name: req.body.name,
      description: req.body.description,
      creator: req.body.creator
    }
  );
  res.sendStatus(200);
});

module.exports = router;