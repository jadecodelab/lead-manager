function LeadTable({ leads, loading }) {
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
            <td>{lead.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default LeadTable;
