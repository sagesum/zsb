import { Alert, Spin } from 'antd'
import { useEffect, useState } from 'react'

type Course = { id: number; name: string; summary: string | null }

async function getJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`请求失败（${response.status}）`)
  return response.json()
}

export function CourseListPage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [listLoading, setListLoading] = useState(true)
  const [listError, setListError] = useState('')

  useEffect(() => {
    const request = new AbortController()
    getJson<{ courses: Course[] }>('/api/courses', request.signal)
      .then(data => setCourses(data.courses))
      .catch(() => {
        if (!request.signal.aborted) setListError('课程列表加载失败，请刷新页面重试。')
      })
      .finally(() => {
        if (!request.signal.aborted) setListLoading(false)
      })
    return () => request.abort()
  }, [])

  return (
    <main className="course-page">
      <div className="course-heading">
        <h1>我的课程</h1>
        {!listLoading && !listError && courses.length > 0 && <span>共 {courses.length} 门</span>}
      </div>
      {listError ? (
        <Alert type="error" title={listError} showIcon />
      ) : listLoading ? (
        <div className="course-loading"><Spin delay={150} /></div>
      ) : courses.length > 0 ? (
        <ul className="course-list">
          {courses.map(course => (
            <li key={course.id}>
              <a className="course-card" href={`/courses/${course.id}`}>
                <h2>{course.name}</h2>
                <p>{course.summary ?? '暂无课程简介'}</p>
                <span className="course-arrow" aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="course-empty">暂无课程</p>
      )}
    </main>
  )
}
