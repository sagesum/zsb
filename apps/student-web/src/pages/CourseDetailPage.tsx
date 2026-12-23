import { Alert, Segmented, Spin } from 'antd'
import { useEffect, useState } from 'react'

type Question = { position: number; type: string; prompt: string; answer: string }

type CourseDetail = {
  id: number
  name: string
  summary: string | null
  lessonTitle: string | null
  lesson: string | null
  questions: Question[]
}

async function getJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`请求失败（${response.status}）`)
  return response.json()
}

export function CourseDetailPage({ courseId }: { courseId: string }) {
  const [detail, setDetail] = useState<CourseDetail | null>(null)
  const [detailError, setDetailError] = useState('')

  useEffect(() => {
    const request = new AbortController()
    getJson<{ course: CourseDetail }>(`/api/courses/${courseId}`, request.signal)
      .then(data => {
        if (!request.signal.aborted) setDetail(data.course)
      })
      .catch(() => {
        if (!request.signal.aborted) setDetailError('无法打开这门课程，请返回课程列表重试。')
      })
    return () => request.abort()
  }, [courseId])

  return (
    <main className="course-page course-detail-page">
      <a className="course-back" href="/">← 返回课程列表</a>
      <div className="course-heading">
        <h1>{detail?.name ?? '课程详情'}</h1>
      </div>
      {detailError && <Alert type="error" title={detailError} showIcon />}
      {!detail && !detailError && <div className="course-loading"><Spin delay={150} /></div>}
      {detail && (
        <article className="course-detail">
          {detail.summary && <p className="course-summary">{detail.summary}</p>}
          {detail.lessonTitle && (
            <section className="course-lesson">
              <h2>{detail.lessonTitle}</h2>
              <p>{detail.lesson}</p>
            </section>
          )}
          <QuestionList questions={detail.questions} />
        </article>
      )}
    </main>
  )
}

function QuestionList({ questions }: { questions: Question[] }) {
  const [type, setType] = useState('全部')
  const questionTypes = ['全部', ...new Set(questions.map(question => question.type))]
  const visibleQuestions = type === '全部' ? questions : questions.filter(question => question.type === type)

  return (
    <section className="course-practice">
      <div className="practice-heading">
        <h2>课后练习</h2>
        <span>共 {questions.length} 题</span>
      </div>
      {questions.length > 0 ? (
        <>
          <Segmented
            aria-label="按题型筛选练习"
            options={questionTypes}
            value={type}
            onChange={setType}
          />
          <ol className="question-list">
            {visibleQuestions.map(question => (
              <li key={question.position} value={question.position}>
                <span className="question-type">{question.type}</span>
                <p className="question-prompt">{question.prompt}</p>
                <details>
                  <summary>查看解析</summary>
                  <p>{question.answer}</p>
                </details>
              </li>
            ))}
          </ol>
        </>
      ) : <p className="course-empty">暂无练习题</p>}
    </section>
  )
}
