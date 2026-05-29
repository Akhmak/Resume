import { Link } from 'react-router-dom'
import type { Work } from '../data/works'
import { asset } from '../utils/asset'

interface WorkItemProps {
  work: Work
}

export function WorkItem({ work }: WorkItemProps) {
  return (
    <article className="work-item">
      <Link to={`/works/${work.id}`} className="work-item__link">
        <img className="work-item__image" src={asset(work.thumbnail)} alt={work.title} />
        <div className="work-item__content">
          <h2 className="work-item__title">{work.title}</h2>
          <div className="work-item__meta">
            <span className="badge badge--dark">{work.year}</span>
            <span className="work-item__category">{work.category}</span>
          </div>
          <p className="work-item__description">{work.description}</p>
        </div>
      </Link>
    </article>
  )
}
