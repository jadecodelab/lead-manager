import { useState } from 'react';
import { createLead } from '../api.js';

const EMPTY_FORM = { name: '', company: '', email: '' };

function LeadForm({ onLeadCreated }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.name.trim() || !form.company.trim() || !form.email.trim()) {
      setError('All fields are required.');
      return;
    }

    try {
      const lead = await createLead(form);
      onLeadCreated?.(lead);
      setForm(EMPTY_FORM);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
        />
      </div>
      <div>
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          type="text"
          value={form.company}
          onChange={handleChange}
        />
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="text"
          value={form.email}
          onChange={handleChange}
        />
      </div>
      {error && <p role="alert">{error}</p>}
      <button type="submit">Add Lead</button>
    </form>
  );
}

export default LeadForm;
