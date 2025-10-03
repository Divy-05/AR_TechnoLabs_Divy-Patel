import mongoose from 'mongoose';

const taskSchema =  new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    project_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
        required: true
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

const Task = mongoose.model("Task", taskSchema);
export default Task;