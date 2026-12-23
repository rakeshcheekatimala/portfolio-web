import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowUpRight, ShieldCheck, Stack, Terminal } from '@phosphor-icons/react/dist/ssr'
import Reveal from '@components/Reveal'
import SkillInstallBar from '@components/SkillInstallBar'
import SkillsCatalog from '@components/SkillsCatalog'
import { getSkillRepoUrl, getSkillsCatalog, SKILLS_SITE } from '../../lib/skills'

export const metadata: Metadata = {
  title: 'Agent Skills - Rakesh Cheekatimala',
  description:
    'Evidence-gated, deterministic Agent Skills distilled from production work. Installable via npx skills for Claude Code, Codex, and Cursor.',
  alternates: { canonical: `${SKILLS_SITE}/skills` },
  openGraph: {
    title: 'Agent Skills - Rakesh Cheekatimala',
    description:
      'Evidence-gated, deterministic Agent Skills distilled from production work. Installable via npx skills for Claude Code, Codex, and Cursor.',
  },
}

export default async function SkillsPage() {
  const catalog = await getSkillsCatalog()
  const repoUrl = getSkillRepoUrl()

  const totalRefs = catalog.skills.reduce(
    (sum, skill) => sum + skill.anatomy.references.length,
    0
  )
  const testedSkillsCount = catalog.skills.filter(
    (skill) => skill.anatomy.testScripts.length > 0
  ).length

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
          Agent Skills
        </p>
        <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-ink text-balance md:text-5xl">
          {catalog.thesis.headline}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-body text-pretty">
          {catalog.thesis.summary}
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="w-full max-w-xl">
            <SkillInstallBar repository={catalog.repository} compact />
          </div>
          <Link
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-md border border-line-strong bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Browse GitHub
            <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </Reveal>

      <Reveal index={1}>
        <section
          aria-label="Design philosophy"
          className="mt-14 grid gap-4 border-y border-line py-8 md:grid-cols-3 md:gap-8"
        >
          <div className="flex items-start gap-3.5">
            <ShieldCheck size={20} weight="bold" className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold text-ink">Deterministic gates first</h2>
              <p className="mt-1 text-sm leading-relaxed text-body">
                Use code for schemas, bounds, and security checks. Reserve LLM judgment for
                semantic work, and fail closed when evidence is missing.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Stack size={20} weight="bold" className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold text-ink">Progressive disclosure</h2>
              <p className="mt-1 text-sm leading-relaxed text-body">
                {catalog.skillCount} lean <code className="font-mono text-xs text-ink">SKILL.md</code>{' '}
                entrypoints paired with {totalRefs} lazy-loaded reference guides so agents never
                waste context window upfront.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Terminal size={20} weight="bold" className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold text-ink">Dogfooded CI &amp; tests</h2>
              <p className="mt-1 text-sm leading-relaxed text-body">
                Every push runs spec, symlink, secret, and path audits—plus automated unit tests
                for scripted skills ({testedSkillsCount} tested suite{testedSkillsCount === 1 ? '' : 's'}).
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <section aria-label="Skill catalog" className="mt-16">
        <SkillsCatalog categories={catalog.categories} skills={catalog.skills} />
      </section>

      {catalog.caseStudies.length > 0 ? (
        <Reveal>
          <section aria-label="Beyond the registry" className="mt-20 border-t border-line pt-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
              Beyond the Registry
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
              Repo-specific skills &amp; agent internals labs
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-body text-pretty">
              Some workflows belong inside a single codebase or a hands-on lab rather than a
              general-purpose registry.
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {catalog.caseStudies.map((item) => (
                <div
                  key={item.slug}
                  className="spotlight flex flex-col justify-between rounded-lg border border-line bg-surface p-6 shadow-low"
                >
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                      {item.kind.replace(/-/g, ' ')}
                    </span>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-body text-pretty">
                      {item.summary}
                    </p>
                  </div>

                  {item.repoUrl ? (
                    <div className="mt-5">
                      <Link
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-opacity hover:opacity-75"
                      >
                        Inspect repository
                        <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                      </Link>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        </Reveal>
      ) : null}
    </div>
  )
}
