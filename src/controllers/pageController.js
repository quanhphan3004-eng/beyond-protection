// Controller: takes data from the model and renders the matching view.
const siteModel = require('../models/siteModel');

function home(req, res) {
  res.render('pages/home', siteModel.getHomePage());
}

function notFound(req, res) {
  res.status(404).render('pages/not-found', { meta: siteModel.getHomePage().meta });
}

module.exports = { home, notFound };
