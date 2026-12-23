import './App.css'
import { CourseDetailPage } from './pages/CourseDetailPage'
import { CourseListPage } from './pages/CourseListPage'
import { StudentTasksPage } from './pages/StudentTasksPage'

export default function App() {
  const courseId = window.location.pathname.match(/^\/courses\/([1-9]\d*)\/?$/)?.[1]
  const showTasks = /^\/tasks\/?$/.test(window.location.pathname)
  return (
    <div className="student-site">
      <header className="site-header">
        <nav className="site-navigation" aria-label="主导航">
          <a className="site-name" href="/">专升本学习平台</a>
          <div className="site-links">
            <a className="site-nav-link" href="/" aria-current={courseId || showTasks ? undefined : 'page'}>我的课程</a>
            <a className="site-nav-link" href="/tasks" aria-current={showTasks ? 'page' : undefined}>老师布置的任务</a>
          </div>
        </nav>
      </header>
      {showTasks ? <StudentTasksPage /> : courseId ? <CourseDetailPage courseId={courseId} /> : <CourseListPage />}
    </div>
  )
}
