const express = require('express');
const app = express();
let todos = require('./todos.json');
app.use(express.json());
const cors = require('cors');
app.use(cors());

app.get('/', (req, res) => {
  res.send('<h1>Hello World!</h1>');
});

app.get('/api/todos', (req, res) => {
  res.json(todos);
});

app.get('/api/todos/:id', (req, res) => {
  const id = req.params.id;
  const todo = todos.find((todo) => todo.id === id);
  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  res.json(todo);
//   console.log(id);
});

const generateId = () =>
  todos?.reduce((max, t) => (Number(t.id) > max ? Number(t.id) : max), 0) + 1;

app.post('/api/todos', (req, res) => {
  const data = req.body;
  const isExists = todos.find(
    (todo) => todo.name.toLowerCase() === data.name.toLowerCase(),
  );
  if (isExists) {
    return res.status(409).json({ error: 'Todo already exists' });
  }
  if (!data.name || !data.name.trim()) {
    return res.status(400).json({ error: 'Todo name is required' });
  }
  const todo = {
    id: String(generateId()),
    name: data.name,
  };
  todos = [...todos, todo];
  res.status(201).json(todo);
});

app.put('/api/todos/:id', (req, res) => {
  const id = req.params.id;
  const { name, status } = req.body;
  const todo = todos?.find((todo) => todo.id === id);
  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  const updatedTodo = {
    ...todo,
    name: name ?? todo.name,
    status: typeof status === 'boolean' ? status : todo.status,
  };

  todos = todos.map((todo) => (todo.id === id ? updatedTodo : todo));

  res.status(200).json(updatedTodo);
//   console.log(updatedTodo);
});

app.delete('/api/todos/:id', (req, res) => {
  const id = req.params.id;
  todos = todos.filter((todo) => todo.id !== id);
  res.status(204).end();
});
const PORT = process.env.PORT || 3003;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});
