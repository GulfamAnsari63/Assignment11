const Student = require('../models/Student');

exports.getHome = async (req, res) => {
    try {
        res.render('index', { messages: req.flash() });
    } catch (err) {
        res.status(500).send("Error loading dashboard: " + err.message);
    }
};

exports.getAboutPage = (req, res) => {
    res.render('about');
};

exports.getAllStudents = async (req, res) => {
    try {
        let query = {};
        const { search } = req.query;

        if (search && search.trim() !== '') {
            const searchField = search.trim();
            if (!isNaN(searchField)) {
                query = { rollno: parseInt(searchField) };
            } else {
                query = { name: { $regex: searchField, $options: 'i' } };
            }
        }

        const students = await Student.find(query);
        res.render('registeredStudents', { students, search: search || '', messages: req.flash() });
    } catch (err) {
        res.status(500).send("Error fetching records: " + err.message);
    }
};



// GET /students/add - Show creation form
exports.showAddForm = (req, res) => { 
    res.render('addStudent', { messages: req.flash() });
};

exports.addStudent = async (req, res) => {
    try {
        // Find the student with the highest roll number
        const lastStudent = await Student.findOne().sort({ rollno: -1 });
        
        // If a student exists, add 1 to their roll number. Otherwise, start at 1.
        const nextRollNo = lastStudent && lastStudent.rollno ? lastStudent.rollno + 1 : 1;

        const newStudent = new Student({
            name: req.body.name,
            rollno: nextRollNo, // Auto-assigned
            course: req.body.course,
            age: req.body.age,
            email: req.body.email,
            city: req.body.city
        });

        await newStudent.save();
        req.flash('success', 'Student added successfully!');
        res.redirect('/students');
    } catch (err) {
        if (err.code === 11000) {
            req.flash('error', 'Email address or Roll Number already exists.');
        } else {
            req.flash('error', err.message);
        }
        res.redirect('/students/add');
    }
};

exports.viewStudent = async (req, res) => { 
    try {
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).send('Student not found');
        res.render('viewStudent', { student });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

exports.showEditForm = async (req, res) => { 
    try {
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).send('Student not found');
        res.render('editStudent', { student, messages: req.flash() });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

exports.updateStudent = async (req, res) => { 
    try {
        await Student.findByIdAndUpdate(req.params.id, req.body, { runValidators: true }); 
        req.flash('success', 'Student updated successfully!'); 
        res.redirect('/students');
    } catch (err) {
        req.flash('error', err.message); 
        res.redirect(`/students/edit/${req.params.id}`);
    }
};

exports.deleteStudent = async (req, res) => { 
    try {
        await Student.findByIdAndDelete(req.params.id);
        req.flash('success', 'Student deleted successfully!'); 
        res.redirect('/students');
    } catch (err) {
        res.status(500).send(err.message);
    }
};