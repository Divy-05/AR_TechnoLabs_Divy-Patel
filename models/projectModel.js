import mongoose from 'mongoose';

const projectSchema =  new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required:  true,
    },

    due_date: {
        type: Date,
        required: true
    },

    description: {
        type: String,
        required: true,
    },

    created_date:{
        type: Date,
        default: Date.now,
    },

    updated_date: {
        type: Date,
        default: Date.now,
    }
});

const Project = mongoose.model("Project", projectSchema);
export default Project;