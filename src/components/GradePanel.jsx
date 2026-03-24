import { useMemo, useState } from 'react'

function computeAverage(grades) {
  if (!grades.length) return null
  const total = grades.reduce((sum, grade) => sum + grade.score, 0)
  return total / grades.length
}

export default function GradePanel({
  student,
  subjects,
  subjectFilterId,
  onChangeSubjectFilter,
  onAddGrade,
  onDeleteGrade,
  onClearGrades,
}) {
  const [newGradeSubject, setNewGradeSubject] = useState(subjects[0]?.id ?? '')
  const [newGradeScore, setNewGradeScore] = useState('')

  const subjectMap = useMemo(
    () => subjects.reduce((acc, subject) => ({ ...acc, [subject.id]: subject }), {}),
    [subjects],
  )

  const filteredGrades = useMemo(() => {
    if (!subjectFilterId || subjectFilterId === 'all') return student?.grades ?? []
    return (student?.grades ?? []).filter((grade) => grade.subjectId === subjectFilterId)
  }, [student, subjectFilterId])

  const average = computeAverage(filteredGrades)

  const handleAddGrade = (event) => {
    event.preventDefault()
    if (!student) return
    const score = Number(newGradeScore)
    if (!newGradeSubject || Number.isNaN(score) || score < 0 || score > 100) return

    onAddGrade(student.id, { subjectId: newGradeSubject, score })
    setNewGradeScore('')
  }

  if (!student) {
    return <p className="panel-empty">Select a student to view their grades.</p>
  }

  return (
    <div className="grade-panel">
      <div className="grade-panel-header">
        <div>
          <h2>{student.name}</h2>
          <p className="muted">Select a subject to filter grades and compute average.</p>
        </div>
        <div className="grade-panel-actions">
          <label className="label">
            Subject filter
            <select
              className="select"
              value={subjectFilterId}
              onChange={(e) => onChangeSubjectFilter(e.target.value)}
            >
              <option value="all">All subjects</option>
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>
              ))}
            </select>
          </label>
          <button className="button secondary" type="button" onClick={() => onClearGrades(student.id)}>
            Clear
          </button>
        </div>
      </div>

      <div className="grade-summary">
        <div className="summary-item">
          <strong>Total grades</strong>
          <span>{filteredGrades.length}</span>
        </div>
        <div className="summary-item">
          <strong>Average</strong>
          <span>{average === null ? '—' : average.toFixed(1)}</span>
        </div>
      </div>

      <table className="grade-table">
        <thead>
          <tr>
            <th>Subject</th>
            <th className="numeric">Grade</th>
            <th className="actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredGrades.length === 0 ? (
            <tr>
              <td colSpan={3} className="empty-row">
                No grades match the current filter.
              </td>
            </tr>
          ) : (
            filteredGrades.map((grade) => (
              <tr key={`${grade.subjectId}-${grade.score}-${grade.id ?? ''}`}>
                <td>{subjectMap[grade.subjectId]?.name ?? 'Unknown'}</td>
                <td className="numeric">{grade.score}</td>
                <td className="actions">
                  <button
                    className="icon-button small"
                    type="button"
                    onClick={() => onDeleteGrade(student.id, grade.subjectId)}
                    aria-label={`Delete grade for ${subjectMap[grade.subjectId]?.name ?? 'subject'}`}
                  >
                    🗑
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <form className="grade-form" onSubmit={handleAddGrade}>
        <h3 className="form-title">Add grade</h3>
        <div className="form-row">
          <label className="label">
            Subject
            <select
              className="select"
              value={newGradeSubject}
              onChange={(e) => setNewGradeSubject(e.target.value)}
            >
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>
              ))}
            </select>
          </label>

          <label className="label">
            Grade
            <input
              className="input"
              value={newGradeScore}
              onChange={(e) => setNewGradeScore(e.target.value)}
              placeholder="0–100"
              inputMode="numeric"
            />
          </label>
        </div>

        <button className="button" type="submit">
          Add grade
        </button>
      </form>
    </div>
  )
}
