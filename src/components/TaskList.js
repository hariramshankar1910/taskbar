import React from 'react';
import { List, Button, Popconfirm } from 'antd';
import { useDispatch } from 'react-redux';
import { deleteTask } from '../features/tasks/taskSlice';

const TaskList = ({ tasks, onEdit }) => {
  const dispatch = useDispatch();

  const handleDelete = (id) => {
    dispatch(deleteTask(id));
  };

  return (
    <List
      itemLayout="horizontal"
      dataSource={tasks}
      renderItem={(task) => (
        <List.Item
          actions={[
            <Button type="link" onClick={() => onEdit(task)}>Edit</Button>,
            <Popconfirm
              title="Delete Task"
              description="Are you sure to delete this task?"
              onConfirm={() => handleDelete(task.id)}
              okText="Yes"
              cancelText="No"
            >
              <Button type="link" danger>Delete</Button>
            </Popconfirm>
          ]}
        >
          <List.Item.Meta
            title={`${task.title} [${task.status}]`}
            description={task.description}
          />
        </List.Item>
      )}
    />
  );
};

export default TaskList;