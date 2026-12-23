import { render, screen, fireEvent } from '@testing-library/react'
import SkillsPage from './page'

describe('SkillsPage', () => {
  it('renders the thesis headline, install bar, and all skills', async () => {
    const ui = await SkillsPage()
    render(ui)

    expect(
      screen.getByRole('heading', { name: /evidence-gated, deterministic ai engineering/i })
    ).toBeInTheDocument()

    expect(screen.getByText(/npx skills add rakeshcheekatimala\/skills --list/i)).toBeInTheDocument()
    expect(screen.getByText('Build Evidence-Gated Agent Workflows')).toBeInTheDocument()
    expect(screen.getByText('Audit Agent Skill Packages')).toBeInTheDocument()
    expect(screen.getByText('Visual Tutor')).toBeInTheDocument()
    expect(screen.getByText('Explorer')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /release check/i })).toHaveAttribute('href', '/skills/release-check')
  })

  it('filters skills by discipline tab', async () => {
    const ui = await SkillsPage()
    render(ui)

    const safetyTab = screen.getByRole('tab', { name: /ai systems & safety/i })
    fireEvent.click(safetyTab)

    expect(screen.getByText('Build Evidence-Gated Agent Workflows')).toBeInTheDocument()
    expect(screen.getByText('Audit Agent Skill Packages')).toBeInTheDocument()
    expect(screen.queryByText('No Dash Style')).not.toBeInTheDocument()
  })

  it('links to the live visual-tutor interactive demo and case studies', async () => {
    const ui = await SkillsPage()
    render(ui)

    const demoLink = screen.getByRole('link', { name: /live 15-concept demo/i })
    expect(demoLink).toHaveAttribute('href', '/demos/visual-tutor-agent-skills.html')

    expect(screen.getByText('AnswerLint Maintainer Skill')).toBeInTheDocument()
    expect(screen.getByText('Pi Coding Agent Internals Lab')).toBeInTheDocument()
  })
})
