let express = require('express');
let router = express.Router();

/* GET home (splash) page - both / and /home show it */
router.get('/', function (req, res, next) {
  res.render('index', { title: 'Home' });
});

router.get('/home', function (req, res, next) {
  res.render('index', { title: 'Home' });
});

module.exports = router;