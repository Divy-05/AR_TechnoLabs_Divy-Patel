import Project from "../models/projectModel.js";
import Task from "../models/task.Model.js";

const createProject = async (req, res) => {
    try {
        const { name, price, due_date, description } = req.body;

        const newProject = new Project({
            name,
            price,
            due_date,
            description,
            created_date: Date.now(),
            updated_date: Date.now(),
        });
        await newProject.save();
        res.status(201).json(newProject);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const getAllProjects = async (req, res) => {
    try {
        const projects = await Project.find();
        const projectsWithTasks = await Promise.all(projects.map(async (project) => {
            const tasks = await Task.find({ project_id: project._id });
            return { ...project.toObject(), tasks };
        }));
        
        res.status(200).json(projectsWithTasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const updateProject = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price, due_date, description } = req.body;

        const updateProject = await Project.findByIdAndUpdate(id, {
            name,
            price,
            due_date,
            description,
            updated_date: Date.now(),
        }, { new: true });

        if (!updateProject) {
            return res.status(404).json({ message: "Project not found" });
        }
        res.status(200).json(updateProject);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const deleteProject = async (req, res) => {
    try {
        const { id } =  req.params;
        const deleteProject = await Project.findByIdAndDelete(id);
        if (!deleteProject) {
            return res.status(404).json({ message: "Project not found" });
        }
        res.status(200).json({ message: "Project deleted successfully" }); 
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export {
    createProject,
    getAllProjects,
    updateProject,
    deleteProject
}