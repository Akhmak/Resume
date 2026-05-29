export interface Post {
  id: string
  title: string
  date: string
  categories: string
  excerpt: string
}

export const posts: Post[] = [
  {
    id: 'design-system',
    title: 'Making a design system from scratch',
    date: '12 Feb 2020',
    categories: 'Design, Pattern',
    excerpt:
      'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.',
  },
  {
    id: 'typography-tips',
    title: 'Creating a Great Typography System',
    date: '12 Feb 2020',
    categories: 'Design, Typography',
    excerpt:
      'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.',
  },
]
