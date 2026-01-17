const express = require('express');
const router = express.Router(); // Use router, not app

// Import render services
const services = require('../services/render');

// Home page @get_method
router.get('/', services.homeRoutes);

// Add user page @put_method
router.get('/add-user', services.add_user);

// Update user page @update_method
router.get('/update-user', services.update_user);

module.exports = router;
