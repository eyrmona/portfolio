import { useEffect, useRef, useState } from 'react'
import Frame from './components/Frame'
import Hero from './components/Hero'
import Resume from './components/Resume'
import CaseStudyIndex from './components/CaseStudyIndex'
import SyracuseCaseStudy from './components/SyracuseCaseStudy'
import ArtifactCaseStudy from './components/ArtifactCaseStudy'
import Deck from './components/deck/Deck'
import { uniformSlides } from './content/decks/uniform'
import { cliSlides } from './content/decks/cli'
import { menuSlides } from './content/decks/menu'
import { BlogSection, BlogIndex, BlogArticle, NotFound } from './components/Blog'
import { postBySlug } from './content/blog'
import Footer from './components/Footer'
import DesignCaseStudy from './components/DesignCaseStudy'
import { designCaseStudyByPath } from './content/designCaseStudies'
import { THEME_FOR_MODE, type Mode } from './mode'
import './App.css'


// Old addresses for pages that became slide decks
const REDIRECTS: Record<string, string> = {
  '/case-study/intapp/deep-dive': '/case-study/intapp',
  '/case-study/intapp/cli': '/case-study/cli',
}

function currentPath() {
  const to = REDIRECTS[window.location.pathname]
  if (to) window.history.replaceState(window.history.state, '', to)
  return window.location.pathname
}

export default function App() {
  const [mode, setMode] = useState<Mode>(() => {
    try {
      const saved = localStorage.getItem('mode')
      if (saved === 'design' || saved === 'engineering') return saved
    } catch { /* storage unavailable */ }
    return 'design'
  })
  const theme = THEME_FOR_MODE[mode]
  const [path, setPath] = useState(currentPath)
  const scrollPositions = useRef<Record<string, number>>({})
  const pendingHash = useRef<string | null>(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.setAttribute('data-mode', mode)
    try { localStorage.setItem('mode', mode) } catch { /* storage unavailable */ }
  }, [mode, theme])

  useEffect(() => {
    const onPopState = () => setPath(currentPath())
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
  const isUniform = path === '/case-study/intapp'
  const isCLI = path === '/case-study/cli'
  const isMenu = path === '/case-study/menu'
  const isSyracuse = path === '/case-study/syracuse'
  const isArtifact = path === '/case-study/artifact'
  const isHelm = path === '/case-study/helm'
  const isBlog = path === '/blog' || path === '/blog/'
  const articleSlug = path.startsWith('/blog/') ? path.slice(6).replace(/\/$/, '') : ''
  const isArticle = !!articleSlug
  const isHome = !isResume && !isUniform && !isCLI && !isMenu && !isSyracuse && !isArtifact && !isHelm && !isBlog && !isArticle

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
        {!showDesign && isSyracuse && <SyracuseCaseStudy onModeChange={setMode} />}
        {!showDesign && isArtifact && <ArtifactCaseStudy onModeChange={setMode} />}
        {isUniform  && <Deck key={path} title="Uniform · Intapp design system" slides={uniformSlides(mode, navigate)} onNavigate={navigate} />}
        {isCLI      && <Deck key={path} title="create-intapp-app · CLI" slides={cliSlides(navigate)} onNavigate={navigate} />}
        {isMenu     && <Deck key={path} title="Menu · Uniform component" slides={menuSlides(navigate)} onNavigate={navigate} />}
        {isBlog     && <BlogIndex mode={mode} onNavigate={navigate} />}
        {isArticle  && (postBySlug[articleSlug]
          ? <BlogArticle key={articleSlug} post={postBySlug[articleSlug]} onNavigate={navigate} />
          : <NotFound onNavigate={navigate} />)}
        {isHome     && (
          <>
            <Hero mode={mode} onNavigate={navigate}>
              <BlogSection mode={mode} onNavigate={navigate} />
            </Hero>
            <CaseStudyIndex mode={mode} onModeChange={changeMode} onNavigate={navigate} />
          </>
        )}
        <Footer />
      </Frame>
    </>
  )
}
