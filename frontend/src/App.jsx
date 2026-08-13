import LeadForm from './components/LeadForm.jsx';

function App() {
  return (
    <div>
      <h1>Lead Manager</h1>
      <LeadForm onLeadCreated={(lead) => console.log(lead)} />
    </div>
  );
}

export default App;
