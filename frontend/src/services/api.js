import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/tasks';

// GET all tasks
export const getTasks = () => axios.get(BASE_URL);

// POST a new task
export const createTask = (task) => axios.post(BASE_URL, task);

// PUT (update) a task
export const updateTask = (id, task) => axios.put(`${BASE_URL}/${id}`, task);

// DELETE a task
export const deleteTask = (id) => axios.delete(`${BASE_URL}/${id}`);
