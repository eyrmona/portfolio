// Design-side case studies written as long-form pages (the slide-deck ones live in src/content/decks). Images are exported from the Figma portfolio file
// (alwo2gNHQvwulRbj8z5Dy9) and stored as WebP in src/assets/work.


import suFinder from '../assets/work/su-finder.webp'
import suGlobal from '../assets/work/su-global.webp'
import suStories from '../assets/work/su-stories.webp'
import suHomeDesktop from '../assets/work/su-home-desktop.webp'
import suHomeMobile from '../assets/work/su-home-mobile.webp'
import suWireframe from '../assets/work/su-wireframe.webp'

import ahAthleticsNews from '../assets/work/ah-athletics-news.webp'
import ahStats from '../assets/work/ah-stats.webp'
import ahRoster from '../assets/work/ah-roster.webp'
import ahBusiness from '../assets/work/ah-business.webp'
import ahFlow from '../assets/work/ah-flow.webp'
import ahStyleguide from '../assets/work/ah-styleguide.webp'
import ahSitemap from '../assets/work/ah-sitemap.webp'

import helmDirection from '../assets/work/helm-direction.webp'
import helmDash1 from '../assets/work/helm-dash-1.webp'
import helmDash2 from '../assets/work/helm-dash-2.webp'
import helmPlan from '../assets/work/helm-plan.webp'

export type FrameKind = 'plain' | 'browser' | 'browser-scroll' | 'panel' | 'phone' | 'phone-scroll' | 'wide-scroll'

export interface Figure {
  src: string
  alt: string
  caption?: string
  frame?: FrameKind
  size?: 'full' | 'half' | 'third'
}

export interface DesignSection {
  id: string
  label: string
  title: string
  body: string[]
  bullets?: string[]
  figures?: Figure[]
  link?: { heading: string; text: string; label: string; path: string }
}

export interface DesignCaseStudyData {
  path: string
  eyebrow: string
  title: string
  subtitle: string
  meta: { label: string; value: string }[]
  hasEngineeringSide: boolean
  cover?: Figure
  sections: DesignSection[]
  card: { meta: string; title: string; desc: string; tags: string[]; image: string }
}

/* ─────────────────────────── Helm CFO ─────────────────────────── */

const helm: DesignCaseStudyData = {
  path: '/case-study/helm',
  eyebrow: 'Visual Direction · Aug – Sep 2026',
  title: 'Helm CFO — A Calm Home for Start-up Finances',
  subtitle:
    'A visual direction for Helm, a dashboard and AI tool that helps start-ups track growth, revenue, burn, ' +
    'investor pipeline, and company documents.',
  meta: [
    { label: 'Client', value: 'Helm CFO' },
    { label: 'Industry', value: 'Fintech start-up' },
    { label: 'Deliverables', value: 'Color, type, components, dashboards' },
  ],
  hasEngineeringSide: false,
  cover: {
    src: helmDash1,
    alt: 'Helm dashboard with KPI cards and an AI chat panel',
    caption: 'The Helm dashboard with its AI assistant open.',
    frame: 'browser',
  },
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      title: 'Financial clarity for teams without a CFO',
      body: [
        'Helm CFO asked me to create a visual direction for their new product, Helm: a dashboard and AI tool for ' +
          'start-ups that need to keep an eye on growth, revenue, burn, their investor pipeline, and company documents.',
        'The work covered a color scheme, typography treatments, component design, and dashboard mock-ups.',
      ],
    },
    {
      id: 'foundations',
      label: 'Foundations',
      title: 'Warm neutrals, clear signals',
      body: [
        'Geist sets a clean, modern type voice. The palette pairs a calm blue and a fresh foam green with a warm ' +
          'orange and stone neutrals. Each color has a full 50–900 scale, labeled with its contrast ratings so ' +
          'accessible pairings are easy to pick.',
        'From there I designed the core components: buttons, form fields, toggles, menus, status tags, KPI cards, ' +
          'charts, and tables.',
      ],
      figures: [
        { src: helmDirection, alt: 'Helm style tile with typography, color scales and components', caption: 'Style tile: type, color scales, and core components.', frame: 'plain' },
      ],
    },
    {
      id: 'dashboard',
      label: 'Dashboard & AI',
      title: 'Ask “what if,” see the answer',
      body: [
        'The dashboard leads with the four numbers founders check most: cash balance, runway, net burn, and MRR. ' +
          'Next to it, the AI assistant can model a scenario in plain language. Asking “What if we gain 10 new ' +
          'customers next month?” returns a chart and a side-by-side table of what changes.',
      ],
      figures: [
        { src: helmDash2, alt: 'Helm dashboard with an AI scenario answer and comparison table', caption: 'A what-if scenario answered in chat.', frame: 'browser' },
      ],
    },
    {
      id: 'planning',
      label: 'Scenario Planning',
      title: 'Plans built from drivers',
      body: [
        'Scenario planning lets a team adjust the drivers behind their forecast (growth, revenue, and costs) and ' +
          'watch key metrics and the P&L forecast update together.',
      ],
      figures: [
        { src: helmPlan, alt: 'Create Plan screen with drivers and a P&L forecast', caption: 'Create Plan: drivers on the left, forecast on the right.', frame: 'browser' },
      ],
    },
  ],
  card: {
    meta: '2026 · Helm CFO · Visual Direction',
    title: 'Helm CFO — A Calm Home for Start-up Finances',
    desc: 'Color, type, components, and dashboard mock-ups for an AI finance tool that tracks growth, revenue, burn, and investor pipeline.',
    tags: ['Visual Direction', 'Dashboards', 'AI Chat', 'Data Viz'],
    image: helmDash1,
  },
}

/* ─────────────────────────── AppHammer ─────────────────────────── */

const apphammer: DesignCaseStudyData = {
  path: '/case-study/artifact',
  eyebrow: 'Design System & Templates · Jan 2024 – Jun 2025 · Freelance',
  title: 'AppHammer — Templates for Schools, Teams, and Businesses',
  subtitle:
    'Designing AppHammer’s design system, website templates, and site-builder onboarding for a platform that ' +
    'helps businesses build and manage their websites, with a focus on education and school and college athletics.',
  meta: [
    { label: 'Client', value: 'AppHammer' },
    { label: 'Engagement', value: 'Freelance' },
    { label: 'Focus', value: 'Templates, onboarding, builder UI' },
  ],
  hasEngineeringSide: true,
  cover: {
    src: ahAthleticsNews,
    alt: 'Delhi Broncos men’s basketball page with sport navigation and a top stories layout',
    caption: 'Athletics team page template: sport navigation and top stories.',
    frame: 'browser',
  },
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      title: 'One system, many kinds of sites',
      body: [
        'I worked with AppHammer in a freelance capacity to design and build their design system and website ' +
          'templates. AppHammer helps businesses build and manage their websites, with a particular focus on ' +
          'education and school and college athletics.',
      ],
    },
    {
      id: 'athletics',
      label: 'Templates',
      title: 'Templates built around game day',
      body: [
        'Athletics sites have their own content: schedules and scores, team and player stats, rosters, and ' +
          'coaching staff. I designed templates that give each of these a clear home and let big, bold photography ' +
          'lead. A separate template direction covers small businesses.',
      ],
      figures: [
        { src: ahStats, alt: 'Team stats table with game leaders and player stat cards', caption: 'Team stats and game leaders.', frame: 'browser' },
        { src: ahRoster, alt: 'Roster page with player cards and coaching staff', caption: 'Roster and coaching staff.', frame: 'browser', size: 'half' },
        { src: ahBusiness, alt: 'Business template with a bold hero and feature section', caption: 'A template direction for small businesses.', frame: 'browser', size: 'half' },
      ],
    },
    {
      id: 'onboarding',
      label: 'Onboarding',
      title: 'From logo to finished site',
      body: [
        'For new users I mapped an onboarding flow that turns a few answers into a site. People enter their ' +
          'business info and upload a logo, then choose whether to have a theme generated for them. A style guide ' +
          'is generated from the logo, or built from colors they pick, with room to adjust either way. Finally they ' +
          'choose roughly how many pages they need, and the site map is generated for them to edit.',
      ],
      figures: [
        { src: ahFlow, alt: 'New-user onboarding flow diagram', caption: 'New-user flow. Scroll sideways to follow it.', frame: 'wide-scroll' },
      ],
    },
    {
      id: 'builder',
      label: 'Site Builder',
      title: 'Style guide and site map, side by side',
      body: [
        'Inside the builder, the style guide shows a site’s colors, typography, and live UI previews in one place, ' +
          'and the site map lays out every page and its sections so the structure is easy to rearrange.',
      ],
      figures: [
        { src: ahStyleguide, alt: 'Style guide editor with colors, typography and UI previews', caption: 'Style guide editor.', frame: 'browser', size: 'half' },
        { src: ahSitemap, alt: 'Site map editor showing pages and their sections', caption: 'Site map editor.', frame: 'browser', size: 'half' },
      ],
    },
  ],
  card: {
    meta: '2024–2025 · AppHammer · Freelance',
    title: 'AppHammer — Templates for Schools, Teams, and Businesses',
    desc: 'Website templates for athletics and small businesses, plus a site-builder onboarding flow that turns a logo into a finished site.',
    tags: ['Templates', 'Onboarding Flow', 'Site Builder', 'Athletics'],
    image: ahAthleticsNews,
  },
}

/* ─────────────────────────── Syracuse ─────────────────────────── */

const syracuse: DesignCaseStudyData = {
  path: '/case-study/syracuse',
  eyebrow: 'Web & Student Experiences · Jan 2020 – Dec 2022',
  title: 'Syracuse University — Finding Your Place',
  subtitle:
    'Working with the University’s branding agency and its design and engineering teams to bring every web ' +
    'property under one cohesive brand, and designing student experiences like the program finder, Syracuse ' +
    'Global, and the homepage.',
  meta: [
    { label: 'Organization', value: 'Syracuse University' },
    { label: 'My Role', value: 'Full Stack Developer' },
    { label: 'Scope', value: '500+ web properties' },
  ],
  hasEngineeringSide: true,
  cover: {
    src: suGlobal,
    alt: 'Syracuse University Global landing page hero',
    caption: 'Syracuse University Global landing page.',
    frame: 'browser',
  },
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      title: 'One brand across every school and department',
      body: [
        'At Syracuse University I worked with the branding agency and the design and engineering teams to create ' +
          'a design system that aligned all University web properties under one cohesive brand.',
        'The system includes CSS files, documentation, and WordPress and Wagtail templates that schools, colleges, ' +
          'and departments use to create and manage their own websites. Alongside it, I designed and developed ' +
          'student experiences such as the University program finder and Syracuse Global.',
      ],
    },
    {
      id: 'finder',
      label: 'Program Finder',
      title: '500+ programs, one search',
      body: [
        'Prospective students can choose from more than 500 undergraduate, graduate, and certificate programs ' +
          'across 13 schools and colleges. The program finder pairs a search box with filters for degree type and ' +
          'career path, shows active filters as removable chips, and lists the degrees each program offers.',
      ],
      figures: [
        { src: suFinder, alt: 'Find a Program page with filters and results', caption: 'Program finder with filters and results.', frame: 'browser' },
      ],
    },
    {
      id: 'homepage',
      label: 'Homepage',
      title: 'A homepage that tells the University’s story',
      body: [
        'The homepage redesign moves from a bold campaign hero into key facts, a featured research spotlight, ' +
          'Orange Stories, campus life, clear next steps for applicants, upcoming events, and the University’s ' +
          'social channels. Each section was designed for desktop and mobile.',
      ],
      figures: [
        { src: suHomeDesktop, alt: 'Full desktop homepage design', caption: 'Desktop homepage.', frame: 'browser-scroll', size: 'half' },
        { src: suHomeMobile, alt: 'Full mobile homepage design', caption: 'Mobile homepage.', frame: 'phone-scroll', size: 'half' },
        { src: suStories, alt: 'Orange Stories cards with photography and calls to action', caption: 'Orange Stories, highlighting faculty, alumni, and students.', frame: 'plain' },
      ],
    },
    {
      id: 'measure',
      label: 'Measurement',
      title: 'Designed to be measured',
      body: [
        'In the wireframes, every call to action on the homepage was mapped to an analytics event with a consistent ' +
          'category, action, and label, so the team could measure which stories, facts, and next steps people ' +
          'actually used.',
      ],
      figures: [
        { src: suWireframe, alt: 'Homepage wireframe annotated with analytics tracking events', caption: 'Wireframe annotated with Google Tag Manager events.', frame: 'browser-scroll' },
      ],
    },
  ],
  card: {
    meta: '2020–2022 · Syracuse University · Web Design',
    title: 'Syracuse University — Finding Your Place',
    desc: 'A program finder for 500+ programs, Syracuse Global, and a homepage redesign, all built on one University-wide brand system.',
    tags: ['Program Finder', 'Homepage', 'Brand System', 'Responsive'],
    image: suGlobal,
  },
}

export const designCaseStudies = [helm, apphammer, syracuse]

export const designCaseStudyByPath: Record<string, DesignCaseStudyData> = Object.fromEntries(
  designCaseStudies.map(cs => [cs.path, cs]),
)
