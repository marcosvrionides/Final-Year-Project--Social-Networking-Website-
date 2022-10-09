var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

// route that returns an object when fetched
router.get("/Marcos", (req, res) => {
  res.json({
    name: "Marcos",
    age: 22
  })
})

module.exports = router;
