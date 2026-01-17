// services/render.js
// This module handles rendering EJS pages for routes

exports.homeRoutes = (req, res) => {
  res.render('index', { title: 'User Management App' });
};

exports.add_user = (req, res) => {
  res.render('add_user', { title: 'Add New User' });
};

exports.update_user = (req, res) => {
  res.render('update_user', { title: 'Update User' });
};
