const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const path = require('path');

// Load environment variables
dotenv.config({ path: './config.env' });

// Connect to MongoDB
const connectDB = require('./server/database/connection');
connectDB(); // calls mongoose.connect internally

const app = express();
const PORT = process.env.PORT || 3000;

// Logger
app.use(morgan('tiny'));

// Body parsers
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// EJS setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static folders
app.use('/css', express.static(path.join(__dirname, 'assets/css')));
app.use('/js', express.static(path.join(__dirname, 'assets/js')));
app.use('/img', express.static(path.join(__dirname, 'assets/img')));

// Routes
app.use('/', require('./server/routes/router'));

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
