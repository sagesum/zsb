import { Alert, Select, Spin } from 'antd'
import { useEffect, useState } from 'react'

type Student = { id: string; name: string }
type Task = { id: number; teacherName: string; title: string; content: string }

export function StudentTasksPage() {
  const [students, setStudents] = useState<Student[]>([])
  const [studentId, setStudentId] = useState('')
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const request = new AbortController()
    fetch('/api/task-profiles', { signal: request.signal })
      .then(response => {
        if (!response.ok) throw new Error('无法加载测试学生')
        return response.json()
      })
      .then(({ students }) => {
        setStudents(students)
        setStudentId(students[0]?.id ?? '')
        if (!students.length) setLoading(false)
      })
      .catch(() => {
        if (request.signal.aborted) return
        setError('测试学生加载失败，请刷新重试。')
        setLoading(false)
      })
    return () => request.abort()
  }, [])

  useEffect(() => {
    if (!studentId) return
    const request = new AbortController()
    fetch(`/api/tasks?studentId=${encodeURIComponent(studentId)}`, { signal: request.signal })
      .then(response => {
        if (!response.ok) throw new Error('无法加载任务')
        return response.json()
      })
      .then(({ tasks }) => {
        if (!request.signal.aborted) setTasks(tasks)
      })
      .catch(() => {
        if (!request.signal.aborted) setError('任务加载失败，请刷新重试。')
      })
      .finally(() => {
        if (!request.signal.aborted) setLoading(false)
      })
    return () => request.abort()
  }, [studentId])

  return (
    <main className="course-page">
      <div className="course-heading"><h1>老师布置的任务</h1></div>
      <div className="task-student-picker">
        <label htmlFor="demo-student">测试学生</label>
        <Select
          id="demo-student"
          value={studentId || undefined}
          placeholder="选择学生"
          options={students.map(student => ({ value: student.id, label: student.name }))}
          onChange={id => {
            setLoading(true)
            setError('')
            setStudentId(id)
          }}
        />
      </div>
      {error && <Alert type="error" title={error} showIcon />}
      {loading && <div className="course-loading"><Spin delay={150} /></div>}
      {!loading && !error && (
        tasks.length ? (
          <ul className="course-list">
            {tasks.map(task => (
              <li className="course-lesson task-card" key={task.id}>
                <h2>{task.title}</h2>
                <div className="course-summary">{task.teacherName}布置</div>
                <p>{task.content}</p>
              </li>
            ))}
          </ul>
        ) : <p className="course-empty">当前学生暂无老师布置的任务。</p>
      )}
    </main>
  )
}
