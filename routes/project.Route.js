import express from "express";
import {  
    createProject,
    getAllProjects,
    updateProject,
    deleteProject
} from "../controller/project.Controller.js";

const router = express.Router();

router.post("/createproject", createProject);
router.get("/getproject", getAllProjects);
router.put("/updateproject/:id", updateProject);
router.delete("/deleteproject/:id", deleteProject);

export default router;