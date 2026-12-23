import fallbackCatalog from './skills-fallback.json'

export type SkillCategory = {
  id: string
  label: string
  description: string
}

export type SkillAnatomy = {
  skillMdLines: number
  approxTokens: number
  references: string[]
  scripts: string[]
  testScripts: string[]
  assets: string[]
  hasExamples: boolean
}

export type SkillEntry = {
  slug: string
  name: string
  displayName: string
  shortDescription: string
  description: string
  defaultPrompt: string
  invocation: 'human-only' | 'auto-or-explicit'
  category: string
  order: number
  featured: boolean
  painSolved: string
  keyPrinciple: string
  tags: string[]
  demoPath: string | null
  guidePath?: string | null
  installCommand: string
  skillPath: string
  anatomy: SkillAnatomy
}

export type SkillCaseStudy = {
  slug: string
  title: string
  kind: string
  summary: string
  repoUrl?: string
}

export type SkillsCatalogData = {
  schemaVersion: number
  repository: string
  website: string
  author: {
    name: string
    github: string
    website: string
  }
  thesis: {
    headline: string
    summary: string
  }
  categories: SkillCategory[]
  skillCount: number
  skills: SkillEntry[]
  caseStudies: SkillCaseStudy[]
}

export const SKILLS_SITE = 'https://www.rakeshcheekatimala.space'
const CATALOG_REVALIDATE_SECONDS = 300
const RAW_BASE = 'https://raw.githubusercontent.com/rakeshcheekatimala/skills/main'
const GITHUB_BASE = 'https://github.com/rakeshcheekatimala/skills'

export function getSkillGithubUrl(skillPath: string): string {
  return `${GITHUB_BASE}/blob/main/${skillPath}`
}

export function getSkillRepoUrl(): string {
  return GITHUB_BASE
}

export function getLocalDemoHref(slug: string): string | null {
  if (slug === 'visual-tutor') {
    return '/demos/visual-tutor-agent-skills.html'
  }
  return null
}

export function getFallbackSkillsCatalog(): SkillsCatalogData {
  return fallbackCatalog as SkillsCatalogData
}

export async function getSkillsCatalog(): Promise<SkillsCatalogData> {
  if (process.env.NODE_ENV === 'test') {
    return getFallbackSkillsCatalog()
  }

  try {
    const response = await fetch(`${RAW_BASE}/catalog.json`, {
      next: { revalidate: CATALOG_REVALIDATE_SECONDS },
    })

    if (!response.ok) {
      return getFallbackSkillsCatalog()
    }

    const data = (await response.json()) as SkillsCatalogData
    if (!data || !Array.isArray(data.skills) || data.skills.length === 0) {
      return getFallbackSkillsCatalog()
    }

    return data
  } catch {
    return getFallbackSkillsCatalog()
  }
}

export async function getSkillMarkdown(skillPath: string): Promise<string | null> {
  if (process.env.NODE_ENV === 'test') {
    return null
  }

  try {
    const response = await fetch(`${RAW_BASE}/${skillPath}`, {
      next: { revalidate: CATALOG_REVALIDATE_SECONDS },
    })
    if (!response.ok) return null
    return await response.text()
  } catch {
    return null
  }
}
