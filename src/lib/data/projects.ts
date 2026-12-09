export type ProjectPlatform = 'web' | 'ios' | 'android'

export interface Project {
  slug: 'nodoCrm' | 'nodoSite'
  url: string
  featured?: boolean
  platforms: ProjectPlatform[]
  stack: string[]
  /** Headline shown inside the browser-frame preview when there is no screenshot. */
  previewHeadline: string
  /** Optional screenshot rendered inside the browser frame. */
  image?: string
  /** Optional native-app screenshot rendered inside the phone frame. */
  phoneImage?: string
  storeLinks?: Partial<Record<'ios' | 'android', string>>
}

export const projects: Project[] = [
  {
    slug: 'nodoCrm',
    url: 'https://crm.nodo.co.nz',
    featured: true,
    platforms: ['web', 'ios', 'android'],
    stack: ['Next.js 16', 'React Native', 'Expo', 'TypeScript', 'Prisma', 'Postgres', 'Auth.js', 'Vercel'],
    previewHeadline: 'Quote it. Win it. Get stuck in.',
    image: '/images/projects/nodo-crm.jpg',
    phoneImage: '/images/projects/nodo-crm-app.jpg',
  },
  {
    slug: 'nodoSite',
    url: 'https://nodo.co.nz',
    platforms: ['web'],
    stack: ['Next.js 16', 'TypeScript', 'Tailwind v4', 'GSAP', 'Upstash Redis', 'Vercel Blob'],
    previewHeadline: 'Brands, marketing and websites built to grow.',
    image: '/images/projects/nodo-site.jpg',
  },
]
