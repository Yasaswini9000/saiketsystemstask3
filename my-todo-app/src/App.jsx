import React, { useState, useEffect } from 'react';

const TodoApp = () => {
  // --- 1. STATE INITIALIZATION ---
  const [tasks, setTasks] = useState(() => {
    // Load saved tasks from LocalStorage on startup
    const saved = localStorage.getItem("my_tasks");
    return saved ? JSON.parse(saved) : [];
  });
  
  const [inputValue, setInputValue] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");

  // --- 2. PERSISTENCE ---
  useEffect(() => {
    localStorage.setItem("my_tasks", JSON.stringify(tasks));
  }, [tasks]);

  // --- 3. CRUD OPERATIONS ---

  // CREATE
  const addTask = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    const newTask = { id: Date.now(), text: inputValue, completed: false };
    setTasks([...tasks, newTask]);
    setInputValue("");
  };

  // DELETE
  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // UPDATE (Toggle Status)
  const toggleComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  // UPDATE (Edit Text)
  const startEdit = (task) => {
    setEditingId(task.id);
    setEditValue(task.text);
  };

  const saveEdit = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, text: editValue } : t));
    setEditingId(null);
  };

  // --- 4. RENDER / UI ---
  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h1 style={styles.title}>Task Master</h1>
        
        {/* Input Form */}
        <form onSubmit={addTask} style={styles.inputArea}>
          <input 
            style={styles.input}
            placeholder="Add a new goal..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" style={styles.addButton}>Add</button>
        </form>

        {/* Task List */}
        <div style={styles.list}>
          {tasks.map(task => (
            <div key={task.id} style={{
              ...styles.item, 
              backgroundColor: task.completed ? '#f0fdf4' : 'white',
              opacity: task.completed ? 0.8 : 1
            }}>
              {editingId === task.id ? (
                <div style={styles.editGroup}>
                  <input 
                    style={styles.editInput}
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    autoFocus
                  />
                  <button onClick={() => saveEdit(task.id)} style={styles.saveBtn}>Save</button>
                </div>
              ) : (
                <>
                  <div style={styles.content} onClick={() => toggleComplete(task.id)}>
                    <input type="checkbox" checked={task.completed} readOnly />
                    <span style={{
                      textDecoration: task.completed ? 'line-through' : 'none',
                      color: task.completed ? '#666' : '#333'
                    }}>
                      {task.text}
                    </span>
                  </div>
                  <div style={styles.actions}>
                    <button onClick={() => startEdit(task)} style={styles.btn}>Edit</button>
                    <button onClick={() => deleteTask(task.id)} style={styles.deleteBtn}>Delete</button>
                  </div>
                </>
              )}
            </div>
          ))}
          {tasks.length === 0 && <p style={styles.empty}>Your list is empty. Start by adding a task!</p>}
        </div>
      </div>
    </div>
  );
};

// --- 5. MODERN BEAUTIFUL STYLES ---
const styles = {
  wrapper: { minHeight: '100vh', backgroundColor: '#eef2f3', padding: '40px 20px', fontFamily: 'Inter, sans-serif' },
  card: { maxWidth: '450px', margin: '0 auto', backgroundColor: '#fff', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', padding: '30px' },
  title: { fontSize: '24px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '20px', textAlign: 'center' },
  inputArea: { display: 'flex', gap: '10px', marginBottom: '25px' },
  input: { flex: 1, padding: '12px 15px', borderRadius: '8px', border: '1px solid #ddd', outline: 'none', transition: 'border 0.3s' },
  addButton: { padding: '12px 20px', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' },
  list: { display: 'flex', flexDirection: 'column', gap: '12px' },
  item: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', borderRadius: '12px', border: '1px solid #f0f0f0', transition: 'all 0.2s shadow' },
  content: { display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', flex: 1 },
  actions: { display: 'flex', gap: '8px' },
  btn: { padding: '6px 10px', fontSize: '12px', borderRadius: '6px', border: '1px solid #ddd', cursor: 'pointer', background: '#fff' },
  deleteBtn: { padding: '6px 10px', fontSize: '12px', borderRadius: '6px', border: 'none', cursor: 'pointer', background: '#fee2e2', color: '#dc2626' },
  editGroup: { display: 'flex', flex: 1, gap: '10px' },
  editInput: { flex: 1, padding: '5px', borderRadius: '4px', border: '1px solid #4f46e5' },
  saveBtn: { background: '#4f46e5', color: 'white', border: 'none', borderRadius: '4px', padding: '5px 10px' },
  empty: { textAlign: 'center', color: '#999', marginTop: '20px' }
};

export default TodoApp;