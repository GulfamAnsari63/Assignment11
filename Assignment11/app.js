require('dotenv').config(); 
const express = require('express'); 
const mongoose = require('mongoose'); 
const session = require('express-session');
const flash = require('express-flash'); 
const studentRoutes = require('./routes/studentRoutes');

const app = express(); 


mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log(' Connected to MongoDB Instance successfully!'))
    .catch(err => console.error('Critical MongoDB initialization error:', err));


app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');


app.use(session({
    secret: process.env.SESSION_SECRET || 'fallback_secret_key',
    resave: false,
    saveUninitialized: false
}));
app.use(flash()); 


app.use('/students', studentRoutes);
app.get('/', (req, res) => res.redirect('/students'));


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Node Webserver live on: http://localhost:${PORT}`));