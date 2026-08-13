const STATUS_OPTIONS = ['New', 'Contacted', 'Qualified', 'Not Interested'];

function LeadTable({ leads, loading, onStatusChange }) {
  if (loading) {
    return <p>Loading leads...</p>;
  }

  if (leads.length === 0) {
    return <p>No leads yet.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Company</th>
          <th>Email</th>
          <th>Status</th>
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
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default LeadTable;
