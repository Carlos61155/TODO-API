import { Router } from "express";
import { TaskController } from "@/controllers/TaskController"

const router = Router();

const taskController = new TaskController();

router.get("/task", taskController.list);

router.get("/task/:id", taskController.findById);

router.post("/task", taskController.create);

router.put("/task/:id", taskController.update);

router.delete("/task/:id", taskController.delete);

export { router as taskRouter };