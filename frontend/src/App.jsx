import { useState, useEffect } from 'react'
import './App.css'

const API_URL = "http://localhost:8080/api/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  // 1. 加载列表 (相当于 ComponentDidMount)
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = () => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setTodos(data))
      .catch(err => console.error("Error fetching todos:", err));
  };

  // 2. 添加 Todo
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTodo = { title: title, completed: false };

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTodo)
    });

    setTitle(""); // 清空输入框
    fetchTodos(); // 重新加载列表
  };

  // 3. 切换完成状态
  const toggleTodo = async (id, currentStatus) => {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !currentStatus })
    });
    fetchTodos();
  };

  // 4. 删除 Todo
  const deleteTodo = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });
    fetchTodos();
  };

  return (
    <div className="app-container">
      <h1>📝 My Todo List</h1>
      
      {/* 输入区域 */}
      <form onSubmit={handleAdd} className="input-group">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add</button>
      </form>

      {/* 列表区域 */}
      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <span onClick={() => toggleTodo(todo.id, todo.completed)}>
              {todo.title}
            </span>
            <button onClick={() => deleteTodo(todo.id)} className="delete-btn">
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App