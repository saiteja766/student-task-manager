import { useEffect, useState } from "react";

const API = "http://localhost:5000/tasks";
const emptyForm = { title: "", subject: "", dueDate: "" };

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  // talk to the server, and show any error
  async function request(url, method = "GET", body) {
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body && JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setError("");
      return data;
    } catch (err) {
      setError(err.message);
    }
  }

  async function loadTasks() {
    const data = await request(API);
    if (data) setTasks(data);
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function saveTask(e) {
    e.preventDefault();
    if (!form.title.trim()) return setError("Please enter a title");
    const url = editId ? `${API}/${editId}` : API;
    const saved = await request(url, editId ? "PUT" : "POST", {
      ...form,
      subject: form.subject.trim() || "General",
    });
    if (!saved) return;
    setForm(emptyForm);
    setEditId(null);
    loadTasks();
  }

  function startEdit(task) {
    setEditId(task._id);
    setForm({
      title: task.title,
      subject: task.subject,
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "",
    });
  }

  async function changeStatus(id, status) {
    await request(`${API}/${id}`, "PUT", { status });
    loadTasks();
  }

  async function deleteTask(id) {
    await request(`${API}/${id}`, "DELETE");
    loadTasks();
  }

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <main>
      <h1>Student Task Manager</h1>

      <form onSubmit={saveTask}>
        <input name="title" placeholder="Task title" value={form.title} onChange={change} />
        <input name="subject" placeholder="Subject" value={form.subject} onChange={change} />
        <input name="dueDate" type="date" value={form.dueDate} onChange={change} />
        <button>{editId ? "Update" : "Add"}</button>
      </form>

      {error && <p className="error">{error}</p>}
      {tasks.length === 0 && <p>No tasks to show.</p>}

      <ul>
        {tasks.map((task) => (
          <li key={task._id}>
            <b>{task.title}</b> ({task.subject}) {task.dueDate?.slice(0, 10)}
            <br />
            <select value={task.status} onChange={(e) => changeStatus(task._id, e.target.value)}>
              <option value="pending">Pending</option>
              <option value="in-progress">In progress</option>
              <option value="done">Done</option>
            </select>
            <button onClick={() => startEdit(task)}>Edit</button>
            <button onClick={() => deleteTask(task._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}