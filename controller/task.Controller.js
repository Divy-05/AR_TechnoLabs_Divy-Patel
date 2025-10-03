import Task from "../models/task.Model.js";

const createTask =  async (req, res) => {
    try {
        const { name, project_id, due_date, description,} = req.body;
        const newTask = new Task({
            name,
            project_id: project_id,
            due_date,
            description,
            created_date: Date.now(),
            updated_date: Date.now(),
        });
        await newTask.save();
        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const getAllTask = async (req, res) => {
    try {
        const tasks = await Task.find();
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, due_date, description } = req.body;

        const updateTask = await Task.findByIdAndUpdate(id, {
            name,
            due_date,
            description,
            updated_date: Date.now(),
        }, { new: true });

        if (!updateTask) {
            return res.status(404).json({ message: "Project not found" });
        }
        res.status(200).json(updateTask);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


export {
    createTask,
    updateTask,
    getAllTask
}