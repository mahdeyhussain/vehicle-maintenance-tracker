// load variables from the .env file into process.env (must run before db.js is used)
require('dotenv').config();

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var session = require('express-session');     // keeps users logged in between pages
var passport = require('./passport');          // GitHub login setup
var authRouter = require('../routes/auth');

var indexRouter = require('../routes/index');
var usersRouter = require('../routes/users');
var maintenanceRouter = require('../routes/maintenance');

var app = express();

// connect to MongoDB Atlas using Mongoose
const mongoose = require('mongoose');
let DB = require('./db');            // config file that holds the connection string
mongoose.connect(DB.URI);
let mongoDB = mongoose.connection;
// log an error if the connection fails
mongoDB.on('error', console.error.bind(console, 'Connection Error'));
// log once when the connection opens
mongoDB.once('open', () => {
    console.log('Connected to MongoDB Atlas');
});

// view engine setup
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '../public')));

// serve node_modules as static files so views can link Bootstrap and Font Awesome
app.use(express.static(path.join(__dirname, '../node_modules')));
// sessions + Passport (must come before the routes)
app.use(session({
    secret: process.env.SESSION_SECRET,   // signs the session cookie
    resave: false,
    saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

// make the logged-in user (or null) available in every view as "user"
app.use((req, res, next) => {
    res.locals.user = req.user || null;
    next();
});
app.use('/', indexRouter);
app.use('/', authRouter);
app.use('/users', usersRouter);
app.use('/maintenance', maintenanceRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error', { title: 'Error' });
});

module.exports = app;
