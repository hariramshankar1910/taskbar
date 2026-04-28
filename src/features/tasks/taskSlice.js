import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchTasksAPI, createTaskAPI, updateTaskAPI, deleteTaskAPI } from './taskAPI';

export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
  return await fetchTasksAPI();
});

export const addTask = createAsyncThunk('tasks/addTask', async (task) => {
  const response = await createTaskAPI(task);
  // Construct full task object using frontend payload + backend id
  return { ...task, id: response.id || response };
});

export const updateTask = createAsyncThunk('tasks/updateTask', async (task) => {
  await updateTaskAPI(task);
  return task; // Return the updated frontend payload directly
});

export const deleteTask = createAsyncThunk('tasks/deleteTask', async (taskId) => {
  const response = await deleteTaskAPI(taskId);
  return response.id || taskId; // Return ID to filter from state
});

const taskSlice = createSlice({
  name: 'tasks',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.items.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        } else {
          state.items.push(action.payload);
        }
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (t) => String(t.id) !== String(action.payload)
        );
      });
  },
});

export default taskSlice.reducer;