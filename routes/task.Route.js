import express from "express";
import {  
    createTask,
    updateTask,
    getAllTask
} from "../controller/task.Controller.js";

const router = express.Router();

router.post("/createtask", createTask);
router.put("/updatetask/:id", updateTask);
router.get("/getAllTask", getAllTask);

export default router;