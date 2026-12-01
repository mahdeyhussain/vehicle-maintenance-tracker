// Passport configuration: GitHub login
let passport = require('passport');
let GitHubStrategy = require('passport-github2').Strategy;
let User = require('../models/user');

// keys come from .env locally, or from Render's environment variables
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: process.env.GITHUB_CALLBACK_URL
}, async (accessToken, refreshToken, profile, done) => {
    try {
        // find this GitHub user in MongoDB, or create them on their first login
        let user = await User.findOne({ githubId: profile.id });
        if (!user) {
            user = await User.create({
                githubId: profile.id,
                displayName: profile.displayName || profile.username
            });
        }
        done(null, user);
    }
    catch (err) {
        done(err);
    }
}));

// save only the user's id in the session cookie
passport.serializeUser((user, done) => done(null, user.id));

// on each request, load the full user from that id (available as req.user)
passport.deserializeUser(async (id, done) => {
    try { done(null, await User.findById(id)); }
    catch (err) { done(err); }
});

module.exports = passport;