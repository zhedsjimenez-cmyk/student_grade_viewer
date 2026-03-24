export default function Navbar({ title, onAdd, onReset }) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <h1>{title}</h1>
      </div>
      <div className="navbar-actions">
        <button className="button secondary" type="button" onClick={onReset}>
          Reset data
        </button>
        <button className="button" type="button" onClick={onAdd}>
          + Add student
        </button>
      </div>
    </header>
  )
}
