import React from 'react';

const FilterBar = ({ currentFilter, setFilter }) => {
    const filters = [
        { id: 'all', label: 'All Tasks' },
        { id: 'pending', label: 'Pending' },
        { id: 'completed', label: 'Completed' },
        { id: 'high', label: 'High Priority' },
    ];

    return (
        <div style={{
            display: 'flex',
            gap: '0.75rem',
            marginBottom: '1.5rem',
            overflowX: 'auto',
            paddingBottom: '0.5rem',
            justifyContent: 'flex-start'
        }}>
            {filters.map((f) => (
                <button
                    key={f.id}
                    onClick={() => setFilter(f.id)}
                    className={currentFilter === f.id ? '' : 'glass'}
                    style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        border: 'none',
                        fontSize: '0.9rem',
                        fontWeight: 500,
                        cursor: 'pointer',
                        background: currentFilter === f.id ? 'var(--primary-gradient)' : 'var(--card-bg)',
                        color: currentFilter === f.id ? 'white' : 'var(--text-secondary)',
                        transition: 'all 0.2s',
                        flexShrink: 0,
                        boxShadow: currentFilter === f.id ? '0 4px 12px rgba(102, 126, 234, 0.4)' : 'none'
                    }}
                >
                    {f.label}
                </button>
            ))}
        </div>
    );
};

export default FilterBar;
