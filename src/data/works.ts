export interface WorkDetail {
  title: string
  categories: string
  paragraphs: string[]
  headings?: string[]
  images: string[]
}

export interface Work {
  id: string
  title: string
  year: number
  category: string
  description: string
  thumbnail: string
  featured: boolean
  detail: WorkDetail
}

const LOREM =
  'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.'

export const works: Work[] = [
  {
    id: 'designing-dashboards',
    title: 'Designing Dashboards',
    year: 2020,
    category: 'Dashboard',
    description: LOREM,
    thumbnail: 'images/dashboard.png',
    featured: true,
    detail: {
      title: 'Designing Dashboards with usability in mind',
      categories: 'Dashboard, User Experience Design',
      paragraphs: [LOREM, LOREM],
      headings: ['Heading 1', 'Heading 2'],
      images: [
        'images/detail-dashboard.png',
        'images/car.png',
        'images/order.png',
      ],
    },
  },
  {
    id: 'vibrant-portraits',
    title: 'Vibrant Portraits of 2020',
    year: 2018,
    category: 'Illustration',
    description: LOREM,
    thumbnail: 'images/portrait.png',
    featured: true,
    detail: {
      title: 'Vibrant Portraits of 2020',
      categories: 'Illustration, Art Direction',
      paragraphs: [LOREM, LOREM],
      headings: ['Heading 1', 'Heading 2'],
      images: ['images/portrait.png', 'images/car.png'],
    },
  },
  {
    id: 'malayalam-type',
    title: '36 Days of Malayalam type',
    year: 2018,
    category: 'Typography',
    description: LOREM,
    thumbnail: 'images/typography.png',
    featured: true,
    detail: {
      title: '36 Days of Malayalam type',
      categories: 'Typography, Lettering',
      paragraphs: [LOREM, LOREM],
      headings: ['Heading 1', 'Heading 2'],
      images: ['images/typography.png'],
    },
  },
  {
    id: 'components',
    title: 'Components',
    year: 2018,
    category: 'Components, Design',
    description: LOREM,
    thumbnail: 'images/components.png',
    featured: false,
    detail: {
      title: 'Components',
      categories: 'Components, Design',
      paragraphs: [LOREM, LOREM],
      headings: ['Heading 1', 'Heading 2'],
      images: ['images/components.png'],
    },
  },
]

export const featuredWorks = works.filter((w) => w.featured)

export function getWorkById(id: string): Work | undefined {
  return works.find((w) => w.id === id)
}
