import { WorkItem } from '../components/WorkItem'
import { works } from '../data/works'

export function Works() {
  return (
    <section className="works-page container">
      <h1 className="page-title">Work</h1>
      <div className="works-list">
        {works.map((work) => (
          <WorkItem key={work.id} work={work} />
        ))}
      </div>
    </section>
  )
}
