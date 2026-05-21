const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');


router.get('/', studentController.getHome);
router.get('/about', studentController.getAboutPage);
router.get('/roster', studentController.getAllStudents);

// CRUD
router.get('/add', studentController.showAddForm);
router.post('/add', studentController.addStudent);
router.get('/view/:id', studentController.viewStudent);
router.get('/edit/:id', studentController.showEditForm);
router.post('/update/:id', studentController.updateStudent);
router.get('/delete/:id', studentController.deleteStudent);

module.exports = router;