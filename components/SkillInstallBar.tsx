'use client'

import { useState } from 'react'
import { Check, Copy, TerminalWindow } from '@phosphor-icons/react'

type AgentTarget = {
  id: string
  label: string
  flag: string
}

const AGENTS: AgentTarget[] = [
  { id: 'auto', label: 'Auto', flag: '' },
  { id: 'claude-code', label: 'Claude Code', flag: ' --agent claude-code' },
  { id: 'codex', label: 'Codex', flag: ' --agent codex' },
  { id: 'cursor', label: 'Cursor', flag: ' --agent cursor' },
]

type Props = {
  repository: string
  skillSlug?: string
  compact?: boolean
}

export default function SkillInstallBar({ repository, skillSlug, compact = false }: Props) {
  const [selectedAgent, setSelectedAgent] = useState<string>('auto')
  const [isGlobal, setIsGlobal] = useState<boolean>(false)
  const [copied, setCopied] = useState<boolean>(false)

  const agent = AGENTS.find((item) => item.id === selectedAgent) ?? AGENTS[0]

  const command = skillSlug
    ? `npx skills add ${repository} --skill ${skillSlug}${agent.flag}${isGlobal ? ' --global' : ''}`
    : `npx skills add ${repository} --list`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="rounded-lg border border-line bg-surface shadow-low">
      {skillSlug && !compact ? (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3.5 py-2.5">
          <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Target agent">
            {AGENTS.map((item) => {
              const active = item.id === selectedAgent
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedAgent(item.id)}
                  className={`rounded-sm px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                    active
                      ? 'bg-accent text-accent-contrast'
                      : 'text-faint hover:bg-raised hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsGlobal((prev) => !prev)}
            aria-pressed={isGlobal}
            className={`rounded-sm border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
              isGlobal
                ? 'border-accent bg-accent-wash text-accent'
                : 'border-line text-faint hover:border-line-strong hover:text-ink'
            }`}
          >
            --global
          </button>
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <TerminalWindow size={15} weight="bold" className="shrink-0 text-accent" aria-hidden="true" />
          <code className="overflow-x-auto whitespace-nowrap font-mono text-xs text-ink">
            {command}
          </code>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'Copied install command' : 'Copy install command'}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-line-strong bg-raised px-2.5 py-1.5 font-mono text-[11px] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
        >
          {copied ? (
            <>
              <Check size={13} weight="bold" className="text-accent" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy size={13} weight="bold" aria-hidden="true" />
              Copy
            </>
          )}
        </button>
      </div>
    </div>
  )
}
