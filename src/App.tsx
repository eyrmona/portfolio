import { useEffect, useRef, useState } from 'react'
import Frame from './components/Frame'
import Hero from './components/Hero'
import CaseStudy from './components/CaseStudy'
import Resume from './components/Resume'
import CaseStudyIndex from './components/CaseStudyIndex'
import SyracuseCaseStudy from './components/SyracuseCaseStudy'
import ArtifactCaseStudy from './components/ArtifactCaseStudy'
import UDSDeepDive from './components/UDSDeepDive'
import CLIDeepDive from './components/CLIDeepDive'
import Footer from './components/Footer'
import DesignCaseStudy from './components/DesignCaseStudy'
import { designCaseStudyByPath } from './content/designCaseStudies'
import { THEME_FOR_MODE, type Mode } from './mode'
import './App.css'


export default function App() {
  const [mode, setMode] = useState<Mode>(() => {
    try {
      const saved = localStorage.getItem('mode')
      if (saved === 'design' || saved === 'engineering') return saved
    } catch { /* storage unavailable */ }
    return 'design'
  })
  const theme = THEME_FOR_MODE[mode]
  const [path, setPath] = useState(window.location.pathname)
  const scrollPositions = useRef<Record<string, number>>({})
  const pendingHash = useRef<string | null>(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.setAttribute('data-mode', mode)
    try { localStorage.setItem('mode', mode) } catch { /* storage unavailable */ }
  }, [mode, theme])

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (pendingHash.current) {
      const id = pendingHash.current
      pendingHash.current = null
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    window.scrollTo(0, scrollPositions.current[path] ?? 0)
  }, [path])

  // Switching sides from the nav while on a case study starts the new side at the top
  const changeMode = (next: Mode) => {
    setMode(next)
    if (window.location.pathname.startsWith('/case-study/') && designCaseStudyByPath[window.location.pathname]) {
      window.scrollTo({ top: 0 })
    }
  }

  const navigate = (to: string) => {
    const hashIndex = to.indexOf('#')
    const toPath = hashIndex === -1 ? to : to.slice(0, hashIndex) || '/'
    const toHash = hashIndex === -1 ? '' : to.slice(hashIndex + 1)
    const from = window.location.pathname

    if (toPath === from) {
      if (toHash) {
        window.history.pushState({}, '', to)
        document.getElementById(toHash)?.scrollIntoView({ behavior: 'smooth' })
      }
      return
    }

    scrollPositions.current[from] = window.scrollY
    pendingHash.current = toHash || null
    window.history.pushState({}, '', to)
    setPath(toPath)
  }

  const isResume = path === '/resume'
  const isIntapp = path === '/case-study/intapp'
  const isSyracuse = path === '/case-study/syracuse'
  const isArtifact = path === '/case-study/artifact'
  const isDeepDive = path === '/case-study/intapp/deep-dive'
  const isCLI = path === '/case-study/intapp/cli'
  const isHelm = path === '/case-study/helm'
  const isHome = !isResume && !isIntapp && !isSyracuse && !isArtifact && !isDeepDive && !isCLI && !isHelm

  // Case studies show their design or engineering side based on the current mode.
  // Helm CFO is design-only, so it always shows its design side.
  const design = designCaseStudyByPath[path]
  const showDesign = design && (mode === 'design' || !design.hasEngineeringSide)
  const designPage = showDesign && (
    <DesignCaseStudy key={path} data={design} onNavigate={navigate} onModeChange={setMode} />
  )

  return (
    <>
      <Frame mode={mode} onModeChange={changeMode} onNavigate={navigate}>
        {isResume   && <Resume />}
        {designPage}
        {!showDesign && isIntapp   && <CaseStudy onNavigate={navigate} onModeChange={setMode} />}
        {!showDesign && isSyracuse && <SyracuseCaseStudy onModeChange={setMode} />}
        {!showDesign && isArtifact && <ArtifactCaseStudy onModeChange={setMode} />}
        {isDeepDive && <UDSDeepDive onNavigate={navigate} />}
        {isCLI      && <CLIDeepDive onNavigate={navigate} />}
        {isHome     && <><Hero mode={mode} onModeChange={changeMode} onNavigate={navigate} /><CaseStudyIndex mode={mode} onNavigate={navigate} /></>}
        <Footer />
      </Frame>
    </>
  )
}
