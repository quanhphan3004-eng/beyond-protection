const path = require('path');
const express = require('express');
const routes = require('./routes');
const pageController = require('./controllers/pageController');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, '..', 'public')));
app.use('/', routes);
app.use(pageController.notFound);

module.exports = app;
