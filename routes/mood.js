const express = require('express');
const router = express.Router();
const moodController = require('../controllers/moodController');
router.get('/', moodController.getAllMoods);
router.get('/search/:letter', moodController.filterMoods);
module.exports = router;