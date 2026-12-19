'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, Copy, Sparkle } from '@phosphor-icons/react'
import type { SkillCategory, SkillEntry } from '../lib/skills'

type Props = {
  categories: SkillCategory[]
  skills: SkillEntry[]
}

export default function SkillsCatalog({ categories, skills }: Props) {
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null)

  const filteredSkills =
    activeCategory === 'all'
      ? skills
      : skills.filter((skill) => skill.category === activeCategory)

  const categoryLabelMap = new Map(categories.map((cat) => [cat.id, cat.label]))

  const handleQuickCopy = async (slug: string, command: string) => {
    try {
      await navigator.clipboard.writeText(command)
      setCopiedSlug(slug)
      window.setTimeout(() => {
        setCopiedSlug((prev) => (prev === slug ? null : prev))
      }, 1800)
    } catch {
      setCopiedSlug(null)
    }
  }

  return (
    <div>
      <div
        className="flex flex-wrap items-center gap-2 pb-8"
        role="tablist"
        aria-label="Filter skills by discipline"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'all'}
          onClick={() => setActiveCategory('all')}
          className={`rounded-md border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
            activeCategory === 'all'
              ? 'border-accent bg-accent text-accent-contrast'
              : 'border-line bg-surface text-body hover:border-line-strong hover:text-ink'
          }`}
        >
          All ({skills.length})
        </button>

        {categories.map((category) => {
          const count = skills.filter((s) => s.category === category.id).length
          const isActive = activeCategory === category.id
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category.id)}
              className={`rounded-md border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                isActive
                  ? 'border-accent bg-accent text-accent-contrast'
                  : 'border-line bg-surface text-body hover:border-line-strong hover:text-ink'
              }`}
            >
              {category.label} ({count})
            </button>
          )
        })}
      </div>

      <ol className="border-t border-line">
        {filteredSkills.map((skill, index) => {
          const categoryLabel = categoryLabelMap.get(skill.category) ?? skill.category
          const isCopied = copiedSlug === skill.slug

          return (
            <li key={skill.slug} className="border-b border-line py-8 md:py-10">
              <div className="grid grid-cols-[2.25rem_1fr] items-start gap-x-4 gap-y-5 md:grid-cols-[3rem_minmax(0,1fr)_auto] md:gap-x-8">
                <span className="pt-1 font-mono text-xs text-faint tnum">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="min-w-0 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                      {categoryLabel}
                    </span>
                    {skill.invocation === 'human-only' ? (
                      <span className="rounded-sm border border-line bg-raised px-2 py-0.5 font-mono text-[10px] text-faint">
                        human-invoked
                      </span>
                    ) : null}
                    {skill.anatomy.testScripts.length > 0 ? (
                      <span className="rounded-sm border border-line bg-raised px-2 py-0.5 font-mono text-[10px] text-faint">
                        unit-tested
                      </span>
                    ) : null}
                  </div>

                  <Link
                    href={`/skills/${skill.slug}`}
                    data-cursor-label="Inspect"
                    className="group mt-2.5 block"
                  >
                    <h3 className="text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-accent md:text-3xl">
                      {skill.displayName}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-body text-pretty">
                      {skill.shortDescription}
                    </p>
                  </Link>

                  <p className="mt-3.5 border-l-2 border-accent/40 pl-3.5 text-sm leading-relaxed text-body">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint">
                      Core rule:{' '}
                    </span>
                    {skill.keyPrinciple}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] text-faint tnum">
                    <span>~{skill.anatomy.approxTokens.toLocaleString()} tokens</span>
                    <span>{skill.anatomy.skillMdLines} lines</span>
                    {skill.anatomy.references.length > 0 ? (
                      <span>{skill.anatomy.references.length} ref files</span>
                    ) : null}
                    {skill.slug === 'visual-tutor' ? (
                      <a
                        href="/demos/visual-tutor-agent-skills.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-accent transition-opacity hover:opacity-75"
                      >
                        <Sparkle size={12} weight="fill" aria-hidden="true" />
                        Live 15-concept demo
                        <ArrowUpRight size={11} weight="bold" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>

                <div className="col-start-2 flex flex-wrap items-center gap-3 md:col-start-auto md:flex-col md:items-end md:justify-center">
                  <button
                    type="button"
                    onClick={() => handleQuickCopy(skill.slug, skill.installCommand)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[11px] font-medium text-ink shadow-low transition-colors hover:border-accent hover:text-accent"
                  >
                    {isCopied ? (
                      <>
                        <Check size={13} weight="bold" className="text-accent" aria-hidden="true" />
                        Copied CLI
                      </>
                    ) : (
                      <>
                        <Copy size={13} weight="bold" aria-hidden="true" />
                        Copy install
                      </>
                    )}
                  </button>

                  <Link
                    href={`/skills/${skill.slug}`}
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold text-faint transition-colors hover:text-accent"
                  >
                    Inspect skill
                    <ArrowRight
                      size={13}
                      weight="bold"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
