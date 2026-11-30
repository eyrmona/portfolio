import type { Slide } from '../../components/deck/Deck'
import type { Mode } from '../../mode'
import {
  Split, Stack, Lead, Text, Dashes, Facts, Stats, Cells, Panel, Picture, Gallery, Chips, EndLinks,
} from '../../components/deck/parts'
import TokenVisualizer from '../../components/deck/live/TokenVisualizer'
import IconSearch from '../../components/deck/live/IconSearch'
import LiveTerminal from '../../components/deck/live/LiveTerminal'

import productDealcloud from '../../assets/decks/uniform/product-dealcloud.webp'
import productTime from '../../assets/decks/uniform/product-time.webp'
import productTable from '../../assets/decks/uniform/product-table.webp'
import teamStyle from '../../assets/decks/uniform/team-style.webp'
import questions from '../../assets/decks/uniform/questions.webp'
import workshop from '../../assets/decks/uniform/workshop.webp'
import exploreBoard from '../../assets/decks/uniform/explore-board.webp'
import exploreWall from '../../assets/decks/uniform/explore-wall.webp'
import uniformDashboard from '../../assets/decks/uniform/uniform-dashboard.webp'
import storybook from '../../assets/decks/uniform/storybook.webp'
import components from '../../assets/decks/uniform/components.webp'
import coverage from '../../assets/decks/uniform/coverage.webp'

export const uniformCover = uniformDashboard

export function uniformSlides(mode: Mode, onNavigate: (path: string) => void): Slide[] {
  return [
    {
      id: 'cover',
      kind: 'cover',
      label: 'Case study · Intapp · 2022–2026',
      title: 'Uniform',
      body: (
        <Split weight="media">
          <Stack gap="lg">
            <Lead>Design language and foundations, then the tokens, components and AI tooling that carried them into every Intapp product.</Lead>
            <Facts
              cols={1}
              items={[
                { label: 'My role', value: 'UI Engineering Lead, Design Systems' },
                { label: 'Team', value: '3 designers, 3 engineers, 1 director' },
              ]}
            />
          </Stack>
          <Picture shot={{ src: uniformDashboard, alt: 'DealCloud dashboards in the Uniform dark theme', caption: 'DealCloud dashboards in Uniform.' }} />
        </Split>
      ),
    },
    {
      id: 'case',
      label: 'The case',
      title: 'Intapp’s goal',
      body: (
        <Split weight="media">
          <Lead>To unify Intapp’s product suite under one brand appearance and improve the product experience.</Lead>
          <Gallery
            label="Intapp products"
            shots={[
              { src: productDealcloud, alt: 'DealCloud relationship intelligence for a company record', caption: 'DealCloud: relationship intelligence.' },
              { src: productTime, alt: 'Intapp Time entries for a day', caption: 'Time: a day of time entries.' },
              { src: productTable, alt: 'An Intapp product list view with filters and a data table', caption: 'A product list view with filters.' },
            ]}
          />
        </Split>
      ),
    },
    {
      id: 'scope',
      label: 'The scope',
      title: 'The Uniform team',
      body: (
        <Split>
          <Facts
            cols={1}
            items={[
              { label: 'My role', value: 'UI Engineering Lead, Design Systems' },
              { label: 'Team', value: '3 designers, 3 engineers, 1 director' },
              { label: 'Duties', value: 'The bridge between design and engineering. Planning and scope of the design system. Design token architecture. AI tooling. Communicating the strategic vision.' },
            ]}
          />
          <Picture shot={{ src: teamStyle, alt: 'Uniform type scale and component styles on light and dark surfaces', caption: 'Type and component styles across light and dark.' }} />
        </Split>
      ),
    },
    {
      id: 'how-i-work',
      label: 'How I work',
      title: 'Understand. Align. Build.',
      body: (
        <Split weight="media">
          <Stack>
            <Text>Before writing a line of code, a structured questionnaire went to engineering leads on every product: their stacks, build tools, CSS setup, and what they actually needed from a design system.</Text>
            <Text>Kickoff workshops followed. They showed that DealCloud and Intapp were effectively two separate engineering businesses, with no component library and no version sync.</Text>
          </Stack>
          <Gallery
            label="Discovery"
            shots={[
              { src: questions, alt: 'Questionnaire for engineering leads about their stack and design system needs', caption: 'The questions every team answered.' },
              { src: workshop, alt: 'Workshop sticky notes from DealCloud and Intapp teams', caption: 'What we heard from DealCloud and Intapp teams.' },
            ]}
          />
        </Split>
      ),
    },
    {
      id: 'problem',
      label: 'The problem',
      title: '8 products. 6 stacks. No shared foundation.',
      body: (
        <Stack gap="lg">
          <Lead>Every team was inventing the same button, with no shared governance or contribution model.</Lead>
          <Stats
            items={[
              { value: '8', label: 'products' },
              { value: '6', label: 'front-end frameworks: React, Angular, Next.js, React Native, .NET' },
              { value: '15', label: 'button components, all slightly different' },
              { value: '0', label: 'shared tokens or icon library' },
            ]}
          />
        </Stack>
      ),
    },
    {
      id: 'landscape',
      label: 'Product landscape',
      title: 'One system, six front-end stacks',
      body: (
        <Stack gap="lg">
          <Lead>A framework-agnostic core was the only path to consistency that didn’t ask every product team to rewrite their app.</Lead>
          <Cells
            cols={4}
            items={[
              { n: '01', title: 'DealCloud', meta: 'React 17, custom CSS' },
              { n: '02', title: 'Time', meta: 'React 18, Material UI' },
              { n: '03', title: 'Billstream', meta: 'Angular, PrimeNG' },
              { n: '04', title: 'Compliance', meta: 'Angular, PrimeNG' },
              { n: '05', title: 'Termsheet', meta: 'Angular, Material UI' },
              { n: '06', title: 'Celeste', meta: 'Next.js, Tailwind' },
              { n: '07', title: 'Mobile', meta: 'React Native' },
              { n: '08', title: 'Admin UIs', meta: 'Mixed microservices' },
            ]}
          />
        </Stack>
      ),
    },
    {
      id: 'exploration',
      label: 'Design exploration',
      title: 'Three directions, tested before committing',
      body: (
        <Split weight="media">
          <Lead>I explored three visual directions, presented them to product and marketing, and user-tested them with clients before we committed to one.</Lead>
          <Gallery
            label="Design explorations"
            shots={[
              { src: exploreBoard, alt: 'Exploration board with typography, color and component studies', caption: 'An exploration board: type, color and components.' },
              { src: exploreWall, alt: 'A wall of printed design explorations and notes', caption: 'Directions pinned up for review.' },
            ]}
          />
        </Split>
      ),
    },
    {
      id: 'language',
      label: 'Design language',
      title: 'One unified design language',
      body: (
        <Split weight="media">
          <Lead>The winner was “Uniform”: for uniformity, consistency and clarity.</Lead>
          <Picture shot={{ src: uniformDashboard, alt: 'DealCloud dashboards in the Uniform dark theme', caption: 'DealCloud in Uniform’s dark theme.' }} />
        </Split>
      ),
    },
    {
      id: 'part-2',
      kind: 'part',
      label: 'Part 2',
      title: 'Uniform architecture',
      body: <Lead>Tokens, components and AI.</Lead>,
    },
    {
      id: 'tokens',
      label: 'Token architecture',
      title: 'Tokens as the single source of truth',
      body: (
        <Split weight="media">
          <Dashes
            items={[
              <><strong>Three layers:</strong> Global (raw palette) → Theme (semantic decisions) → Mode (light/dark overrides). Mode files hold only the difference, with no duplication.</>,
              <>Managed in Figma with Token Studio, synced to a design branch, and built through Style Dictionary into CSS, SCSS and React Native outputs.</>,
              <>Semantic names keep design and engineering in the same vocabulary: <code>color-button-primary-surface-default</code>, not <code>blue-500</code>.</>,
              <><strong>Dark mode is a data-attribute switch</strong>, not a rebuild: 1,783 tokens swap per mode, with no component code changes.</>,
            ]}
          />
          <Panel live flush caption="UDS Token Visualizer: the Button tokens, then dark mode.">
            <TokenVisualizer />
          </Panel>
        </Split>
      ),
    },
    {
      id: 'icons',
      label: 'Icon library',
      title: 'One icon library. Every product.',
      body: (
        <Split weight="media">
          <Lead>A universal icon library, shipped as a font, as SVGs and as a React component library. It was the lowest-friction way for any team to start adopting Uniform.</Lead>
          <Panel live flush caption="UDS Icon Library search, filtering the real icon set.">
            <IconSearch />
          </Panel>
        </Split>
      ),
    },
    {
      id: 'architecture',
      label: 'Architectural strategy',
      title: 'Built once in Stencil, shipped everywhere',
      body: (
        <Split>
          <Dashes
            items={[
              <>Components are authored once in Stencil and compiled to standards-based Web Components, the source of truth.</>,
              <>Stencil generates React, React 19/SSR and framework-native wrappers from that single source, so each team gets its native format automatically.</>,
              <>Five independently versioned npm packages in one monorepo: <code>tokens</code>, <code>styles</code>, <code>web-components</code>, <code>react</code>, <code>react-next</code>.</>,
              <>Quality gates on every build: documented props, full unit and E2E suites, and Chromatic visual regression before anything ships.</>,
            ]}
          />
          <Picture shot={{ src: storybook, alt: 'Storybook page: how to use IDS web components in Angular', caption: 'Storybook guide for using the web components in Angular.' }} />
        </Split>
      ),
    },
    {
      id: 'components',
      label: 'Component library',
      title: '32 components. 3 libraries. All products served.',
      body: (
        <Split>
          <Lead>Every component ships from the same framework-agnostic source: no adapters, no duplicated logic, and no version drift between a React team and an Angular team.</Lead>
          <Picture shot={{ src: components, alt: 'Primary button variants and states in Storybook', caption: 'Primary button variants and states.' }} />
        </Split>
      ),
    },
    {
      id: 'adoption',
      label: 'Adoption',
      title: 'Meet teams where they are',
      body: (
        <Stack gap="lg">
          <Lead>There was no single migration path. We reviewed each team’s codebase and roadmap and built a plan for them.</Lead>
          <Cells
            items={[
              { n: '01', title: 'Icons first', text: 'No conflicting dependencies, and an immediate, visible improvement.' },
              { n: '02', title: 'Tokens and CSS', text: 'Map existing variables to system tokens for brand alignment at minimal migration cost.' },
              { n: '03', title: 'Components', text: 'Replace one component at a time as teams have capacity. No big-bang rewrite.' },
            ]}
          />
          <Chips items={['Weekly office hours', 'Dedicated Slack channel', 'Direct engineering embeds']} />
        </Stack>
      ),
    },
    {
      id: 'maturity',
      label: 'System maturity',
      title: 'Maturity measured, not assumed',
      body: (
        <Split>
          <Dashes
            items={[
              <>Design documentation lives in Zeroheight, kept in sync with Storybook so guidance and live code point to the same source.</>,
              <>Stencil generates component API docs from source. A build fails if a prop is undocumented, so docs can’t drift from the code.</>,
              <>Chromatic runs visual regression tests on every push against approved baselines.</>,
              <>Every build is gated on prop documentation, unit and E2E suites, and changelog updates.</>,
            ]}
          />
          <Picture shot={{ src: coverage, alt: 'Test coverage report for the component library in Storybook', caption: 'Test coverage, tracked in Storybook.' }} />
        </Split>
      ),
    },
    {
      id: 'ai',
      label: '2026',
      title: 'Making the system legible to AI and humans',
      body: (
        <Split>
          <Stack>
            <Text>AI coding tools started generating UI with no knowledge of the system. Design drift sped up: the system existed, but AI couldn’t see it.</Text>
            <Dashes
              items={[
                <><strong>Claude Code primers</strong> ship with every package, giving AI assistants accurate, system-specific context.</>,
                <>A <strong>Figma MCP</strong> integration keeps AI-generated design suggestions on-system.</>,
                <>A <strong>CLI</strong> scaffolds new projects with the system pre-wired: tokens, components, CI/CD and linting.</>,
                <>A <strong>Slack assistant</strong> trained on the system docs answers questions from designers, PMs and engineers.</>,
              ]}
            />
          </Stack>
          <Panel live caption="create-intapp-app scaffolding a project.">
            <LiveTerminal />
          </Panel>
        </Split>
      ),
    },
    {
      id: 'impact',
      label: 'Impact',
      title: 'Where Uniform landed',
      body: (
        <Stack gap="lg">
          <Stats
            items={[
              { value: '8 → 1', label: 'products unified' },
              { value: '5', label: 'npm packages' },
              { value: '3 yrs', label: 'sustained build' },
            ]}
          />
          <Dashes
            items={[
              <>8 products sharing one visual language.</>,
              <>6 front-end frameworks behind one component API.</>,
              <>Accessibility inherited by every adopting team.</>,
              <>AI-ready infrastructure, documented for people and agents alike.</>,
            ]}
          />
        </Stack>
      ),
    },
    {
      id: 'end',
      kind: 'end',
      label: 'Thanks for reading',
      title: 'Keep going',
      body: (
        <EndLinks
          onNavigate={onNavigate}
          links={[
            mode === 'design'
              ? { label: 'Menu', text: 'Growing one component to cover every product’s menus.', path: '/case-study/menu' }
              : { label: 'create-intapp-app', text: 'A CLI that starts every prototype on the system.', path: '/case-study/cli' },
            { label: 'All case studies', text: 'Back to the full list.', path: '/#case-study' },
            { label: 'Say hello', text: 'aimee.maroney@gmail.com', path: 'mailto:aimee.maroney@gmail.com', external: true },
          ]}
        />
      ),
    },
  ]
}
