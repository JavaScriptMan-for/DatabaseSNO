import { Schema, model } from "mongoose";


const StudentSchema = new Schema({
    id: {type: Number, unique: true, required: true},
    fullname: {type: String, required: true},
    university: {type: String, required: true},
    isDept: {type: String, required: true},
    codeSpecialization: {type: String, required: true},
    level: {type: String, required: true},
    course_of_study: {type: Number, required: false},
    achievements: {type: Object, required: false}
});


export default model('Student', StudentSchema);


