export default function StudentSearch({ value, onChange }) {
  return (
    <div className="form-group">
      <label htmlFor="searchStudent" className="label">
        Search student
      </label>
      <input
        id="searchStudent"
        className="input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type student name..."
        autoComplete="off"
      />
    </div>
  )
}
