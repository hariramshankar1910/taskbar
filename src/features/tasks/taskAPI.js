import axios from 'axios';

const API_URL = 'https://localhost:7233/api/tasks';

export const fetchTasksAPI = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createTaskAPI = async (task) => {
  const response = await axios.post(API_URL, task);
  return response.data;
};

export const updateTaskAPI = async (task) => {
  const response = await axios.post(API_URL, task);
  return response.data;
};

export const deleteTaskAPI = async (taskId) => {
  const response = await axios.delete(`${API_URL}/${taskId}`);
  return response.data;
};