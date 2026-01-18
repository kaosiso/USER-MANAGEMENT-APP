// services/render.js
// This module handles rendering EJS pages for routes

const axios = require('axios');
const Userdb = require("../model/model");


exports.homeRoutes = async (req, res) => {
  try {
    const response = await axios.get('http://localhost:3000/api/users');
    // Render the index page with the fetched users
    res.render('index', { users: response.data });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.render('index', { users: [] }); // fallback if API fails
  }
};

exports.add_user = (req, res) => {
  // Render the "Add New User" page
  res.render('add_user', { title: 'Add New User' });
};




exports.update_user = async (req, res) => {
  try {
    const user = await Userdb.findById(req.params.id);

    if (!user) {
      return res.redirect('/'); 
    }

    res.render('update_user', { title: 'Update User', user });
  } catch (err) {
    console.error(err.message);
    res.redirect('/');
  }
};
