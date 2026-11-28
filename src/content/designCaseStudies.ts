// Design-side case studies. Images are exported from the Figma portfolio file
// (alwo2gNHQvwulRbj8z5Dy9) and stored as WebP in src/assets/work.

import iaDealcloud from '../assets/work/ia-dealcloud.webp'
import iaJupiter from '../assets/work/ia-jupiter.webp'
import iaTime from '../assets/work/ia-time.webp'
import iaProforma from '../assets/work/ia-proforma.webp'
import iaTable from '../assets/work/ia-table.webp'
import iaButtons from '../assets/work/ia-buttons.webp'
import iaDropdown from '../assets/work/ia-dropdown.webp'
import iaSegmented from '../assets/work/ia-segmented.webp'
import iaStatus from '../assets/work/ia-status.webp'
import iaToggles from '../assets/work/ia-toggles.webp'
import iaList from '../assets/work/ia-list.webp'
import iaMobileWelcome from '../assets/work/ia-mobile-welcome.webp'
import iaMobileTime from '../assets/work/ia-mobile-time.webp'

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

/* ─────────────────────────── Intapp ─────────────────────────── */

const intapp: DesignCaseStudyData = {
  path: '/case-study/intapp',
  eyebrow: 'Product & Design System Design · Dec 2022 – Jun 2026',
  title: 'Intapp — One Look for Nine Products',
  subtitle:
    'Designing the visual language, Figma components, and product patterns that brought a suite of acquired ' +
    'products under one consistent appearance and behavior, from dense financial dashboards to AI chat and mobile.',
  meta: [
    { label: 'Company', value: 'Intapp' },
    { label: 'My Role', value: 'Design Engineering Lead' },
    { label: 'Focus', value: 'Visual language, components, product UI' },
    { label: 'Platforms', value: 'Web and mobile' },
  ],
  hasEngineeringSide: true,
  cover: {
    src: iaDealcloud,
    alt: 'DealCloud deal overview dashboard in the Uniform dark theme',
    caption: 'DealCloud deal overview in the Uniform dark theme.',
    frame: 'plain',
  },
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      title: 'A product suite that shared a name and little else',
      body: [
        'Intapp built most of its product suite through acquisition. Each product arrived with its own visual ' +
          'language, its own patterns, and its own idea of what a button should look like. At the same time the ' +
          'company was rolling out a rebrand that had to land across every product at once.',
        'I was hired to sit at the intersection of design and engineering and build a design system that aligned ' +
          'those products under one consistent visual appearance and behavior. With my team I developed the visual ' +
          'language, the Figma components, the code infrastructure, the documentation, and the design guidance for ' +
          'design and engineering teams across Intapp.',
      ],
    },
    {
      id: 'language',
      label: 'Design Language',
      title: 'Uniform: built for enterprise clarity',
      body: [
        'We gathered brand requirements, built mood boards, narrowed the work to four visual explorations, and ' +
          'pressure-tested the finalists with stakeholders and real clients. The final direction was named Uniform, ' +
          'for what it had to deliver: consistency and clarity across the entire suite.',
        'Color carried the most weight. Enterprise products need far more than brand primaries, so every semantic ' +
          'category (success, warning, error, information, AI, neutral, workflow) got a full palette of default, ' +
          'hover, active, disabled, and subtle states, in both light and dark mode.',
      ],
      link: {
        heading: 'See the explorations',
        text: 'Mood boards, the four visual directions, and how Uniform was chosen.',
        label: 'UDS deep dive',
        path: '/case-study/intapp/deep-dive',
      },
    },
    {
      id: 'components',
      label: 'Components',
      title: 'A Figma library designed state by state',
      body: [
        'Every component was designed with its full set of states and variants, so product designers could build ' +
          'real screens without inventing their own. These are a few of the building blocks: button groups, ' +
          'segmented controls, select menus, list actions, toggles, and status tags.',
      ],
      figures: [
        { src: iaButtons, alt: 'Button and icon-button variants', caption: 'Buttons and icon buttons across sizes.', frame: 'panel', size: 'half' },
        { src: iaSegmented, alt: 'Segmented control variants', caption: 'Segmented controls with icon and text options.', frame: 'panel', size: 'half' },
        { src: iaDropdown, alt: 'Select menu open with a list of options', caption: 'Select menu with a selected option.', frame: 'panel', size: 'half' },
        { src: iaList, alt: 'List with add actions, including a destructive state', caption: 'List rows with inline actions.', frame: 'panel', size: 'half' },
        { src: iaToggles, alt: 'Toggle switches in on, off and disabled states', caption: 'Toggles, including disabled.', frame: 'panel', size: 'third' },
        { src: iaStatus, alt: 'Status tags for neutral, warning, error, success and info', caption: 'Status tags by semantic color.', frame: 'panel', size: 'third' },
      ],
    },
    {
      id: 'product',
      label: 'Product UI',
      title: 'Making dense data readable',
      body: [
        'Intapp users live in data: deal pipelines, time entries, billing proformas, and long saved-view lists. ' +
          'The system patterns for tables, filters, status, and actions had to keep that density readable and ' +
          'consistent from one product to the next.',
      ],
      figures: [
        { src: iaTime, alt: 'Time product showing a day of time entries', caption: 'Time: daily entries with status and narrative.', frame: 'browser' },
        { src: iaProforma, alt: 'Proforma billing table with editable rows', caption: 'Billing proforma review.', frame: 'browser', size: 'half' },
        { src: iaTable, alt: 'Saved views table with grouping, selection and pagination', caption: 'Saved views table with grouping and selection.', frame: 'browser', size: 'half' },
      ],
    },
    {
      id: 'ai',
      label: 'AI Experiences',
      title: 'AI answers in the system’s own language',
      body: [
        'As Intapp introduced AI assistants, the same components had to carry conversational UI. The assistant ' +
          'returns structured results in the same tables, type, and color as the rest of the product, so an AI ' +
          'answer reads like part of the platform rather than a bolt-on.',
      ],
      figures: [
        { src: iaJupiter, alt: 'AI assistant chat returning a table of potential acquisitions', caption: 'AI assistant returning structured results in a system table.', frame: 'browser' },
      ],
    },
    {
      id: 'mobile',
      label: 'Mobile',
      title: 'One app, every product',
      body: [
        'Intapp Mobile brings several products into one app. People choose their starting product on first launch ' +
          'and can switch later from More. The Time experience uses the same status colors, type, and card patterns ' +
          'as the web product, sized for the phone.',
      ],
      figures: [
        { src: iaMobileWelcome, alt: 'Intapp Mobile welcome screen with product choices', caption: 'Choosing a starting product.', frame: 'phone', size: 'half' },
        { src: iaMobileTime, alt: 'Intapp Mobile Time entries for a day', caption: 'Time entries on mobile.', frame: 'phone', size: 'half' },
      ],
    },
  ],
  card: {
    meta: '2022–2026 · Intapp · Product & Systems Design',
    title: 'Intapp — One Look for Nine Products',
    desc: 'Visual language, Figma components, and product patterns that unified an acquired product suite, from dense dashboards to AI chat and mobile.',
    tags: ['Visual Language', 'Figma Components', 'Data-Dense UI', 'Mobile'],
    image: iaDealcloud,
  },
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

export const designCaseStudies = [intapp, helm, apphammer, syracuse]

export const designCaseStudyByPath: Record<string, DesignCaseStudyData> = Object.fromEntries(
  designCaseStudies.map(cs => [cs.path, cs]),
)
