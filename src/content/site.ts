export type WorkItem = { name: string; years: string; summary: string; url?: string }
export type SiteLink = { label: string; href: string }
export type Site = {
  name: string
  tagline: string
  about: string[]
  companies: WorkItem[]
  projects: WorkItem[]
  contact: SiteLink[]
}

export const site: Site = {
  name: 'Your Name',
  tagline: 'Placeholder tagline',
  about: [
    'This paragraph is placeholder text.',
    'This paragraph is placeholder text too.',
  ],
  companies: [
    {
      name: 'Placeholder Company',
      years: 'Placeholder years',
      summary: 'Placeholder summary for this company.',
      url: 'https://example.com/placeholder-company',
    },
  ],
  projects: [
    {
      name: 'Placeholder Project',
      years: 'Placeholder years',
      summary: 'Placeholder summary for this project.',
      url: 'https://example.com/placeholder-project',
    },
  ],
  contact: [
    { label: 'Placeholder email', href: 'mailto:placeholder@example.com' },
    { label: 'Placeholder profile', href: 'https://example.com/placeholder-profile' },
  ],
}
