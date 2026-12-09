const express = require('express');
const mongoose = require('mongoose');
const { randomUUID } = require('node:crypto');

const app = express();

app.use((request, response, next) => {
  response.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  response.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (request.method === 'OPTIONS') {
    return response.status(204).end();
  }

  next();
});

app.use(express.json());

const taskSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true, trim: true },
  completed: { type: Boolean, default: false },
}, { timestamps: true });

const Task = mongoose.model('Task', taskSchema);

app.get('/api/health', (request, response) => {
  response.json({ ok: true });
});

app.get('/api/tasks', async (request, response) => {
  const tasks = await Task.find().sort({ createdAt: 1, _id: 1 });
  response.json(tasks);
});

app.post('/api/tasks', async (request, response) => {
  const title = request.body?.title;

  if (typeof title !== 'string' || title.trim() === '') {
    return response.status(400).json({ error: 'Task title is required' });
  }

  const task = await Task.create({ id: randomUUID(), title: title.trim() });
  response.status(201).json(task);
});

app.patch('/api/tasks/:id', async (request, response) => {
  const completed = request.body?.completed;

  if (typeof completed !== 'boolean') {
    return response.status(400).json({ error: 'completed must be true or false' });
  }

  const task = await Task.findOneAndUpdate(
    { id: request.params.id },
    { $set: { completed } },
    { returnDocument: 'after' }
  );

  if (!task) {
    return response.status(404).json({ error: 'Task not found' });
  }

  response.json(task);
});

app.delete('/api/tasks/:id', async (request, response) => {
  const task = await Task.findOneAndDelete({ id: request.params.id });

  if (!task) {
    return response.status(404).json({ error: 'Task not found' });
  }

  response.status(204).end();
});

app.use((error, request, response, next) => {
  if (response.headersSent) return next(error);
  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ error: 'Invalid JSON' });
  }

  console.error('Task API error:', error.name);
  response.status(500).json({ error: 'Could not finish the request' });
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected');

    app.listen(5000, 'localhost', () => {
      console.log('Backend running at http://localhost:5000');
    });
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.name);
    process.exitCode = 1;
  });