require ('dotenv').config();
const express = require('express');
const cors = require('cors'); //cors
const app = express();

app.use(express.json()); // have access to req.body / parsing body of our request
app.use(cors('*'));

let todos = [
  // In-Memory Data: Array of Objects
  {id: 1, task: 'Finish week 4 slides', completed: false},
  {id: 2, task: 'Deploy API (today!)', completed: true},
];

// Root Route
app.get('/', (req, res) => {
  res.send('Todo API is ready');
});

// GET ALL
app.get('/todos', (req, res) => {
  res.status(200).json(todos);
});

// POST NEW
app.post('/todos', (req, res) => {
  const { task } = req.body;
  if (!task) return res.status(400).json({ error: 'Task is required' });
  const newTodo = { id: todos.length + 1, task, completed: false };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// GET One
app.get('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ error: 'Not found' });
  res.status(200).json(todo);
});

// PATCH (Update)
app.patch('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ error: 'Not found' });
  Object.assign(todo, req.body);
  res.status(200).json(todo);
});

// DELETE
app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const lenBefore = todos.length;
  todos = todos.filter((t) => t.id !== id);
  if (todos.length === lenBefore)
    return res.status(404).json({ error: 'Not found' });
  res.status(200).send();
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API is live on port ${PORT}`);
});