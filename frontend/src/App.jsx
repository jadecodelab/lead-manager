import { useEffect, useState } from 'react';
import LeadForm from './components/LeadForm.jsx';
import LeadTable from './components/LeadTable.jsx';
import StatusFilter from './components/StatusFilter.jsx';
import { getLeads, updateLead, deleteLead } from './api.js';

function App() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    setLoading(true);
    getLeads(statusFilter === 'All' ? undefined : statusFilter)
      .then(setLeads)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [statusFilter]);

  function handleLeadCreated(lead) {
    setLeads((prev) => [lead, ...prev]);
  }

  async function handleStatusChange(id, status) {
    try {
      await updateLead(id, { status });
      setLeads((prev) =>
        prev.map((lead) => (lead.id === id ? { ...lead, status } : lead))
      );
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteLead(id);
      setLeads((prev) => prev.filter((lead) => lead.id !== id));
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div>
      <h1>Lead Manager</h1>
      <LeadForm onLeadCreated={handleLeadCreated} />
      <StatusFilter value={statusFilter} onChange={setStatusFilter} />
      <LeadTable
        leads={leads}
        loading={loading}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
