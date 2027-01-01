import { type Request, type Response } from "express";
import Todo from "../models/Todo.ts";

// GET all todos
export const getTodos = async (req: Request, res: Response): Promise<void> => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.status(200).json(todos);
  } catch (error) {
    const message = "Failed to fetch todos";
    res.status(500).json({ message });
    console.error(message, error);
  }
};

// CREATE new todo
export const createtoDo = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { title } = req.body;

    if (typeof title !== "string" || !title.trim()) {
      res.status(400).json({ message: "Title is required" });
    }

    const todo = await Todo.create({
      title: title.trim(),
    });

    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({ message: "Failed to create todo" });
  }
};

// UPDATE todo
export const updateTodo = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { title, completed } = req.body;

    if (title === undefined && completed === undefined) {
      res.status(400).json({ message: "No update provided" });
      return;
    }

    if (title !== undefined && (typeof title !== "string" || !title.trim())) {
      res.status(400).json({ message: "Invalid title" });
      return;
    }

    if (completed !== undefined && typeof completed !== "boolean") {
      res.status(400).json({ message: "Invalid completed value" });
      return;
    }

    const updates: { title?: string; completed?: boolean } = {};

    if (title !== undefined) updates.title = title.trim();
    if (completed !== undefined) updates.completed = completed;

    const todo = await Todo.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!todo) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }

    res.status(200).json(todo);
  } catch (error) {
    res.status(500).json({ message: "Failed to update todo" });
  }
};

// DELETE todo
export const deleteTodo = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);

    if (!todo) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }

    res.status(200).json({ message: "Todo deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Failed to delete todo" });
  }
};
