let express = require('express');
let router = express.Router();
let passport = require('passport');

/* GET /login - login page */
router.get('/login', (req, res) => {
    res.render('auth/login', { title: 'Login' });
});

/* GET /auth/github - send the user to GitHub to log in */
router.get('/auth/github', passport.authenticate('github', { scope: ['user:email'] }));

/* GET /auth/github/callback - GitHub sends the user back here after logging in */
router.get('/auth/github/callback',
    passport.authenticate('github', { failureRedirect: '/login' }),
    (req, res) => res.redirect('/maintenance'));

/* GET /logout - end the session */
router.get('/logout', (req, res, next) => {
    req.logout(function (err) {
        if (err) { return next(err); }
        res.redirect('/home');
    });
});

module.exports = router;