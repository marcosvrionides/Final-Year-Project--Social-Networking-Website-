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
          res.send({login: true})
        } else {
          console.log("authentication error")
        }
      }
    })
  });
})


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