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
  const commetnsRef = database.ref('/comments/'.concat(req.body.postID));
  commetnsRef.push({
    commenter: req.body.displayName,
    comment: req.body.comment,
    date: req.body.date
  });
  res.sendStatus(200);
})

/* Set new user */
router.post('/setUser', (req, res) => {
  const email = req.body.email;
  const usersRef = database.ref('/users');
  usersRef.once('value', snapshot => {
    const users = snapshot.val();
    if (users && Object.values(users).some(user => user.email === email)) {
      return res.status(400).send({ error: 'Email already exists' });
    }
    usersRef.push({ email });
    res.sendStatus(200);
  });
});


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