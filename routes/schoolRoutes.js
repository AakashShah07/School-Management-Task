const express = require('express');
const router = express.Router();
const schoolController = require('../controllers/schoolController');
const { validateSchoolData } = require('../controllers/validation');

// POST /addSchool - Add a new school
router.post('/addSchool', validateSchoolData, schoolController.addSchool);

// GET /listSchools - List all schools sorted by proximity
router.get('/listSchools', schoolController.listSchools);

module.exports = router;