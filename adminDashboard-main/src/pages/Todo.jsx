import React, { useState, useEffect } from 'react';
import { Box, Card, Checkbox, CircularProgress } from '@mui/material';
import { fetchTodos, addTodo, toggleTodo, deleteTodo } from '../api/apiService';

const priorityColor = { high: '#ef4444', medium: '#f59e0b', low: '#10b981' };

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState('medium');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchTodos()
      .then(data => setTodos(data))
      .finally(() => setLoading(false));
  }, []);

  const toggle = async (id) => {
    setTodos(t => t.map(x => x._id === id ? { ...x, done: !x.done } : x));
    try { await toggleTodo(id); } catch {}
  };

  const remove = async (id) => {
    setTodos(t => t.filter(x => x._id !== id));
    try { await deleteTodo(id); } catch {}
  };

  const add = async () => {
    if (!input.trim()) return;
    const text = input.trim();
    setInput('');
    try {
      const newTodo = await addTodo({ text, priority });
      setTodos(t => [newTodo, ...t]);
    } catch {
      setTodos(t => [{ _id: 'local_' + Date.now(), text, done: false, priority }, ...t]);
    }
  };

  const filtered = todos.filter(t => filter === 'all' ? true : filter === 'active' ? !t.done : t.done);
  const done = todos.filter(t => t.done).length;

  return (
    <Box sx={{ width: '100%', minHeight: '100%', padding: '20px', boxSizing: 'border-box' }}>
      <h2 style={{ fontSize: '22px', fontWeight: 600, marginBottom: '4px' }}>To-Do</h2>
      <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '24px' }}>{done}/{todos.length} tasks completed</p>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}><CircularProgress /></Box>
      ) : (
        <Box sx={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
          <Card sx={{ flex: 1, minWidth: '320px', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', p: 3 }}>
            {/* Add Task */}
            <Box sx={{ display: 'flex', gap: '8px', mb: 3, flexWrap: 'wrap' }}>
              <input
                value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && add()}
                placeholder="Add a new task..."
                style={{ flex: 1, padding: '10px 14px', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '14px', outline: 'none', minWidth: '180px' }}
              />
              <select value={priority} onChange={e => setPriority(e.target.value)}
                style={{ padding: '10px', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '13px', cursor: 'pointer' }}>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
              <button onClick={add} style={{ padding: '10px 20px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, fontSize: '14px' }}>
                Add
              </button>
            </Box>

            {/* Filter Tabs */}
            <Box sx={{ display: 'flex', gap: '8px', mb: 2 }}>
              {['all', 'active', 'done'].map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{
                  padding: '6px 14px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px',
                  background: filter === f ? '#3b82f6' : '#f3f4f6',
                  color: filter === f ? '#fff' : '#374151', fontWeight: 500, textTransform: 'capitalize'
                }}>{f}</button>
              ))}
            </Box>

            {/* Task List */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {filtered.map(todo => (
                <Box key={todo._id} sx={{
                  display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 14px',
                  background: todo.done ? '#f9fafb' : '#fff',
                  border: '1px solid #e5e7eb', borderRadius: '8px'
                }}>
                  <Checkbox checked={todo.done} onChange={() => toggle(todo._id)} size="small" sx={{ p: 0, color: '#3b82f6', '&.Mui-checked': { color: '#3b82f6' } }} />
                  <Box sx={{ flex: 1 }}>
                    <p style={{ fontSize: '14px', color: todo.done ? '#9ca3af' : '#111827', textDecoration: todo.done ? 'line-through' : 'none', margin: 0 }}>{todo.text}</p>
                  </Box>
                  <Box sx={{ width: '8px', height: '8px', borderRadius: '50%', background: priorityColor[todo.priority], flexShrink: 0 }} />
                  <button onClick={() => remove(todo._id)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#9ca3af', fontSize: '16px', padding: '0 4px' }}>&times;</button>
                </Box>
              ))}
              {filtered.length === 0 && <p style={{ textAlign: 'center', color: '#9ca3af', fontSize: '14px', padding: '20px 0' }}>No tasks here</p>}
            </Box>
          </Card>

          {/* Priority Legend */}
          <Card sx={{ width: '200px', height: 'fit-content', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', p: 3 }}>
            <p style={{ fontWeight: 600, fontSize: '14px', marginBottom: '16px' }}>Priority</p>
            {Object.entries(priorityColor).map(([p, c]) => (
              <Box key={p} sx={{ display: 'flex', alignItems: 'center', gap: '10px', mb: 1.5 }}>
                <Box sx={{ width: '10px', height: '10px', borderRadius: '50%', background: c }} />
                <p style={{ fontSize: '13px', color: '#374151', margin: 0, textTransform: 'capitalize' }}>{p}</p>
                <p style={{ fontSize: '13px', color: '#6b7280', margin: '0 0 0 auto' }}>{todos.filter(t => t.priority === p).length}</p>
              </Box>
            ))}
            <hr style={{ border: 'none', borderTop: '1px solid #e5e7eb', margin: '12px 0' }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <p style={{ fontSize: '13px', color: '#6b7280', margin: 0 }}>Done</p>
              <p style={{ fontSize: '13px', fontWeight: 600, color: '#10b981', margin: 0 }}>{done}</p>
            </Box>
          </Card>
        </Box>
      )}
    </Box>
  );
};

export default Todo;
