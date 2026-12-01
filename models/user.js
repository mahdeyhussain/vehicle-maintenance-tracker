// Mongoose model for a user who logged in with GitHub
let mongoose = require('mongoose');

let userSchema = mongoose.Schema({
    githubId: String,      // the user's id on GitHub
    displayName: String
},
{
    collection: 'users'
});

module.exports = mongoose.model('User', userSchema);