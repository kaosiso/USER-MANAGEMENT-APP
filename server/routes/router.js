const express = require('express');
const route = express.Router();
const controller = require('../controller/controller');
const services = require('../services/render');

// Home page
route.get('/', services.homeRoutes);

// Add user page
route.get('/add-user', services.add_user);

// Update user page (fixed)
route.get('/update-user/:id', services.update_user);

route.post("/update-user/:id", controller.update);

// API routes
route.post('/api/users', controller.create);
route.get('/api/users', controller.find);
// ✅ Add this route for single user by ID
route.get('/api/users/:id', controller.findById);
route.put('/api/users/:id', controller.update);
route.delete('/api/users/:id', controller.delete);

module.exports = route;
