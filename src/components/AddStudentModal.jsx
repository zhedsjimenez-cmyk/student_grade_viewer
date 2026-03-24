import { useState } from 'react'
import Modal from './Modal'

export default function AddStudentModal({ subjects, onSubmit, onClose }) {
  const [name, setName] = useState('')
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? '')
  const [score, setScore] = useState('')

  const canSubmit = name.trim().length > 0

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!canSubmit) return

    const grade = {
      subjectId: subjectId || subjects[0]?.id,
      score: Number(score) || 0,
    }

    onSubmit({ name: name.trim(), initialGrade: grade })
    onClose()
  }

  return (
    <Modal title="Add student" onClose={onClose}>
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="label" htmlFor="studentName">
            Student name
          </label>
          <input
            id="studentName"
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Zheada Jimenez"
            autoFocus
          />
        </div>

        <fieldset className="form-group">
          <legend className="label">Optional first grade</legend>
          <div className="form-row">
            <label className="label">
              Subject
              <select
                className="select"
                value={subjectId}
                onChange={(e) => setSubjectId(e.target.value)}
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
                value={score}
                onChange={(e) => setScore(e.target.value)}
                placeholder="e.g. 88"
                inputMode="numeric"
              />
            </label>
          </div>
        </fieldset>

        <div className="modal-actions">
          <button className="button secondary" type="button" onClick={onClose}>
            Cancel
          </button>
          <button className="button" type="submit" disabled={!canSubmit}>
            Save student
          </button>
        </div>
      </form>
    </Modal>
  )
}
