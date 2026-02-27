const express = require("express");
const router = express.Router();
const Todo = require("../models/Todo");
const protect = require("../middleware/authMiddleware");

// 🔹 CREATE TODO
router.post("/", protect, async (req, res) => {
  const todo = await Todo.create({
    title: req.body.title,
    user: req.user.id
  });

  res.status(201).json(todo);
});

// 🔹 GET TODOS
router.get("/", protect, async (req, res) => {
  const todos = await Todo.find({ user: req.user.id });
  res.json(todos);
});

// 🔹 UPDATE TODO (EDIT + TOGGLE)
router.put("/:id", protect, async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    // update title
    if (req.body.title !== undefined) {
      todo.title = req.body.title;
    }

    // update completed
    if (req.body.completed !== undefined) {
      todo.completed = req.body.completed;
    }

    await todo.save();

    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🔹 DELETE TODO
router.delete("/:id", protect, async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Todo deleted" });
});

module.exports = router;