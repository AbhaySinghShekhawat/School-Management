let express = require('express');
let router = express.Router();
let userController = require('../Controller/userController');

router.post('/add', userController.createUser);
router.post('/geolocation', userController.getLocationFromAddress);
router.get('/all/:userId', userController.getUser);
router.get('/all', userController.getUser);

module.exports = router;