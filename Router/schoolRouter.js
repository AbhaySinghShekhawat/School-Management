let express = require('express');
let router = express.Router();
let schoolController = require('../Controller/schoolController');

router.post('/add', schoolController.addSchool);
router.get('/all/:userId',schoolController.getSchools)
router.get('/all', schoolController.getSchools); 

module.exports = router;