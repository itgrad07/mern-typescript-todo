import { Router } from "express";

import {
  createtoDo,
  deleteTodo,
  getTodos,
  updateTodo,
} from "../controllers/todoController.ts";

const router = Router();

router.get("/", getTodos);
router.post("/", createtoDo);
router.patch("/:id", updateTodo);
router.delete("/:id", deleteTodo);

export default router;
