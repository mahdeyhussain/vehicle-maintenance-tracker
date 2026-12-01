// Database configuration
// The connection string is NOT written here. It is read from the .env file
// (process.env.MONGO_URI), which is listed in .gitignore so my username and
// password are never uploaded to GitHub.
module.exports = {
    "URI": process.env.MONGO_URI
};