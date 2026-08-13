import { useEffect, useState } from 'react';
import LeadForm from './components/LeadForm.jsx';
import LeadTable from './components/LeadTable.jsx';
import { getLeads } from './api.js';

function App() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLeads()
      .then(setLeads)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  function handleLeadCreated(lead) {
    setLeads((prev) => [lead, ...prev]);
  }

  return (
    <div>
      <h1>Lead Manager</h1>
      <LeadForm onLeadCreated={handleLeadCreated} />
      <LeadTable leads={leads} loading={loading} />
    </div>
  );
}

export default App;
