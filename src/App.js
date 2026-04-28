import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasks, addTask, updateTask } from './features/tasks/taskSlice';
import TaskBoard from './components/TaskBoard';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import { Layout, Button, Switch, Typography, Alert, Spin } from 'antd';

const { Header, Content } = Layout;
const { Title } = Typography;

const App = () => {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.items);
  const status = useSelector((state) => state.tasks.status);
  const error = useSelector((state) => state.tasks.error);

  const [isBoardView, setIsBoardView] = useState(true);
  const [formVisible, setFormVisible] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchTasks());
    }
  }, [status, dispatch]);

  const handleAddNew = () => {
    setEditingTask(null);
    setFormVisible(true);
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setFormVisible(true);
  };

  const handleSave = (taskData) => {
    if (taskData.id) {
      dispatch(updateTask(taskData));
    } else {
      // Simulate ID if backend doesn't, but assuming backend generates it.
      dispatch(addTask(taskData));
    }
    setFormVisible(false);
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#fff', padding: '0 24px' }}>
        <Title level={3} style={{ margin: 0 }}>Task Manager</Title>
        <div>
          <span style={{ marginRight: 8 }}>Board View</span>
          <Switch checked={isBoardView} onChange={setIsBoardView} />
        </div>
      </Header>
      
      <Content style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <Button type="primary" onClick={handleAddNew} style={{ marginBottom: 16 }}>
          Add Task
        </Button>

        {status === 'loading' && <Spin style={{ display: 'block', margin: '20px auto' }} />}
        {status === 'failed' && <Alert type="error" message={`Error loading tasks: ${error}`} style={{ marginBottom: 16 }} />}

        {status === 'succeeded' && (
          isBoardView ? (
            <TaskBoard tasks={tasks} onEdit={handleEdit} />
          ) : (
            <div style={{ background: '#fff', padding: 24, borderRadius: 8 }}>
              <TaskList tasks={tasks} onEdit={handleEdit} />
            </div>
          )
        )}
      </Content>

      <TaskForm
        visible={formVisible}
        onCancel={() => setFormVisible(false)}
        onSave={handleSave}
        initialData={editingTask}
      />
    </Layout>
  );
};

export default App;