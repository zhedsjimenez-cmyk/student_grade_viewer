import { useState } from 'react'
import './App.css'
import AddStudentModal from './components/AddStudentModal'
import GradePanel from './components/GradePanel'
import Navbar from './components/Navbar'
import Notification from './components/Notification'
import StudentList from './components/StudentList'
import StudentSearch from './components/StudentSearch'

const createId = () => (typeof crypto !== 'undefined' ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`)

const initialSubjects = [
  { id: 'edp', name: 'Event Driven Programming' },
  { id: 'net', name: 'Networking 1' },
  { id: 'ads', name: 'Advance Database System' },
  { id: 'phi', name: 'Philippine Literature' },
  { id: 'dan', name: 'Dance' },
  { id: 'ip', name: 'IPT' },
  { id: 'st', name: 'STS' },
]

const initialStudents = []

export default function App() {
  const [students, setStudents] = useState(initialStudents)
  const [search, setSearch] = useState('')
  const [selectedStudentId, setSelectedStudentId] = useState(null)
  const [subjectFilter, setSubjectFilter] = useState('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [notification, setNotification] = useState(null)

  const term = search.trim().toLowerCase()
  const filteredStudents = term
    ? students.filter((s) => s.name.toLowerCase().includes(term))
    : students

  const selectedStudent = students.find((s) => s.id === selectedStudentId) ?? null

  const addStudent = ({ name, initialGrade }) => {
    const student = {
      id: createId(),
      name,
      grades: initialGrade ? [initialGrade] : [],
    }
    setStudents((prev) => [student, ...prev])
    setSelectedStudentId(student.id)
    setNotification({ message: `Added ${name}`, type: 'success' })
  }

  const deleteStudent = (studentId) => {
    setStudents((prev) => prev.filter((s) => s.id !== studentId))
    if (selectedStudentId === studentId) {
      setSelectedStudentId(students[0]?.id ?? null)
    }
    setNotification({ message: 'Student removed', type: 'error' })
  }

  const addGrade = (studentId, grade) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === studentId ? { ...student, grades: [...student.grades, grade] } : student,
      ),
    )
    setNotification({ message: 'Grade added', type: 'success' })
  }

  const deleteGrade = (studentId, subjectId) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === studentId
          ? { ...student, grades: student.grades.filter((g) => g.subjectId !== subjectId) }
          : student,
      ),
    )
    setNotification({ message: 'Grade removed', type: 'error' })
  }

  const clearGrades = (studentId) => {
    setStudents((prev) =>
      prev.map((student) => (student.id === studentId ? { ...student, grades: [] } : student)),
    )
    setNotification({ message: 'Grades cleared', type: 'info' })
  }

  const reset = () => {
    setStudents(initialStudents)
    setSearch('')
    setSelectedStudentId(null)
    setSubjectFilter('all')
    setNotification({ message: 'Data reset', type: 'info' })
  }

  return (
    <div className="app">
      <Navbar title="Student Grade Viewer" onAdd={() => setModalOpen(true)} onReset={reset} />

      <main className="layout">
        <aside className="panel">
          <StudentSearch value={search} onChange={setSearch} />
          <StudentList
            students={filteredStudents}
            selectedId={selectedStudentId}
            onSelect={setSelectedStudentId}
            onDelete={deleteStudent}
          />
        </aside>

        <section className="panel">
          <GradePanel
            student={selectedStudent}
            subjects={initialSubjects}
            subjectFilterId={subjectFilter}
            onChangeSubjectFilter={setSubjectFilter}
            onAddGrade={addGrade}
            onDeleteGrade={deleteGrade}
            onClearGrades={clearGrades}
          />
        </section>
      </main>

      {modalOpen && (
        <AddStudentModal
          subjects={initialSubjects}
          onSubmit={addStudent}
          onClose={() => setModalOpen(false)}
        />
      )}

      <Notification
        message={notification?.message}
        type={notification?.type}
        onClose={() => setNotification(null)}
      />
    </div>
  )
}
