import { useState } from 'react';

const STATUS_OPTIONS = ['New', 'Contacted', 'Qualified', 'Not Interested'];

function LeadTable({ leads, loading, onStatusChange, onDelete }) {
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  if (loading) {
    return <p>Loading leads...</p>;
  }

  if (leads.length === 0) {
    return <p>No leads yet.</p>;
  }

  function handleDeleteClick(id) {
    if (pendingDeleteId === id) {
      setPendingDeleteId(null);
      onDelete(id);
    } else {
      setPendingDeleteId(id);
    }
  }

  function handleDeleteBlur(id) {
    if (pendingDeleteId === id) {
      setPendingDeleteId(null);
    }
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Company</th>
          <th>Email</th>
          <th>Status</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {leads.map((lead) => (
          <tr key={lead.id}>
            <td>{lead.name}</td>
            <td>{lead.company}</td>
            <td>{lead.email}</td>
            <td>
              <select
                value={lead.status}
                onChange={(event) => onStatusChange(lead.id, event.target.value)}
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </td>
            <td>
              <button
                type="button"
                onClick={() => handleDeleteClick(lead.id)}
                onBlur={() => handleDeleteBlur(lead.id)}
              >
                {pendingDeleteId === lead.id ? 'Confirm?' : 'Delete'}
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default LeadTable;
