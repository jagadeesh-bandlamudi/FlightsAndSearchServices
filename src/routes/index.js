const express = require('express');

const router = express.Router();
// when in url finds /v1 then it will go to v1/index.js file and check for the routes
const v1ApiRoutes = require('./v1/index');
// we are using that /v1ApiRoutes in router.use so that it can be used in other files
router.use('/v1', v1ApiRoutes);

module.exports = router;