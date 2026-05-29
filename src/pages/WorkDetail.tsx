import { Link, useParams } from 'react-router-dom'
import { getWorkById } from '../data/works'
import { asset } from '../utils/asset'

export function WorkDetail() {
  const { id } = useParams<{ id: string }>()
  const work = id ? getWorkById(id) : undefined

  if (!work) {
    return (
      <section className="work-detail container">
        <h1 className="page-title">Work not found</h1>
        <Link to="/works" className="back-link">
          Back to Works
        </Link>
      </section>
    )
  }

  const { detail } = work

  return (
    <article className="work-detail container">
      <h1 className="work-detail__title">{detail.title}</h1>
      <div className="work-detail__meta">
        <span className="badge badge--accent">{work.year}</span>
        <span className="work-detail__categories">{detail.categories}</span>
      </div>

      <p className="work-detail__text">{detail.paragraphs[0]}</p>

      {detail.images[0] && (
        <img className="work-detail__image" src={asset(detail.images[0])} alt="" />
      )}

      {detail.headings?.[0] && <h2 className="work-detail__heading">{detail.headings[0]}</h2>}
      {detail.headings?.[1] && <h3 className="work-detail__subheading">{detail.headings[1]}</h3>}

      {detail.paragraphs[1] && <p className="work-detail__text">{detail.paragraphs[1]}</p>}

      {detail.images.slice(1).map((src) => (
        <img key={src} className="work-detail__image" src={asset(src)} alt="" />
      ))}
    </article>
  )
}
