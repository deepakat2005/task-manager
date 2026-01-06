import React, { createContext, useContext, useEffect, useReducer } from 'react';
import { v4 as uuidv4 } from 'uuid';

const TaskContext = createContext();

export const useTasks = () => useContext(TaskContext);

// Actions
const ADD_TASK = 'ADD_TASK';
const DELETE_TASK = 'DELETE_TASK';
const UPDATE_TASK = 'UPDATE_TASK';
const TOGGLE_TASK = 'TOGGLE_TASK';

const taskReducer = (state, action) => {
    switch (action.type) {
        case ADD_TASK:
            return [action.payload, ...state];
        case DELETE_TASK:
            return state.filter((task) => task.id !== action.payload);
        case TOGGLE_TASK:
            return state.map((task) =>
                task.id === action.payload ? { ...task, isCompleted: !task.isCompleted } : task
            );
        case UPDATE_TASK:
            return state.map((task) =>
                task.id === action.payload.id ? action.payload : task
            );
        default:
            return state;
    }
};

export const TaskProvider = ({ children }) => {
    const [tasks, dispatch] = useReducer(taskReducer, [], () => {
        const localData = localStorage.getItem('tasks');
        return localData ? JSON.parse(localData) : [];
    });

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (task) => {
        dispatch({
            type: ADD_TASK,
            payload: { ...task, id: uuidv4(), isCompleted: false, createdAt: new Date().toISOString() },
        });
    };

    const deleteTask = (id) => dispatch({ type: DELETE_TASK, payload: id });

    const toggleTask = (id) => dispatch({ type: TOGGLE_TASK, payload: id });

    const updateTask = (task) => dispatch({ type: UPDATE_TASK, payload: task });

    return (
        <TaskContext.Provider value={{ tasks, addTask, deleteTask, toggleTask, updateTask }}>
            {children}
        </TaskContext.Provider>
    );
};
