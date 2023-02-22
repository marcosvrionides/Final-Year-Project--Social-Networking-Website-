var express = require('express');
var firebase = require('../firebase')
var nodemailer = require('nodemailer');
const multer = require("multer");

var router = express.Router();
var app = express();
var database = firebase.database;
var bucket = firebase.bucket;
const upload = multer();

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
router.post('/newPost', upload.array("uploadedFile"), (req, res) => {
  try {
    const uploadedFile = req.files[0];
    var fileNameToSave = 'no file'
    if (uploadedFile) {
      fileNameToSave = uploadedFile.originalname;
    }
    const data = JSON.parse(req.body.content);

    const newPost = database.ref("/posts").push(
      {
        content: data.content,
        likes: 0,
        email: data.email,
        community: data.community,
        file: fileNameToSave
      }
    )

    const postID = newPost.key;

    if (!uploadedFile) {
      return res.sendStatus(200);
    }

    const file = bucket.file(postID)
    const stream = file.createWriteStream({
      metadata: {
        contentType: uploadedFile.mimetype
      }
    });

    stream.on('error', (err) => {
      console.error(err);
      return res.sendStatus(500);
    });

    stream.on('finish', () => {
      file.makePublic().then(() => {
        res.sendStatus(200);
      });
    });

    stream.end(uploadedFile.buffer);

  } catch (err) {
    console.log("/newPost: " + err.message)
  }
});

/* Get post's file */
router.post('/getFile', async (req, res) => {
  file = bucket.file(req.body.key)
  file.createReadStream().on('error', (err) => {
    console.error('Error reading file:', err.message);
    res.status(500).send({ error: 'Error reading file' });
  }).pipe(res);
})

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
  const email = req.body.user.email;
  const uid = req.body.user.uid;
  const displayName = req.body.user.displayName;
  const usersRef = database.ref('/users');
  usersRef.once('value', snapshot => {
    const users = snapshot.val();
    if (users && Object.values(users).some(user => user.email === email)) {
      return res.status(200).send({ error: 'Email already exists' });
    }
    usersRef.push({ email, uid, displayName });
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

/* Handle new community */
router.post('/createGroup', async function (req, res) {
  database.ref("/groups").push(
    {
      name: req.body.name,
      creator: req.body.creator,
      users: req.body.users
    }
  );
  res.sendStatus(200);
});

/* Handle post deletion */
router.post('/deletePost', (req, res) => {
  const postRef = database.ref('/posts/'+req.body.postID);
  postRef.remove();
  res.sendStatus(200);
})

module.exports = router;