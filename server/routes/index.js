var express = require('express');
const database = require('../firebase')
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
          console.log("login", childSnapshot.val().username)
          res.send({ login: true })
        } else {
          console.log("authentication error")
        }
      }
    })
  });
})

/* Handle new posts */
router.post('/newPost', async function (req, res) {
  database.ref("/posts").push(
    {
      content: req.body.content,
      title: req.body.title,
      email: req.body.email
    })
})
/*
// get posts from database
router.get('/home', async function (req, res) {
  database.ref('/posts').on('child_added', (snapshot, prevChildKey) => {
    const newPost = snapshot.val()
    res.send({"title":newPost.title, "content":newPost.content, "email":newPost.email})
  })
})
*/
// route that returns an object when fetched
router.get("/marcos", (req, res) => {
  database.ref("test1").set("another test")
  res.json({
    name: "Marcos",
    age: 22
  })
})

router.get("/reactLike", (req, res) => {
  database.ref("reaction").set("0")
})

module.exports = router;