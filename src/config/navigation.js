export const navigation = [
  { path: '/', title: 'Home' },
  { path: '/about', title: 'About' },
  { path: '/services', title: 'Engineering Services' },
  { path: '/projects', title: 'Projects' },
  { path: '/leadership', title: 'Leadership' },
  { path: '/contact', title: 'Contact' },
  { path: '/request-quote', title: 'Request a Quote' },
]

export const pages = [
  ...navigation,
  { path: '/services/:slug', title: 'Service Details' },
  { path: '/projects/:slug', title: 'Project Details' },
  { path: '*', title: 'Not Found' },
]
