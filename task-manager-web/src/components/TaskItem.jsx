import React from 'react';
import { useTasks } from '../context/TaskContext';
import { Trash2, CheckCircle, Circle, Calendar, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';

const priorityStyles = {
    high: { color: 'var(--priority-high)', glow: 'var(--glow-high)' },
    med: { color: 'var(--priority-med)', glow: 'var(--glow-med)' },
    low: { color: 'var(--priority-low)', glow: 'var(--glow-low)' },
};

const TaskItem = ({ task }) => {
    const { toggleTask, deleteTask } = useTasks();

    const formattedDate = task.dueDate ? format(new Date(task.dueDate), 'MMM d, yyyy') : null;

    return (
        <div className="glass" style={{
            padding: '1.2rem',
            marginBottom: '1rem',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            transition: 'all 0.2s ease',
            opacity: task.isCompleted ? 0.6 : 1,
            borderLeft: `4px solid ${priorityStyles[task.priority].color}`,
            boxShadow: `0 8px 32px 0 rgba(31, 38, 135, 0.15), ${priorityStyles[task.priority].glow}`,
        }}>
            <button
                onClick={() => toggleTask(task.id)}
                style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: task.isCompleted ? 'var(--priority-low)' : 'var(--text-secondary)'
                }}
            >
                {task.isCompleted ? <CheckCircle size={24} /> : <Circle size={24} />}
            </button>

            <div style={{ flex: 1 }}>
                <h3 style={{
                    fontSize: '1rem',
                    fontWeight: 600,
                    textDecoration: task.isCompleted ? 'line-through' : 'none',
                    marginBottom: '0.25rem'
                }}>
                    {task.title}
                </h3>

                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {formattedDate && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            <Calendar size={14} /> {formattedDate}
                        </span>
                    )}
                    <span
                        className="priority-shine"
                        style={{
                            color: priorityStyles[task.priority].color,
                            fontWeight: 700,
                            textTransform: 'capitalize',
                            textShadow: priorityStyles[task.priority].glow
                        }}
                    >
                        {task.priority} Priority
                    </span>
                </div>
            </div>

            <button
                onClick={() => deleteTask(task.id)}
                style={{
                    background: 'rgba(239, 68, 68, 0.1)',
                    border: 'none',
                    padding: '0.5rem',
                    borderRadius: '8px',
                    color: 'var(--priority-high)',
                    cursor: 'pointer',
                    display: 'flex',
                    transition: 'background 0.2s'
                }}
            >
                <Trash2 size={18} />
            </button>
        </div>
    );
};

export default TaskItem;
