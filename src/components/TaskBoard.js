import React from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { Card, Button, Space, Popconfirm } from 'antd';
import { useDispatch } from 'react-redux';
import { updateTask, deleteTask } from '../features/tasks/taskSlice';

const columns = ['Todo', 'InProgress', 'Done'];

const TaskBoard = ({ tasks, onEdit }) => {
  const dispatch = useDispatch();

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const { source, destination, draggableId } = result;

    if (source.droppableId !== destination.droppableId) {
      const task = tasks.find((t) => t.id.toString() === draggableId);
      if (task) {
        dispatch(updateTask({ ...task, status: destination.droppableId }));
      }
    }
  };

  const handleDelete = (id) => {
    dispatch(deleteTask(id));
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', padding: '16px 0', alignItems: 'flex-start' }}>
        {columns.map((columnId) => {
          const columnTasks = tasks.filter((t) => t.status === columnId);

          return (
            <Droppable droppableId={columnId} key={columnId}>
              {(provided) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  style={{
                    background: '#f0f2f5',
                    padding: '16px',
                    borderRadius: '8px',
                    width: '300px',
                    minHeight: '400px',
                  }}
                >
                  <h3 style={{ textTransform: 'capitalize', marginBottom: '16px' }}>
                    {columnId === 'InProgress' ? 'In Progress' : columnId} ({columnTasks.length})
                  </h3>
                  {columnTasks.map((task, index) => (
                    <Draggable key={task.id.toString()} draggableId={task.id.toString()} index={index}>
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          style={{
                            userSelect: 'none',
                            marginBottom: '8px',
                            ...provided.draggableProps.style,
                          }}
                        >
                          <Card size="small" title={task.title} extra={
                            <Space>
                              <Button type="link" size="small" onClick={() => onEdit(task)}>Edit</Button>
                              <Popconfirm
                                title="Delete Task"
                                description="Are you sure to delete this task?"
                                onConfirm={() => handleDelete(task.id)}
                                okText="Yes"
                                cancelText="No"
                              >
                                <Button type="link" danger size="small">Delete</Button>
                              </Popconfirm>
                            </Space>
                          }>
                            <p style={{ margin: 0 }}>{task.description}</p>
                          </Card>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          );
        })}
      </div>
    </DragDropContext>
  );
};

export default TaskBoard;
