const mongoose = require('mongoose');
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'] 
    },
    rollno: {
        type: Number,
        required: [true, 'Roll number is required'],
        unique: true 
    },
    course: { type: String, required: true },
    age: {
        type: Number, 
        required: true,
        min: [16, 'Age must be greater than 15']
    },
    email: { 
        type: String, 
        required: true,
        unique: [true,'User Already exists with this email address.'],
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email address'] 
    },
    city: { type: String, required: true }
});

module.exports = mongoose.model('Student', studentSchema);