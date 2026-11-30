import { useEffect, useState } from 'react';

const API = 'http://localhost:3000/tasks'; // le navigateur appelle l'API via ton PC

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  // Charge la liste depuis l'API
  const load = async () => {
    const res = await fetch(API);
    setTasks(await res.json());
  };

  useEffect(() => { load(); }, []); // [] = une seule fois au chargement

  const add = async () => {
    if (!title.trim()) return;
    await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    setTitle('');
    load();
  };

  const toggle = async (task) => {
    await fetch(`${API}/${task.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done: !task.done }),
    });
    load();
  };

  const remove = async (id) => {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Mes tâches</h1>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Nouvelle tâche" />
      <button onClick={add}>Ajouter</button>
      <ul>
        {tasks.map(t => (
          <li key={t.id}>
            <input type="checkbox" checked={!!t.done} onChange={() => toggle(t)} />
            <span style={{ textDecoration: t.done ? 'line-through' : 'none' }}>{t.title}</span>
            {t.priority && <small> [{t.priority}]</small>}
            <button onClick={() => remove(t.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}