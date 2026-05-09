const express = require('express');
const app = express();
const moodRoutes = require('./routes/mood');
app.set('view engine', 'ejs');
app.use('/moods', moodRoutes);
app.use(express.static('public'));
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});