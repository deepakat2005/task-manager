import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { Plus, Calendar } from 'lucide-react';

const TaskForm = () => {
    const { addTask } = useTasks();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('med');
    const [date, setDate] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        addTask({
            title,
            description,
            priority,
            dueDate: date
        });

        setTitle('');
        setDescription('');
        setPriority('med');
        setDate('');
    };

    const inputStyle = {
        width: '100%',
        padding: '0.8rem 1rem',
        borderRadius: '12px',
        border: '1px solid rgba(0,0,0,0.1)',
        background: 'rgba(255,255,255,0.05)',
        color: 'var(--text-primary)',
        fontSize: '0.95rem',
        outline: 'none',
        fontFamily: 'inherit'
    };

    return (
        <form onSubmit={handleSubmit} className="glass" style={{
            padding: '1.5rem',
            borderRadius: '24px',
            marginBottom: '2rem',
        }}>
            <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem', fontWeight: 600 }}>Create New Task</h2>

            <div style={{ display: 'grid', gap: '1rem' }}>
                <input
                    type="text"
                    placeholder="What needs to be done?"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={inputStyle}
                />

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                        style={inputStyle}
                    >
                        <option value="low">Low Priority</option>
                        <option value="med">Medium Priority</option>
                        <option value="high">High Priority</option>
                    </select>

                    <div style={{ position: 'relative' }}>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            style={inputStyle}
                        />
                    </div>
                </div>

                <button type="submit" className="btn-primary" style={{
                    width: '100%',
                    padding: '0.9rem',
                    borderRadius: '12px',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    marginTop: '0.5rem'
                }}>
                    <Plus size={20} /> Add Task
                </button>
            </div>
        </form>
    );
};

export default TaskForm;
