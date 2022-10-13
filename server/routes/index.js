var express = require('express');
const database = require('../firebase')
var router = express.Router();

const ref = database.ref('/');

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.post('/login', function(req, res) {
  console.log(req.body);

  ref.on('value', (snapshot) => {
    console.log(snapshot.val());
  }, (errorObject) => {
    console.log('The read failed: ' + errorObject.name);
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