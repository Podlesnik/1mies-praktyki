import { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000';

export default function TicketsPage() {
  const [tickets, setTickets] = useState([]);
  const [form, setForm] = useState({ title: '', description: '' });
  const [tags, setTags] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [filterTag, setFilterTag] = useState('');

useEffect(() => {
  axios.get(`${API}/tags`).then(res => setTags(res.data));
  reloadTickets();
}, []);

async function reloadTickets() {
  const { data: ticketsRaw } = await axios.get(`${API}/tickets`);
  const { data: ticketTags } = await axios.get(`${API}/ticketTags?_expand=tag`);
  const enriched = ticketsRaw.map(t => ({
    ...t,
    tags: ticketTags.filter(tt => tt.ticketId === t.id).map(tt => tt.tag)
  }));
  setTickets(enriched);
}

  const addTicket = () => {
    if (!form.title.trim()) return;
    axios.post(`${API}/tickets`, { ...form, userId: 1 }).then(res => {
      const ticket = res.data;
      const tagPromises = selectedTags.map(tagId =>
        axios.post(`${API}/ticketTags`, { ticketId: ticket.id, tagId })
      );
      Promise.all(tagPromises).then(() => {
        reloadTickets();
        setForm({ title: '', description: '' });
        setSelectedTags([]);
      });
    });
  };

  const delTicket = id =>
    axios.delete(`${API}/tickets/${id}`).then(() => reloadTickets());

  const handleTagToggle = tagId =>
    setSelectedTags(prev =>
      prev.includes(tagId) ? prev.filter(i => i !== tagId) : [...prev, tagId]
    );

  const filtered = filterTag
    ? tickets.filter(t => t.tags?.some(tg => tg.name === filterTag))
    : tickets;

  return (
    <div>
      <h2>Help-Desk</h2>

      {/* FORMULARZ */}
      <form onSubmit={e => { e.preventDefault(); addTicket(); }}>
        <input
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          placeholder="Tytuł wniosku"
          required
        />
        <textarea
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
          placeholder="Opisz problem"
        />

        {/* CHECKLISTA TAGÓW */}
        <div style={{ marginTop: 8 }}>
          {tags.map(tag => (
            <label key={tag.id} style={{ marginRight: 8 }}>
              <input
                type="checkbox"
                checked={selectedTags.includes(tag.id)}
                onChange={() => handleTagToggle(tag.id)}
              />
              {tag.name}
            </label>
          ))}
        </div>

        <button type="submit">Zgłoś</button>
      </form>

      {/* FILTR – lista rozwijana */}
      <div style={{ marginTop: 12 }}>
        <select value={filterTag} onChange={e => setFilterTag(e.target.value)}>
          <option value="">Wszystkie</option>
          {tags.map(tag => (
            <option key={tag.id} value={tag.name}>{tag.name}</option>
          ))}
        </select>
        <button onClick={() => setFilterTag('')}>Wyczyść</button>
      </div>

      {/* LISTA */}
      <ul>
        {filtered.map(t => (
          <li key={t.id}>
            {t.title} – {t.status}
            {t.tags?.map(tg => (
              <span key={tg.id} style={{ marginLeft: 6, fontSize: 12, color: 'gray' }}>
                #{tg.name}
              </span>
            ))}
            <button onClick={() => delTicket(t.id)} style={{ marginLeft: 8 }}>Usuń</button>
          </li>
        ))}
      </ul>
    </div>
  );
}