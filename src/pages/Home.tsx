import { PostCard } from '../components/PostCard'
import { WorkItem } from '../components/WorkItem'
import { posts } from '../data/posts'
import { featuredWorks } from '../data/works'
import { asset } from '../utils/asset'

export function Home() {
  return (
    <>
      <section className="hero container">
        <div className="hero__content">
          <h1 className="hero__title">Hi, I am John, Creative Technologist</h1>
          <p className="hero__text">
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit
            officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud
            amet.
          </p>
          <a className="btn" href="/resume.pdf" download>
            Download Resume
          </a>
        </div>
        <div className="hero__image-wrap">
          <img className="hero__image" src={asset('images/avatar.png')} alt="John" />
        </div>
      </section>

      <section className="recent-posts">
        <div className="container">
          <h2 className="section-title">Recent posts</h2>
          <div className="posts-grid">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="featured-works container">
        <h2 className="section-title">Featured works</h2>
        <div className="works-list">
          {featuredWorks.map((work) => (
            <WorkItem key={work.id} work={work} />
          ))}
        </div>
      </section>
    </>
  )
}
