var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

require('./src/database/config/database');

var indexRouter = require('./src/routes/index');
var usersRouter = require('./src/routes/User.Route');
var expenseRouter = require('./src/routes/expense.routes');
var incomeRouter = require('./src/routes/Income.Routes');
var reportRouter = require('./src/routes/report.routes');

var loggerMiddleware = require('./src/middleware/logger.Middleware');
var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

app.use(loggerMiddleware);
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/expense', expenseRouter);
app.use('/income', incomeRouter);
app.use('/api', reportRouter);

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
  res.render('error');
});

module.exports = app;
