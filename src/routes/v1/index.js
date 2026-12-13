const express = require('express');
const CityController = require('../../controllers/city-controller');
// we are using express router to create routes for our application
// this is for cleaner code purpose 
// 
const router = express.Router();

router.post('/city', CityController.create);
router.delete('/city/:id', CityController.destroy);
router.get('/city/:id', CityController.get);
router.get('/city', CityController.getAll);
router.patch('/city/:id', CityController.update);

module.exports = router;