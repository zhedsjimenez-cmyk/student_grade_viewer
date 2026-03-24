export default function StudentList({ students, selectedId, onSelect, onDelete }) {
  if (!students.length) {
    return <p className="panel-empty">No students found. Add one to get started.</p>
  }

  return (
    <ul className="student-list" role="list">
      {students.map((student) => {
        const isSelected = student.id === selectedId
        return (
          <li key={student.id} className={`student-item ${isSelected ? 'selected' : ''}`}>
            <button
              className="student-button"
              type="button"
              onClick={() => onSelect(student.id)}
            >
              <span className="student-name">{student.name}</span>
              <span className="student-meta">{student.grades.length} grades</span>
            </button>
            <button
              className="icon-button small"
              type="button"
              onClick={() => onDelete(student.id)}
              aria-label={`Delete ${student.name}`}
              title="Delete"
            >
              🗑
            </button>
          </li>
        )
      })}
    </ul>
  )
}
