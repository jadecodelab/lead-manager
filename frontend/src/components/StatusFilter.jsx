const STATUS_OPTIONS = ['All', 'New', 'Contacted', 'Qualified', 'Not Interested'];

function StatusFilter({ value, onChange }) {
  return (
    <select value={value} onChange={(event) => onChange(event.target.value)}>
      {STATUS_OPTIONS.map((status) => (
        <option key={status} value={status}>
          {status}
        </option>
      ))}
    </select>
  );
}

export default StatusFilter;
