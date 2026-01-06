import React, { useMemo } from 'react';
import { useTasks } from '../context/TaskContext';
import TaskItem from './TaskItem';

const TaskList = ({ filter }) => {
    const { tasks } = useTasks();

    const filteredTasks = useMemo(() => {
        let result = tasks;

        if (filter === 'all' || filter === 'pending') {
            result = tasks.filter(t => !t.isCompleted);
        } else if (filter === 'completed') {
            result = tasks.filter(t => t.isCompleted);
        } else if (filter === 'high') {
            result = tasks.filter(t => t.priority === 'high' && !t.isCompleted);
        }

        // Sort by Date (newest first) or Priority if needed. 
        // For now, sorting by created date (which is implicit in standard "add to top")

        return result;
    }, [tasks, filter]);

    if (filteredTasks.length === 0) {
        return (
            <div style={{
                textAlign: 'center',
                padding: '3rem',
                color: 'var(--text-secondary)',
                opacity: 0.7
            }}>
                <p>No tasks found for this filter.</p>
            </div>
        );
    }

    return (
        <div>
            {filteredTasks.map((task) => (
                <TaskItem key={task.id} task={task} />
            ))}
        </div>
    );
};

export default TaskList;
