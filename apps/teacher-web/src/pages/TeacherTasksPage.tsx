import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

type Person = { id: string; name: string }
type Profiles = { teachers: Person[]; students: Person[]; csrfToken: string }
type Task = { id: number; title: string; studentName: string; content: string }

export function TeacherTasksPage() {
  const [profiles, setProfiles] = useState<Profiles | null>(null)
  const [teacherId, setTeacherId] = useState('')
  const [studentId, setStudentId] = useState('')
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tasks, setTasks] = useState<Task[]>([])
  const [taskError, setTaskError] = useState('')
  const [message, setMessage] = useState('')
  const [publishing, setPublishing] = useState(false)
  const [loadingTasks, setLoadingTasks] = useState(true)
  const [refresh, setRefresh] = useState(0)

  useEffect(() => {
    const request = new AbortController()
    fetch('/api/task-profiles', { signal: request.signal })
      .then(response => {
        if (!response.ok) throw new Error()
        return response.json() as Promise<Profiles>
      })
      .then(data => {
        setProfiles(data)
        setTeacherId(data.teachers[0]?.id ?? '')
      })
      .catch(() => {
        if (!request.signal.aborted) setMessage('测试名单加载失败，请刷新页面重试。')
      })
    return () => request.abort()
  }, [])

  useEffect(() => {
    if (!teacherId) return
    const request = new AbortController()
    fetch(`/api/tasks?teacherId=${encodeURIComponent(teacherId)}`, { signal: request.signal })
      .then(response => {
        if (!response.ok) throw new Error()
        return response.json() as Promise<{ tasks: Task[] }>
      })
      .then(data => {
        if (!request.signal.aborted) setTasks(data.tasks)
      })
      .catch(() => {
        if (!request.signal.aborted) setTaskError('已发布任务加载失败，请刷新重试。')
      })
      .finally(() => {
        if (!request.signal.aborted) setLoadingTasks(false)
      })
    return () => request.abort()
  }, [teacherId, refresh])

  async function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!profiles || publishing) return
    if (!title.trim() || !content.trim()) {
      setMessage('请填写任务标题和任务内容。')
      return
    }
    setPublishing(true)
    setMessage('')
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-csrf-token': profiles.csrfToken },
        body: JSON.stringify({ teacherId, studentId, title, content }),
      })
      if (!response.ok) throw new Error()
      setTitle('')
      setContent('')
      setTaskError('')
      setLoadingTasks(true)
      setRefresh(value => value + 1)
      setMessage(`已发布给${profiles.students.find(student => student.id === studentId)?.name ?? '所选学生'}。`)
    } catch {
      setMessage('任务发布失败，请刷新页面后重试。')
    } finally {
      setPublishing(false)
    }
  }

  return (
    <main className="width">
      <h1>布置任务</h1>
      <form onSubmit={publish}>
        <fieldset disabled={!profiles || publishing}>
          <div className="people">
            <label>布置老师
              <select required value={teacherId} onChange={event => {
                setLoadingTasks(true)
                setTaskError('')
                setTeacherId(event.target.value)
              }}>
                {profiles?.teachers.map(person => <option key={person.id} value={person.id}>{person.name}</option>)}
              </select>
            </label>
            <label>接收学生
              <select required value={studentId} onChange={event => setStudentId(event.target.value)}>
                <option value="" disabled>选择测试学生</option>
                {profiles?.students.map(person => <option key={person.id} value={person.id}>{person.name}</option>)}
              </select>
            </label>
          </div>
          <label>任务标题
            <input required maxLength={100} value={title} onChange={event => setTitle(event.target.value)} placeholder="例如：复习函数与极限" />
          </label>
          <label>任务内容
            <textarea required maxLength={2000} rows={5} value={content} onChange={event => setContent(event.target.value)} placeholder="说明要读的讲义、要做的练习和完成要求" />
          </label>
          <button type="submit">{publishing ? '发布中…' : '发布任务'}</button>
        </fieldset>
        {message && <p className="message" role="status">{message}</p>}
      </form>
      <section className="history">
        <h2>已发布任务</h2>
        {taskError ? <p role="alert">{taskError}</p> : loadingTasks ? <p>{profiles ? '正在加载任务…' : '等候测试名单'}</p> : (
          tasks.length ? (
            <ul>
              {tasks.map(task => (
                <li key={task.id}>
                  <h3>{task.title}</h3>
                  <div className="recipient">接收学生 · {task.studentName}</div>
                  <p>{task.content}</p>
                </li>
              ))}
            </ul>
          ) : <p>当前老师还没有发布任务。</p>
        )}
      </section>
    </main>
  )
}
