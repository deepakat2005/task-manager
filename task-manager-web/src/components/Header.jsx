import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, CheckSquare } from 'lucide-react';

const Header = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <header style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem',
            padding: '1rem 0'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                    background: 'var(--primary-gradient)',
                    padding: '0.5rem',
                    borderRadius: '12px',
                    color: 'white',
                    display: 'flex'
                }}>
                    <CheckSquare size={24} />
                </div>
                <h1 style={{ fontWeight: 700, fontSize: '1.5rem', letterSpacing: '-0.5px' }}>TaskMaster</h1>
            </div>

            <button
                onClick={toggleTheme}
                className="glass"
                style={{
                    padding: '0.6rem',
                    borderRadius: '50%',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
            >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
        </header>
    );
};

export default Header;
