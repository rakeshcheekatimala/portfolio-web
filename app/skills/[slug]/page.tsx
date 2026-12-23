import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkle } from '@phosphor-icons/react/dist/ssr'
import Reveal from '@components/Reveal'
import SkillInstallBar from '@components/SkillInstallBar'
import {
  getLocalDemoHref,
  getSkillGithubUrl,
  getSkillMarkdown,
  getSkillsCatalog,
  SKILLS_SITE,
} from '../../../lib/skills'

type Params = { params: { slug: string } }

export async function generateStaticParams() {
  const catalog = await getSkillsCatalog()
  return catalog.skills.map((skill) => ({ slug: skill.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const catalog = await getSkillsCatalog()
  const skill = catalog.skills.find((item) => item.slug === params.slug)
  if (!skill) return { title: 'Skill not found' }

  return {
    title: `${skill.displayName} - Agent Skill - Rakesh Cheekatimala`,
    description: skill.shortDescription,
    alternates: { canonical: `${SKILLS_SITE}/skills/${skill.slug}` },
    openGraph: {
      title: `${skill.displayName} - Agent Skill`,
      description: skill.shortDescription,
    },
  }
}

export default async function SkillDetailPage({ params }: Params) {
  const catalog = await getSkillsCatalog()
  const index = catalog.skills.findIndex((item) => item.slug === params.slug)
  if (index === -1) notFound()

  const skill = catalog.skills[index]
  const nextSkill = catalog.skills[(index + 1) % catalog.skills.length]
  const category = catalog.categories.find((cat) => cat.id === skill.category)
  const githubUrl = getSkillGithubUrl(skill.skillPath)
  const localDemoHref = getLocalDemoHref(skill.slug)
  const rawMarkdown = await getSkillMarkdown(skill.skillPath)

  return (
    <article className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <Link
        href="/skills"
        className="inline-flex items-center gap-2 text-sm font-medium text-faint transition-colors hover:text-accent"
      >
        <ArrowLeft size={14} weight="bold" aria-hidden="true" />
        Back to Agent Skills
      </Link>

      <Reveal>
        <header className="mt-10 border-b border-line pb-12">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              {category?.label ?? skill.category}
            </p>
            <span className="h-3.5 w-px bg-line" aria-hidden="true" />
            <span className="font-mono text-[11px] text-faint">
              {skill.invocation === 'human-only' ? 'Human-invoked only' : 'Auto or explicit'}
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight text-ink text-balance md:text-5xl">
            {skill.displayName}
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-body text-pretty md:text-xl">
            {skill.description}
          </p>
        </header>
      </Reveal>

      <div className="mt-14 grid gap-14 lg:grid-cols-[1.5fr_0.9fr] lg:gap-16">
        <div className="min-w-0 max-w-2xl">
          <Reveal>
            <section>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                The Pain It Solves
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-body text-pretty">
                {skill.painSolved}
              </p>
            </section>
          </Reveal>

          <Reveal index={1}>
            <section className="mt-12 border-t border-line pt-8">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                The Non-Obvious Rule Inside
              </h2>
              <p className="mt-4 border-l-2 border-accent pl-4 text-[17px] leading-relaxed text-ink text-pretty">
                {skill.keyPrinciple}
              </p>
            </section>
          </Reveal>

          <Reveal index={2}>
            <section className="mt-12 border-t border-line pt-8">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                Example Invocation
              </h2>
              <div className="mt-4 rounded-lg border border-line bg-surface p-4 shadow-low">
                <p className="font-mono text-xs leading-relaxed text-ink">{skill.defaultPrompt}</p>
              </div>
            </section>
          </Reveal>

          {localDemoHref ? (
            <Reveal index={3}>
              <section className="mt-12 border-t border-line pt-8">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                  Live Interactive Proof
                </h2>
                <div className="spotlight mt-4 rounded-lg border border-line bg-surface p-6 shadow-low">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    <Sparkle size={14} weight="fill" aria-hidden="true" />
                    Generated Artifact
                  </div>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">
                    15-Concept Interactive Agent Skills Lesson
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    Built directly with <code className="font-mono text-xs text-ink">visual-tutor</code>.
                    Step through synchronized animated diagrams, runnable examples, and failure
                    cases right in your browser.
                  </p>
                  <div className="mt-5">
                    <a
                      href={localDemoHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-md bg-accent px-4 text-sm font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
                    >
                      Launch interactive lesson
                      <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </section>
            </Reveal>
          ) : null}

          {skill.guidePath || (skill.demoPath && !localDemoHref) ? (
            <section className="mt-12 flex flex-wrap gap-4 border-t border-line pt-8" aria-label="Guides and demos">
              {skill.guidePath ? (
                <Link className="text-sm font-semibold text-accent underline" href={getSkillGithubUrl(skill.guidePath)}>
                  Read the quick start
                </Link>
              ) : null}
              {skill.demoPath && !localDemoHref ? (
                <Link className="text-sm font-semibold text-accent underline" href={getSkillGithubUrl(skill.demoPath)}>
                  View the demo file
                </Link>
              ) : null}
            </section>
          ) : null}

          <Reveal index={4}>
            <section className="mt-12 border-t border-line pt-8">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                  Inspect SKILL.md
                </h2>
                <Link
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-accent transition-opacity hover:opacity-75"
                >
                  Open on GitHub
                  <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
                </Link>
              </div>

              {rawMarkdown ? (
                <pre className="mt-4 max-h-[34rem] overflow-auto rounded-lg border border-line bg-surface p-5 font-mono text-xs leading-relaxed text-body shadow-low">
                  <code>{rawMarkdown}</code>
                </pre>
              ) : (
                <p className="mt-4 text-sm text-body">
                  View the full specification and reference files directly in the{' '}
                  <Link
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-accent underline underline-offset-4"
                  >
                    GitHub repository
                  </Link>
                  .
                </p>
              )}
            </section>
          </Reveal>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <section>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
              Install
            </h2>
            <div className="mt-4">
              <SkillInstallBar repository={catalog.repository} skillSlug={skill.slug} />
            </div>
          </section>

          <section className="mt-10">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
              Skill Anatomy
            </h2>
            <ul className="mt-4 border-t border-line font-mono text-xs tnum">
              <li className="flex items-center justify-between border-b border-line py-3">
                <span className="text-faint">Entrypoint size</span>
                <span className="text-ink">
                  {skill.anatomy.skillMdLines} lines (~{skill.anatomy.approxTokens.toLocaleString()} tokens)
                </span>
              </li>
              <li className="flex items-center justify-between border-b border-line py-3">
                <span className="text-faint">Lazy references</span>
                <span className="text-ink">{skill.anatomy.references.length}</span>
              </li>
              <li className="flex items-center justify-between border-b border-line py-3">
                <span className="text-faint">Helper scripts</span>
                <span className="text-ink">{skill.anatomy.scripts.length}</span>
              </li>
              <li className="flex items-center justify-between border-b border-line py-3">
                <span className="text-faint">Unit test suites</span>
                <span className="text-ink">{skill.anatomy.testScripts.length}</span>
              </li>
            </ul>
          </section>

          {skill.anatomy.references.length > 0 ? (
            <section className="mt-10">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                Reference Files
              </h2>
              <ul className="mt-4 space-y-2">
                {skill.anatomy.references.map((refPath) => (
                  <li key={refPath}>
                    <Link
                      href={getSkillGithubUrl(`skills/${skill.slug}/references/${refPath}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-body transition-colors hover:text-accent"
                    >
                      references/{refPath}
                      <ArrowUpRight size={11} weight="bold" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {skill.tags.length > 0 ? (
            <section className="mt-10">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                Topics
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex h-7 items-center rounded-sm border border-line-strong bg-raised px-2.5 font-mono text-xs font-medium text-body shadow-low"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          ) : null}

          <section className="mt-10">
            <Link
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md border border-line-strong px-5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              View source on GitHub
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </Link>
          </section>
        </aside>
      </div>

      <nav
        aria-label="Skill navigation"
        className="mt-20 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between"
      >
        <Link
          href="/skills"
          className="inline-flex items-center gap-2 text-sm font-medium text-faint transition-colors hover:text-accent"
        >
          <ArrowLeft size={14} weight="bold" aria-hidden="true" />
          Back to Agent Skills
        </Link>

        {nextSkill.slug !== skill.slug ? (
          <Link
            href={`/skills/${nextSkill.slug}`}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
          >
            <span className="text-faint">Next</span>
            {nextSkill.displayName}
            <ArrowRight size={14} weight="bold" aria-hidden="true" />
          </Link>
        ) : null}
      </nav>
    </article>
  )
}
